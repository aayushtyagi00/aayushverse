'use client';

import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RigidBody, CapsuleCollider, type RapierRigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { useGameStore } from '@/stores/gameStore';
import { DISTRICTS } from '@/data/districts';
import { CharacterAvatar } from './CharacterModels';
import { soundEngine } from '@/game/audio/soundEngine';

const MOVE_SPEED = 8.4;
const SPRINT_SPEED = 14.2;
const JUMP_IMPULSE = 7.4;

export function PlayerController() {
  const rbRef = useRef<RapierRigidBody>(null);
  const visualRef = useRef<THREE.Group>(null);
  const { camera, gl } = useThree();

  const phase = useGameStore((s) => s.phase);
  const district = useGameStore((s) => s.district);
  const character = useGameStore((s) => s.character);
  const cameraMode = useGameStore((s) => s.cameraMode);
  const activePanel = useGameStore((s) => s.activePanel);
  const isTransitioning = useGameStore((s) => s.isTransitioning);
  const isMoving = useGameStore((s) => s.isMoving);
  const isSprinting = useGameStore((s) => s.isSprinting);

  const keysRef = useRef<Record<string, boolean>>({});
  const yawRef = useRef(Math.PI);
  const pitchRef = useRef(0.28);
  const charYawRef = useRef(0);
  const draggingRef = useRef(false);
  const groundedRef = useRef(true);
  const stepTimerRef = useRef(0);
  const storeSyncTimerRef = useRef(0);
  const currentCamPos = useRef(new THREE.Vector3(0, 6, 25));
  const currentLookAt = useRef(new THREE.Vector3(0, 2, 14));
  const lastDistrictRef = useRef(district);

  // Teleport cleanly to district spawn on district change
  useEffect(() => {
    const meta = DISTRICTS[district];
    yawRef.current = meta.spawnYaw;
    charYawRef.current = meta.spawnYaw - Math.PI;
    pitchRef.current = 0.25;

    if (rbRef.current) {
      rbRef.current.setTranslation(
        { x: meta.spawnPosition[0], y: meta.spawnPosition[1], z: meta.spawnPosition[2] },
        true
      );
      rbRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
    }
    lastDistrictRef.current = district;
  }, [district]);

  // Keyboard & mouse controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      keysRef.current[e.code] = true;

      if (e.code === 'KeyV' && !e.repeat) {
        const s = useGameStore.getState();
        if (s.phase === 'playing' && !s.activePanel) {
          s.toggleCameraMode();
        }
      }
      if (e.code === 'Space' && !e.repeat) {
        const s = useGameStore.getState();
        if (s.phase === 'playing' && !s.activePanel && !s.isTransitioning && rbRef.current && groundedRef.current) {
          const vel = rbRef.current.linvel();
          rbRef.current.setLinvel({ x: vel.x, y: JUMP_IMPULSE, z: vel.z }, true);
          groundedRef.current = false;
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const onMouseMove = (e: MouseEvent) => {
      const s = useGameStore.getState();
      if (s.phase !== 'playing' || s.activePanel || s.isTransitioning) return;

      if (document.pointerLockElement === gl.domElement || draggingRef.current) {
        const sens = document.pointerLockElement === gl.domElement ? 0.0024 : 0.0042;
        yawRef.current -= e.movementX * sens;
        pitchRef.current = THREE.MathUtils.clamp(
          pitchRef.current + e.movementY * sens,
          s.cameraMode === 'first-person' ? -0.78 : -0.18,
          s.cameraMode === 'first-person' ? 0.72 : 1.05
        );
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      const s = useGameStore.getState();
      if (e.target !== gl.domElement) return;
      if (s.phase !== 'playing' || s.activePanel || s.isTransitioning) return;
      soundEngine.unlock();
      if (e.button === 0) {
        draggingRef.current = true;
      }
    };

    const onDoubleClick = (e: MouseEvent) => {
      const s = useGameStore.getState();
      if (e.target !== gl.domElement || s.phase !== 'playing' || s.activePanel) return;
      gl.domElement.requestPointerLock?.();
    };

    const onMouseUp = () => {
      draggingRef.current = false;
    };

    const onPointerLockChange = () => {
      useGameStore.getState().setPointerLocked(document.pointerLockElement === gl.domElement);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    gl.domElement.addEventListener('dblclick', onDoubleClick);
    document.addEventListener('pointerlockchange', onPointerLockChange);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      gl.domElement.removeEventListener('dblclick', onDoubleClick);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
    };
  }, [gl.domElement]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);

    // Intro cinematic camera orbit around Central Hub
    if (phase === 'intro' || phase === 'loading') {
      const t = clock.getElapsedTime();
      const targetPos = new THREE.Vector3(
        Math.sin(t * 0.16) * 34,
        15 + Math.sin(t * 0.3) * 2.5,
        Math.cos(t * 0.16) * 34
      );
      camera.position.lerp(targetPos, 0.06);
      camera.lookAt(0, 3.2, 0);
      return;
    }

    if (phase === 'character-select') {
      const targetPos = new THREE.Vector3(0, 2.2, 6.8);
      camera.position.lerp(targetPos, 0.1);
      camera.lookAt(0, 1.15, 0);
      return;
    }

    const rb = rbRef.current;
    if (!rb) return;

    const pos = rb.translation();
    const vel = rb.linvel();

    // Ground detection via velocity & height heuristic
    groundedRef.current = Math.abs(vel.y) < 0.25;

    // Safety respawn if player somehow falls off the island edge
    if (pos.y < -12) {
      const meta = DISTRICTS[district];
      rb.setTranslation(
        { x: meta.spawnPosition[0], y: meta.spawnPosition[1] + 0.5, z: meta.spawnPosition[2] },
        true
      );
      rb.setLinvel({ x: 0, y: 0, z: 0 }, true);
      useGameStore.getState().showToast('Respawned', `Returned to ${meta.name} entry pad`, meta.accentColor);
      return;
    }

    let movingNow = false;
    let sprintingNow = false;

    if (!activePanel && !isTransitioning) {
      const k = keysRef.current;
      let moveForward = 0;
      let moveRight = 0;
      if (k.KeyW || k.ArrowUp) moveForward += 1;
      if (k.KeyS || k.ArrowDown) moveForward -= 1;
      if (k.KeyD || k.ArrowRight) moveRight += 1;
      if (k.KeyA || k.ArrowLeft) moveRight -= 1;

      // Optional Q/E-free gentle camera turn keys [ and ]
      if (k.KeyQ) yawRef.current += 1.65 * dt;

      const hasInput = moveForward !== 0 || moveRight !== 0;
      movingNow = hasInput;
      sprintingNow = hasInput && (Boolean(k.ShiftLeft) || Boolean(k.ShiftRight));

      const speed = sprintingNow ? SPRINT_SPEED : MOVE_SPEED;
      const sinY = Math.sin(yawRef.current);
      const cosY = Math.cos(yawRef.current);

      // Camera forward is (sinY, cosY) in XZ; right is (-cosY, sinY)
      const wishX = sinY * moveForward - cosY * moveRight;
      const wishZ = cosY * moveForward + sinY * moveRight;
      const len = Math.hypot(wishX, wishZ);

      const targetVx = len > 0 ? (wishX / len) * speed : 0;
      const targetVz = len > 0 ? (wishZ / len) * speed : 0;

      const smoothedVx = THREE.MathUtils.lerp(vel.x, targetVx, hasInput ? 0.24 : 0.3);
      const smoothedVz = THREE.MathUtils.lerp(vel.z, targetVz, hasInput ? 0.24 : 0.3);

      rb.setLinvel({ x: smoothedVx, y: vel.y, z: smoothedVz }, true);

      if (hasInput && len > 0.01) {
        const targetCharYaw = Math.atan2(-wishX, -wishZ);
        let diff = targetCharYaw - charYawRef.current;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        charYawRef.current += diff * Math.min(1, dt * 11);

        if (groundedRef.current) {
          stepTimerRef.current += dt;
          const interval = sprintingNow ? 0.26 : 0.42;
          if (stepTimerRef.current >= interval) {
            stepTimerRef.current = 0;
            soundEngine.playFootstep(sprintingNow);
          }
        }
      }
    } else {
      rb.setLinvel({ x: vel.x * 0.6, y: vel.y, z: vel.z * 0.6 }, true);
    }

    if (visualRef.current) {
      visualRef.current.rotation.y =
        cameraMode === 'first-person' ? yawRef.current - Math.PI : charYawRef.current;
    }

    // Camera positioning (Third-Person with smooth follow vs First-Person)
    const headY = pos.y + 1.05;
    if (cameraMode === 'first-person') {
      const lookX = Math.sin(yawRef.current) * Math.cos(pitchRef.current);
      const lookY = -Math.sin(pitchRef.current);
      const lookZ = Math.cos(yawRef.current) * Math.cos(pitchRef.current);
      currentCamPos.current.set(pos.x, headY + 0.15, pos.z);
      camera.position.copy(currentCamPos.current);
      currentLookAt.current.set(
        pos.x + lookX * 10,
        headY + 0.15 + lookY * 10,
        pos.z + lookZ * 10
      );
      camera.lookAt(currentLookAt.current);
    } else {
      const dist = 7.6;
      const horiz = Math.cos(pitchRef.current) * dist;
      const vert = Math.max(1.2, Math.sin(pitchRef.current) * dist + 2.1);

      let camX = pos.x - Math.sin(yawRef.current) * horiz;
      let camY = pos.y + vert;
      let camZ = pos.z - Math.cos(yawRef.current) * horiz;

      // Soft camera floor & boundary clamp so camera stays crisp above ground/water
      camY = Math.max(0.95, camY);
      const radial = Math.hypot(camX, camZ);
      if (radial > 46) {
        const pull = 46 / radial;
        camX *= pull;
        camZ *= pull;
      }

      const desiredPos = new THREE.Vector3(camX, camY, camZ);
      currentCamPos.current.lerp(desiredPos, 0.16);
      camera.position.copy(currentCamPos.current);

      const desiredLook = new THREE.Vector3(pos.x, pos.y + 1.25, pos.z);
      currentLookAt.current.lerp(desiredLook, 0.22);
      camera.lookAt(currentLookAt.current);
    }

    // Throttle React store transform updates for smooth 60 FPS gameplay
    storeSyncTimerRef.current += dt;
    if (storeSyncTimerRef.current >= 0.05) {
      storeSyncTimerRef.current = 0;
      useGameStore
        .getState()
        .updatePlayerTransform([pos.x, pos.y, pos.z], yawRef.current, movingNow, sprintingNow);
    }
  });

  // Hide capsule player when in character-select studio
  if (phase === 'character-select' || phase === 'intro' || phase === 'loading') {
    return null;
  }

  return (
    <RigidBody
      ref={rbRef}
      colliders={false}
      type="dynamic"
      position={DISTRICTS[district].spawnPosition}
      enabledRotations={[false, false, false]}
      mass={1}
      linearDamping={0.4}
      friction={0.15}
    >
      <CapsuleCollider args={[0.52, 0.36]} position={[0, 0.88, 0]} />
      <group ref={visualRef} position={[0, -0.02, 0]}>
        <CharacterAvatar
          character={character}
          isMoving={isMoving}
          isSprinting={isSprinting}
          isGrounded={groundedRef.current}
          visible={cameraMode === 'third-person'}
        />
      </group>
    </RigidBody>
  );
}
