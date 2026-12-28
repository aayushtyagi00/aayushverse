'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import * as THREE from 'three';
import type { DistrictId } from '@/types/game';
import { createSignTexture } from './textures';
import { useInteractable } from '../interaction/InteractionRegistry';
import { useGameStore } from '@/stores/gameStore';

interface PortalGateProps {
  id: string;
  targetDistrict: DistrictId;
  title: string;
  subtitle: string;
  position: [number, number, number];
  rotationY?: number;
  accentColor: string;
}

export function PortalGate({
  id,
  targetDistrict,
  title,
  subtitle,
  position,
  rotationY = 0,
  accentColor,
}: PortalGateProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const travelToDistrict = useGameStore((s) => s.travelToDistrict);

  const signTex = useMemo(
    () => createSignTexture(title, subtitle, accentColor),
    [title, subtitle, accentColor]
  );

  useInteractable({
    id: `portal-${id}`,
    label: `Enter ${title}`,
    subtitle,
    position: [position[0], position[1] + 1.5, position[2]],
    anchorRef: groupRef,
    anchorOffsetY: 1.5,
    radius: 5.0,
    accentColor,
    actionType: 'portal',
    onInteract: () => travelToDistrict(targetDistrict),
  });

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.45;
    }
    if (innerRef.current) {
      const s = 0.96 + Math.sin(t * 2.2) * 0.04;
      innerRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      {/* Solid side pillar colliders only — archway center stays walkable */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[0.55, 3.3, 0.7]} position={[-2.95, 3.3, 0]} />
        <CuboidCollider args={[0.55, 3.3, 0.7]} position={[2.95, 3.3, 0]} />
      </RigidBody>

      {/* Stepped stone plinth */}
      <mesh position={[0, 0.14, 0]} receiveShadow>
        <boxGeometry args={[7.8, 0.28, 3.2]} />
        <meshStandardMaterial color="#182233" roughness={0.55} metalness={0.45} />
      </mesh>
      <mesh position={[0, 0.3, 0]} receiveShadow>
        <boxGeometry args={[6.2, 0.08, 2.2]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.45} />
      </mesh>

      {/* Left & Right Sculpted Architectural Pillars */}
      {[-2.95, 2.95].map((px) => (
        <group key={px} position={[px, 0, 0]}>
          <mesh position={[0, 3.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.92, 6.2, 1.2]} />
            <meshStandardMaterial color="#243044" roughness={0.4} metalness={0.62} />
          </mesh>
          <mesh position={[px > 0 ? -0.49 : 0.49, 3.1, 0]}>
            <boxGeometry args={[0.08, 5.4, 0.28]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={1.4}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, 6.35, 0]} castShadow>
            <boxGeometry args={[1.22, 0.36, 1.55]} />
            <meshStandardMaterial color="#1a2436" roughness={0.35} metalness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Top Lintel Beam */}
      <mesh position={[0, 6.42, 0]} castShadow>
        <boxGeometry args={[7.6, 0.65, 1.35]} />
        <meshStandardMaterial color="#1f2b3f" roughness={0.35} metalness={0.68} />
      </mesh>

      {/* Floating Sign Board above Portal */}
      <mesh position={[0, 7.65, 0]}>
        <boxGeometry args={[5.2, 1.85, 0.2]} />
        <meshStandardMaterial color="#111a29" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0, 7.65, 0.11]}>
        <planeGeometry args={[5.0, 1.72]} />
        <meshBasicMaterial map={signTex} />
      </mesh>
      <mesh position={[0, 7.65, -0.11]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[5.0, 1.72]} />
        <meshBasicMaterial map={signTex} />
      </mesh>

      {/* Rotating Energy Portal Ring */}
      <mesh ref={ringRef} position={[0, 3.25, 0]}>
        <torusGeometry args={[2.18, 0.08, 12, 48]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.8}
          toneMapped={false}
        />
      </mesh>

      {/* Semi-transparent Holographic Vortex Field */}
      <mesh
        ref={innerRef}
        position={[0, 3.25, 0]}
        onClick={(e) => {
          e.stopPropagation();
          travelToDistrict(targetDistrict);
        }}
      >
        <circleGeometry args={[2.08, 36]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle Ground Pool Light */}
      <pointLight
        position={[0, 3.2, 1.2]}
        color={accentColor}
        intensity={4.5}
        distance={14}
        decay={2}
      />
    </group>
  );
}
