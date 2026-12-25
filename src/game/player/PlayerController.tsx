'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import {
  RigidBody,
  CapsuleCollider,
  useRapier,
  type RapierRigidBody,
} from '@react-three/rapier';
import * as THREE from 'three';
import { useGameStore } from '@/stores/gameStore';
import { DISTRICTS } from '@/data/districts';
import { CharacterAvatar, type AnimState } from './CharacterModels';
import { soundEngine } from '@/game/audio/soundEngine';

// Tuned crisp action-adventure physics constants
const WALK_SPEED = 7.4;
const SPRINT_SPEED = 13.0;
const GROUND_ACCEL = 14.0;   // Crisp acceleration curve
const GROUND_DECEL = 18.0;   // Snappy stop (no ice sliding!)
const AIR_CONTROL = 4.2;     // Realistic reduced steering while airborne
const JUMP_SPEED = 9.4;      // Clean ~1.84m jump apex against gravity -24
const COYOTE_TIME = 0.12;    // Generous forgiveness walking off ledges
const JUMP_BUFFER = 0.12;    // Queue jump slightly before touchdown
const CAPSULE_HALF_H = 0.50;
const CAPSULE_RADIUS = 0.35;
const GROUND_RAY_LEN = 0.24; // Probe right beneath capsule bottom
const MAX_SLOPE_NY = 0.58;   // ~54 deg walkable slope ceiling

export function PlayerController() {
  const rbRef = useRef<RapierRigidBody>(null);
  const visualRef = useRef<THREE.Group>(null);
  const { camera, gl } = useThree();
  const { world, rapier } = useRapier();

  const phase = useGameStore((s) => s.phase);
  const district = useGameStore((s) => s.district);
  const character = useGameStore((s) => s.character);
  const cameraMode = useGameStore((s) => s.cameraMode);
  const activePanel = useGameStore((s) => s.activePanel);
  const isTransitioning = useGameStore((s) => s.isTransitioning);

  const [animState, setAnimState] = useState<AnimState>('Idle');
  const animStateRef = useRef<AnimState>('Idle');

  const keysRef = useRef<Record<string, boolean>>({});
  const yawRef = useRef(Math.PI);
  const pitchRef = useRef(0.26);
  const charYawRef = useRef(0);
  const draggingRef = useRef(false);

  const groundedRef = useRef(true);
  const wasGroundedRef = useRef(true);
  const coyoteTimerRef = useRef(0);
  const jumpBufferRef = useRef(0);
  const landAnimTimerRef = useRef(0);
  const teleportGraceRef = useRef(0);
  const stepTimerRef = useRef(0);
  const storeSyncTimerRef = useRef(0);
  const currentCamPos = useRef(new THREE.Vector3(0, 6, 56));
  const currentLookAt = useRef(new THREE.Vector3(0, 2, 42));
  const currentCamDist = useRef(7.2);

  // Teleport cleanly to district spawn & snap camera so it never starts inside a return portal
  useEffect(() => {
    const meta = DISTRICTS[district];
    const [sx, sy, sz] = meta.spawnPosition;
    const yaw = meta.spawnYaw;
    yawRef.current = yaw;
    charYawRef.current = yaw;
    pitchRef.current = 0.22;
    coyoteTimerRef.current = 0;
    jumpBufferRef.current = 0;
    landAnimTimerRef.current = 0;
    teleportGraceRef.current = 0.6;

    const targetDist = 6.8;
    currentCamDist.current = targetDist;
    const headY = sy + 1.52;
    const dirX = -Math.sin(yaw) * Math.cos(pitchRef.current);
    const dirY = Math.max(0.18, Math.sin(pitchRef.current));
    const dirZ = -Math.cos(yaw) * Math.cos(pitchRef.current);
    const len = Math.hypot(dirX, dirY, dirZ);
    currentCamPos.current.set(
      sx + (dirX / len) * targetDist,
      Math.max(1.2, headY + (dirY / len) * targetDist),
      sz + (dirZ / len) * targetDist
    );
    currentLookAt.current.set(sx, headY + 0.5, sz);
    camera.position.copy(currentCamPos.current);
    camera.lookAt(currentLookAt.current);

    if (rbRef.current) {
      rbRef.current.setTranslation({ x: sx, y: sy, z: sz }, true);
      rbRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
    }
  }, [district, camera]);

  // Keyboard & mouse controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      keysRef.current[e.code] = true;

      if (e.code === 'KeyV' && !e.repeat) {
        const s = useGameStore.getState();
        if (s.phase === 'playing' && !s.activePanel) s.toggleCameraMode();
      }
      if (e.code === 'Space' && !e.repeat) {
        const s = useGameStore.getState();
        if (s.phase === 'playing' && !s.activePanel && !s.isTransitioning) {
          jumpBufferRef.current = JUMP_BUFFER;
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
        const sens = document.pointerLockElement === gl.domElement ? 0.0023 : 0.0042;
        yawRef.current -= e.movementX * sens;
        pitchRef.current = THREE.MathUtils.clamp(
          pitchRef.current + e.movementY * sens,
          s.cameraMode === 'first-person' ? -0.78 : -0.14,
          s.cameraMode === 'first-person' ? 0.72 : 1.05
        );
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      const s = useGameStore.getState();
      if (e.target !== gl.domElement) return;
      if (s.phase !== 'playing' || s.activePanel || s.isTransitioning) return;
      soundEngine.unlock();
      if (e.button === 0) draggingRef.current = true;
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

    // Intro cinematic camera sweeping along Grand Esplanade framing Citadel + Stargate
    if (phase === 'intro' || phase === 'loading') {
      const t = clock.getElapsedTime();
      const targetPos = new THREE.Vector3(
        Math.sin(t * 0.16) * 14,
        7.5 + Math.sin(t * 0.25) * 1.4,
        54 + Math.cos(t * 0.14) * 6
      );
      camera.position.lerp(targetPos, 0.06);
      camera.lookAt(0, 12.5, -42);
      return;
    }

    if (phase === 'character-select') {
      const targetPos = new THREE.Vector3(0, 1.85, 5.2);
      camera.position.lerp(targetPos, 0.1);
      camera.lookAt(0, 1.0, 0);
      return;
    }

    const rb = rbRef.current;
    if (!rb) return;

    const pos = rb.translation();
    const vel = rb.linvel();

    // 1. REAL RAPIER RAYCAST GROUND DETECTION (fixes infinite mid-air double-jump!)
    const footOrigin = { x: pos.x, y: pos.y + 0.15, z: pos.z };
    const downDir = { x: 0, y: -1, z: 0 };
    const ray = new rapier.Ray(footOrigin, downDir);
    const groundHit = world.castRayAndGetNormal(
      ray,
      0.15 + GROUND_RAY_LEN,
      true,
      undefined,
      undefined,
      undefined,
      rb
    );
    const hitWalkable =
      groundHit !== null && groundHit.normal.y >= MAX_SLOPE_NY && vel.y <= 1.2;
    groundedRef.current = hitWalkable;

    // Track landing event strictly when transitioning from airborne -> grounded
    if (groundedRef.current && !wasGroundedRef.current && vel.y < -3.0) {
      landAnimTimerRef.current = 0.26;
      soundEngine.playFootstep(true);
    }
    wasGroundedRef.current = groundedRef.current;

    if (groundedRef.current) {
      coyoteTimerRef.current = COYOTE_TIME;
    } else {
      coyoteTimerRef.current = Math.max(0, coyoteTimerRef.current - dt);
    }
    if (jumpBufferRef.current > 0) jumpBufferRef.current = Math.max(0, jumpBufferRef.current - dt);
    if (landAnimTimerRef.current > 0) landAnimTimerRef.current = Math.max(0, landAnimTimerRef.current - dt);

    if (teleportGraceRef.current > 0) teleportGraceRef.current = Math.max(0, teleportGraceRef.current - dt);

    // Safety respawn if player somehow leaves playable bounds (skipped during teleport grace)
    if (pos.y < -12 && teleportGraceRef.current <= 0 && !isTransitioning) {
      const meta = DISTRICTS[district];
      rb.setTranslation(
        { x: meta.spawnPosition[0], y: meta.spawnPosition[1] + 0.5, z: meta.spawnPosition[2] },
        true
      );
      rb.setLinvel({ x: 0, y: 0, z: 0 }, true);
      useGameStore
        .getState()
        .showToast('Respawned', `Returned to ${meta.name} entry pad`, meta.accentColor);
      return;
    }

    let movingNow = false;
    let sprintingNow = false;
    let nextVy = vel.y;

    if (!activePanel && !isTransitioning) {
      const k = keysRef.current;
      let moveForward = 0;
      let moveRight = 0;
      if (k.KeyW || k.ArrowUp) moveForward += 1;
      if (k.KeyS || k.ArrowDown) moveForward -= 1;
      if (k.KeyD || k.ArrowRight) moveRight += 1;
      if (k.KeyA || k.ArrowLeft) moveRight -= 1;
      if (k.KeyQ) yawRef.current += 1.65 * dt;

      const hasInput = moveForward !== 0 || moveRight !== 0;
      movingNow = hasInput;
      sprintingNow = hasInput && (Boolean(k.ShiftLeft) || Boolean(k.ShiftRight));

      // Frame-rate-independent acceleration / deceleration curve
      const maxSpeed = sprintingNow ? SPRINT_SPEED : WALK_SPEED;
      const sinY = Math.sin(yawRef.current);
      const cosY = Math.cos(yawRef.current);
      const wishX = sinY * moveForward - cosY * moveRight;
      const wishZ = cosY * moveForward + sinY * moveRight;
      const len = Math.hypot(wishX, wishZ);
      const targetVx = len > 0 ? (wishX / len) * maxSpeed : 0;
      const targetVz = len > 0 ? (wishZ / len) * maxSpeed : 0;

      const rate = groundedRef.current
        ? hasInput
          ? GROUND_ACCEL
          : GROUND_DECEL
        : AIR_CONTROL;
      const blend = 1 - Math.exp(-rate * dt);

      let vx = vel.x + (targetVx - vel.x) * blend;
      let vz = vel.z + (targetVz - vel.z) * blend;

      // Explicit slope-hold anchor: stops micro-creep down ramps/stairs when idle with zero input
      const isSlopeIdle =
        !hasInput &&
        groundedRef.current &&
        Math.hypot(vel.x, vel.z) < 0.25 &&
        jumpBufferRef.current <= 0;
      if (isSlopeIdle) {
        vx = 0;
        vz = 0;
        nextVy = 0;
      }

      // Jump execution with Coyote Time + Jump Buffer
      if (jumpBufferRef.current > 0 && coyoteTimerRef.current > 0) {
        nextVy = JUMP_SPEED;
        jumpBufferRef.current = 0;
        coyoteTimerRef.current = 0;
        groundedRef.current = false;
        soundEngine.playFootstep(true);
      }

      rb.setLinvel({ x: vx, y: nextVy, z: vz }, true);

      if (hasInput && len > 0.01) {
        const targetCharYaw = Math.atan2(wishX, wishZ);
        let diff = targetCharYaw - charYawRef.current;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        charYawRef.current += diff * (1 - Math.exp(-13 * dt));

        if (groundedRef.current && Math.hypot(vx, vz) > 1.2) {
          stepTimerRef.current += dt;
          const interval = sprintingNow ? 0.25 : 0.42;
          if (stepTimerRef.current >= interval) {
            stepTimerRef.current = 0;
            soundEngine.playFootstep(sprintingNow);
          }
        }
      }
    } else {
      const stopBlend = 1 - Math.exp(-16 * dt);
      rb.setLinvel(
        { x: vel.x * (1 - stopBlend), y: vel.y, z: vel.z * (1 - stopBlend) },
        true
      );
    }

    // 2. Drive real Blender Rigged Humanoid animation state machine from physics velocity!
    const horizSpeed = Math.hypot(vel.x, vel.z);
    let nextAnim: AnimState = 'Idle';
    if (!groundedRef.current) {
      nextAnim = 'Jump';
    } else if (landAnimTimerRef.current > 0) {
      nextAnim = 'Land';
    } else if (horizSpeed > WALK_SPEED + 1.8) {
      nextAnim = 'Run';
    } else if (horizSpeed > 0.6) {
      nextAnim = 'Walk';
    }
    if (nextAnim !== animStateRef.current) {
      animStateRef.current = nextAnim;
      setAnimState(nextAnim);
    }

    if (visualRef.current) {
      visualRef.current.rotation.y =
        cameraMode === 'first-person' ? yawRef.current : charYawRef.current;
    }

    // 3. Camera positioning WITH REAL RAPIER COLLISION RAYCAST BOOM!
    const headY = pos.y + 1.52;
    if (cameraMode === 'first-person') {
      const lookX = Math.sin(yawRef.current) * Math.cos(pitchRef.current);
      const lookY = -Math.sin(pitchRef.current);
      const lookZ = Math.cos(yawRef.current) * Math.cos(pitchRef.current);
      currentCamPos.current.set(pos.x, headY + 0.06, pos.z);
      camera.position.copy(currentCamPos.current);
      currentLookAt.current.set(
        pos.x + lookX * 10,
        headY + 0.06 + lookY * 10,
        pos.z + lookZ * 10
      );
      camera.lookAt(currentLookAt.current);
    } else {
      const targetDist = 6.8;
      const dirX = -Math.sin(yawRef.current) * Math.cos(pitchRef.current);
      const dirY = Math.max(0.14, Math.sin(pitchRef.current));
      const dirZ = -Math.cos(yawRef.current) * Math.cos(pitchRef.current);
      const normLen = Math.hypot(dirX, dirY, dirZ);
      const boomDir = { x: dirX / normLen, y: dirY / normLen, z: dirZ / normLen };

      const boomOrigin = { x: pos.x, y: headY, z: pos.z };
      const camRay = new rapier.Ray(boomOrigin, boomDir);
      const hit = world.castRay(camRay, targetDist, true, undefined, undefined, undefined, rb);
      const safeDist = hit ? Math.max(1.4, hit.timeOfImpact - 0.35) : targetDist;

      // Smoothly pull camera in fast, release smoothly back out
      const camLerp = safeDist < currentCamDist.current ? 0.35 : 0.14;
      currentCamDist.current = THREE.MathUtils.lerp(currentCamDist.current, safeDist, camLerp);

      const camX = boomOrigin.x + boomDir.x * currentCamDist.current;
      const camY = Math.max(0.95, boomOrigin.y + boomDir.y * currentCamDist.current);
      const camZ = boomOrigin.z + boomDir.z * currentCamDist.current;

      const desiredPos = new THREE.Vector3(camX, camY, camZ);
      currentCamPos.current.lerp(desiredPos, 1 - Math.exp(-16 * dt));
      camera.position.copy(currentCamPos.current);

      const desiredLook = new THREE.Vector3(pos.x, headY + 0.55, pos.z);
      currentLookAt.current.lerp(desiredLook, 1 - Math.exp(-20 * dt));
      camera.lookAt(currentLookAt.current);
    }

    // Throttle React store updates cleanly for 60+ FPS performance
    storeSyncTimerRef.current += dt;
    if (storeSyncTimerRef.current >= 0.05) {
      storeSyncTimerRef.current = 0;
      useGameStore
        .getState()
        .updatePlayerTransform([pos.x, pos.y, pos.z], yawRef.current, movingNow, sprintingNow);
    }
  });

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
      linearDamping={0}
      friction={0}
      ccd
    >
      <CapsuleCollider args={[CAPSULE_HALF_H, CAPSULE_RADIUS]} position={[0, CAPSULE_HALF_H + CAPSULE_RADIUS, 0]} />
      <group ref={visualRef} position={[0, 0, 0]}>
        <CharacterAvatar
          character={character}
          animState={animState}
          visible={cameraMode === 'third-person'}
        />
      </group>
    </RigidBody>
  );
}
