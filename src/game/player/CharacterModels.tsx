'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { CharacterId } from '@/types/game';

interface CharacterAvatarProps {
  character: CharacterId;
  isMoving?: boolean;
  isSprinting?: boolean;
  isGrounded?: boolean;
  visible?: boolean;
  previewMode?: boolean;
}

/**
 * Three original, multi-part stylized futuristic playable avatars.
 * Cosmetic-only: all share identical gameplay physics and capsule collider.
 * Structured cleanly so external GLB/GLTF character assets can replace individual
 * avatars inside public/assets/characters/ without changing gameplay code.
 */
export function CharacterAvatar({
  character,
  isMoving = false,
  isSprinting = false,
  isGrounded = true,
  visible = true,
  previewMode = false,
}: CharacterAvatarProps) {
  const rootRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const synthFinRef = useRef<THREE.Mesh>(null);
  const phaseRef = useRef(0);

  const palette =
    character === 'engineer'
      ? {
          suit: '#1d2b40',
          jacket: '#283d59',
          pants: '#111827',
          boots: '#0f172a',
          skin: '#d9b191',
          accent: '#38bdf8',
          pack: '#162235',
          hair: '#1e1b18',
        }
      : character === 'explorer'
      ? {
          suit: '#26382f',
          jacket: '#364d3e',
          pants: '#222826',
          boots: '#3b2e22',
          skin: '#cfa17d',
          accent: '#d5f76a',
          pack: '#3a3428',
          hair: '#2a2118',
        }
      : {
          suit: '#22283a',
          jacket: '#cbd5e1',
          pants: '#181e2c',
          boots: '#0f172a',
          skin: '#94a3b8',
          accent: '#a78bfa',
          pack: '#1b2033',
          hair: '#475569',
        };

  useFrame((_, delta) => {
    if (!rootRef.current || !visible) return;
    const dt = Math.min(delta, 0.05);
    const speed = isMoving ? (isSprinting ? 13 : 8.5) : 2.1;
    phaseRef.current += dt * speed;
    const t = phaseRef.current;

    if (previewMode) {
      rootRef.current.position.y = Math.sin(t * 0.9) * 0.035;
      if (headRef.current) headRef.current.rotation.y = Math.sin(t * 0.45) * 0.14;
      if (leftArmRef.current) leftArmRef.current.rotation.x = Math.sin(t * 0.8) * 0.06 + 0.08;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -Math.sin(t * 0.8) * 0.06 + 0.08;
      if (leftLegRef.current) leftLegRef.current.rotation.x = 0;
      if (rightLegRef.current) rightLegRef.current.rotation.x = 0;
    } else if (!isGrounded) {
      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0.35, 0.2);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, -0.25, 0.2);
      if (leftArmRef.current) leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.65, 0.2);
      if (rightArmRef.current) rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.5, 0.2);
    } else if (isMoving) {
      const amp = isSprinting ? 0.85 : 0.56;
      rootRef.current.position.y = Math.abs(Math.sin(t)) * (isSprinting ? 0.08 : 0.045);
      if (leftLegRef.current) leftLegRef.current.rotation.x = Math.sin(t) * amp;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -Math.sin(t) * amp;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -Math.sin(t) * amp * 0.85;
      if (rightArmRef.current) rightArmRef.current.rotation.x = Math.sin(t) * amp * 0.85;
      if (headRef.current) headRef.current.rotation.y = Math.sin(t * 0.5) * 0.04;
    } else {
      rootRef.current.position.y = Math.sin(t * 0.9) * 0.025;
      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, 0.16);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, 0.16);
      if (leftArmRef.current) leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, Math.sin(t * 0.7) * 0.04, 0.16);
      if (rightArmRef.current) rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -Math.sin(t * 0.7) * 0.04, 0.16);
    }

    if (synthFinRef.current) {
      synthFinRef.current.position.y = 1.38 + Math.sin(t * 1.4) * 0.05;
      synthFinRef.current.rotation.z = Math.sin(t * 0.9) * 0.08;
    }
  });

  if (!visible) return null;

  return (
    <group ref={rootRef} scale={1.0}>
      {/* Torso / Jacket */}
      <mesh position={[0, 1.08, 0]} castShadow>
        <boxGeometry args={[0.46, 0.56, 0.28]} />
        <meshStandardMaterial
          color={palette.jacket}
          roughness={character === 'synth' ? 0.24 : 0.62}
          metalness={character === 'synth' ? 0.82 : 0.18}
        />
      </mesh>
      {/* Chest harness / collar detail */}
      <mesh position={[0, 1.35, 0]} castShadow>
        <boxGeometry args={[0.38, 0.09, 0.26]} />
        <meshStandardMaterial color={palette.suit} roughness={0.45} metalness={0.35} />
      </mesh>
      {/* Glowing chest core / badge */}
      <mesh position={[0, 1.13, -0.148]}>
        <boxGeometry args={[character === 'synth' ? 0.14 : 0.08, 0.08, 0.025]} />
        <meshStandardMaterial
          color={palette.accent}
          emissive={palette.accent}
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>

      {/* Waist / Utility Belt */}
      <mesh position={[0, 0.78, 0]} castShadow>
        <boxGeometry args={[0.44, 0.1, 0.27]} />
        <meshStandardMaterial color={palette.boots} roughness={0.5} metalness={0.35} />
      </mesh>
      {character === 'explorer' && (
        <>
          <mesh position={[-0.24, 0.77, 0]} castShadow>
            <boxGeometry args={[0.09, 0.12, 0.14]} />
            <meshStandardMaterial color="#594a36" roughness={0.75} />
          </mesh>
          <mesh position={[0.24, 0.77, 0]} castShadow>
            <boxGeometry args={[0.09, 0.12, 0.14]} />
            <meshStandardMaterial color="#594a36" roughness={0.75} />
          </mesh>
        </>
      )}

      {/* Backpack / Dorsal Gear */}
      {character !== 'synth' ? (
        <group position={[0, 1.1, 0.2]}>
          <mesh castShadow>
            <boxGeometry args={[0.34, 0.44, 0.16]} />
            <meshStandardMaterial color={palette.pack} roughness={0.55} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0.06, 0.085]}>
            <boxGeometry args={[0.2, 0.05, 0.02]} />
            <meshStandardMaterial
              color={palette.accent}
              emissive={palette.accent}
              emissiveIntensity={1.4}
              toneMapped={false}
            />
          </mesh>
          {character === 'explorer' && (
            <mesh position={[0.14, 0.26, 0.02]}>
              <cylinderGeometry args={[0.04, 0.04, 0.18, 8]} />
              <meshStandardMaterial
                color={palette.accent}
                emissive={palette.accent}
                emissiveIntensity={1.5}
                toneMapped={false}
              />
            </mesh>
          )}
        </group>
      ) : (
        <mesh ref={synthFinRef} position={[0, 1.38, 0.22]} rotation={[0.25, 0, 0]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial
            color={palette.accent}
            emissive={palette.accent}
            emissiveIntensity={1.9}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* Head & Visor / Headset */}
      <group ref={headRef} position={[0, 1.56, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.28, 0.3, 0.28]} />
          <meshStandardMaterial
            color={character === 'synth' ? '#dce4ee' : palette.skin}
            roughness={character === 'synth' ? 0.2 : 0.65}
            metalness={character === 'synth' ? 0.85 : 0.05}
          />
        </mesh>

        {character === 'synth' ? (
          // Glowing optic visor faceplate
          <mesh position={[0, 0.02, -0.145]}>
            <boxGeometry args={[0.25, 0.1, 0.03]} />
            <meshStandardMaterial
              color="#0b1020"
              emissive={palette.accent}
              emissiveIntensity={1.3}
              roughness={0.1}
              metalness={0.9}
            />
          </mesh>
        ) : (
          <>
            {/* Hair cap */}
            <mesh position={[0, 0.12, 0.01]} castShadow>
              <boxGeometry args={[0.31, 0.14, 0.31]} />
              <meshStandardMaterial color={palette.hair} roughness={0.85} />
            </mesh>
            {/* Tech glasses / optic band */}
            <mesh position={[0, 0.03, -0.146]}>
              <boxGeometry args={[0.24, 0.065, 0.025]} />
              <meshStandardMaterial
                color="#0c1524"
                emissive={palette.accent}
                emissiveIntensity={0.65}
                roughness={0.15}
                metalness={0.8}
              />
            </mesh>
            {/* Headset band for Engineer */}
            {character === 'engineer' && (
              <>
                <mesh position={[0.155, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.055, 0.055, 0.04, 12]} />
                  <meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={0.7} />
                </mesh>
                <mesh position={[-0.155, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.055, 0.055, 0.04, 12]} />
                  <meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={0.7} />
                </mesh>
              </>
            )}
          </>
        )}
      </group>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.31, 1.32, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <boxGeometry args={[0.14, 0.46, 0.16]} />
          <meshStandardMaterial
            color={character === 'synth' ? palette.suit : palette.jacket}
            roughness={character === 'synth' ? 0.3 : 0.6}
            metalness={character === 'synth' ? 0.78 : 0.18}
          />
        </mesh>
        <mesh position={[0, -0.47, 0]}>
          <boxGeometry args={[0.12, 0.11, 0.12]} />
          <meshStandardMaterial color={character === 'synth' ? palette.accent : palette.skin} emissive={character === 'synth' ? palette.accent : '#000000'} emissiveIntensity={character === 'synth' ? 0.9 : 0} />
        </mesh>
      </group>

      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.31, 1.32, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <boxGeometry args={[0.14, 0.46, 0.16]} />
          <meshStandardMaterial
            color={character === 'synth' ? palette.suit : palette.jacket}
            roughness={character === 'synth' ? 0.3 : 0.6}
            metalness={character === 'synth' ? 0.78 : 0.18}
          />
        </mesh>
        <mesh position={[0, -0.47, 0]}>
          <boxGeometry args={[0.12, 0.11, 0.12]} />
          <meshStandardMaterial color={character === 'synth' ? palette.accent : palette.skin} emissive={character === 'synth' ? palette.accent : '#000000'} emissiveIntensity={character === 'synth' ? 0.9 : 0} />
        </mesh>
      </group>

      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.12, 0.74, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow>
          <boxGeometry args={[0.18, 0.62, 0.2]} />
          <meshStandardMaterial color={palette.pants} roughness={0.68} metalness={character === 'synth' ? 0.6 : 0.12} />
        </mesh>
        <mesh position={[0, -0.66, -0.04]} castShadow>
          <boxGeometry args={[0.2, 0.14, 0.29]} />
          <meshStandardMaterial color={palette.boots} roughness={0.45} metalness={0.35} />
        </mesh>
      </group>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.12, 0.74, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow>
          <boxGeometry args={[0.18, 0.62, 0.2]} />
          <meshStandardMaterial color={palette.pants} roughness={0.68} metalness={character === 'synth' ? 0.6 : 0.12} />
        </mesh>
        <mesh position={[0, -0.66, -0.04]} castShadow>
          <boxGeometry args={[0.2, 0.14, 0.29]} />
          <meshStandardMaterial color={palette.boots} roughness={0.45} metalness={0.35} />
        </mesh>
      </group>
    </group>
  );
}
