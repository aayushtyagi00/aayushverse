'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CylinderCollider, CuboidCollider } from '@react-three/rapier';
import * as THREE from 'three';
import { PORTAL_DISTRICTS } from '@/data/districts';
import { useGameStore } from '@/stores/gameStore';
import { PortalGate } from '@/game/world/PortalGate';
import { WaterPlane } from '@/game/world/WaterPlane';
import {
  AmbientParticles,
  DistrictCollectibles,
  InstancedTrees,
  InteractiveTerminal,
  LampBollard,
} from '@/game/world/EnvironmentPrimitives';
import { createArchitecturalTileTexture } from '@/game/world/textures';
import { useInteractable } from '@/game/interaction/InteractionRegistry';

function CentralHoloMap() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const recordHubMapInspect = useGameStore((s) => s.recordHubMapInspect);

  const openMap = () => {
    recordHubMapInspect();
    setActivePanel({ type: 'world-map' });
  };

  useInteractable({
    id: 'hub-holo-map',
    label: 'Open Holographic World Map',
    subtitle: 'Nexus Plaza · 6 Districts',
    position: [0, 1.5, 0],
    radius: 5.5,
    accentColor: '#38bdf8',
    actionType: 'map',
    onInteract: openMap,
  });

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ring1.current) {
      ring1.current.rotation.z = t * 0.25;
      ring1.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.4) * 0.08;
    }
    if (ring2.current) {
      ring2.current.rotation.y = -t * 0.35;
    }
    if (core.current) {
      core.current.rotation.y = t * 0.55;
      core.current.position.y = 3.25 + Math.sin(t * 1.8) * 0.14;
    }
  });

  return (
    <group
      position={[0, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        openMap();
      }}
    >
      {/* Solid inner pedestal collider */}
      <RigidBody type="fixed" colliders={false}>
        <CylinderCollider args={[0.9, 2.7]} position={[0, 0.9, 0]} />
      </RigidBody>

      {/* Stepped octagonal architectural dais */}
      <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.4, 3.85, 0.44, 16]} />
        <meshStandardMaterial color="#182235" roughness={0.45} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0.72, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[2.5, 2.8, 0.65, 16]} />
        <meshStandardMaterial color="#111a2b" roughness={0.35} metalness={0.68} />
      </mesh>
      <mesh position={[0, 1.07, 0]}>
        <cylinderGeometry args={[2.52, 2.52, 0.06, 24]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </mesh>

      {/* Holographic rotating globe & district orbit nodes */}
      <mesh ref={core} position={[0, 3.25, 0]}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.85}
          wireframe
        />
      </mesh>

      <mesh ref={ring1} position={[0, 2.1, 0]}>
        <torusGeometry args={[2.85, 0.05, 12, 64]} />
        <meshStandardMaterial
          color="#d5f76a"
          emissive="#d5f76a"
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>

      <group ref={ring2} position={[0, 3.25, 0]}>
        {PORTAL_DISTRICTS.map((d, i) => {
          const angle = (i / PORTAL_DISTRICTS.length) * Math.PI * 2;
          return (
            <mesh
              key={d.id}
              position={[Math.cos(angle) * 2.15, Math.sin(angle * 2) * 0.28, Math.sin(angle) * 2.15]}
            >
              <sphereGeometry args={[0.16, 12, 12]} />
              <meshStandardMaterial
                color={d.accentColor}
                emissive={d.accentColor}
                emissiveIntensity={1.8}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>

      {/* Subtle light beacon column */}
      <mesh position={[0, 7.5, 0]}>
        <cylinderGeometry args={[0.08, 1.3, 12, 16, 1, true]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <pointLight position={[0, 3.6, 0]} color="#38bdf8" intensity={9} distance={18} decay={2} />
    </group>
  );
}

export function CentralHubScene({ lowQuality }: { lowQuality: boolean }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const floorTex = useMemo(
    () => createArchitecturalTileTexture('#1b2638', '#38bdf8', 0.22, 12),
    []
  );

  const treePositions = useMemo<[number, number, number, number?][]>(
    () => [
      [-14, 0, -21, 1.1],
      [-11, 0, -24, 0.88],
      [14, 0, -21, 1.05],
      [11.5, 0, -24.5, 0.9],
      [-26, 0, 2, 1.15],
      [-24, 0, 6, 0.86],
      [26, 0, 2, 1.1],
      [24, 0, 6, 0.92],
      [-9, 0, 24, 1.0],
      [9, 0, 24, 1.05],
      [-27, 0, -6, 0.95],
      [27, 0, -6, 0.95],
    ],
    []
  );

  return (
    <group>
      {/* Main Floating Island Platform with Rapier Collider */}
      <RigidBody type="fixed" colliders={false}>
        <CylinderCollider args={[1.0, 34]} position={[0, -1.0, 0]} />
        {/* South welcome deck */}
        <CuboidCollider args={[7, 0.6, 4.5]} position={[0, -0.6, 34]} />
      </RigidBody>

      {/* Main plaza slab */}
      <mesh position={[0, -0.7, 0]} receiveShadow>
        <cylinderGeometry args={[34, 32, 1.4, 48]} />
        <meshStandardMaterial map={floorTex} roughness={0.58} metalness={0.28} />
      </mesh>
      {/* Outer beveled rim */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <torusGeometry args={[33.9, 0.42, 12, 64]} />
        <meshStandardMaterial color="#1f2d42" roughness={0.38} metalness={0.62} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <torusGeometry args={[12.5, 0.08, 8, 64]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.85}
          toneMapped={false}
        />
      </mesh>

      {/* Under-island cliff hull */}
      <mesh position={[0, -4.6, 0]}>
        <cylinderGeometry args={[31, 14, 6.6, 20]} />
        <meshStandardMaterial color="#111926" roughness={0.9} metalness={0.18} />
      </mesh>

      {/* Outer perimeter glass guardrail segments (decorative, low visual weight) */}
      {[0.4, 1.48, 2.6, 3.68, 4.78, 5.8].map((ang, i) => {
        const r = 33.2;
        return (
          <group
            key={i}
            position={[Math.cos(ang) * r, 0.55, Math.sin(ang) * r]}
            rotation={[0, -ang + Math.PI / 2, 0]}
          >
            <mesh>
              <boxGeometry args={[8.5, 1.0, 0.14]} />
              <meshStandardMaterial
                color="#7dd3fc"
                transparent
                opacity={0.2}
                roughness={0.1}
                metalness={0.5}
              />
            </mesh>
            <mesh position={[0, 0.54, 0]}>
              <boxGeometry args={[8.7, 0.08, 0.2]} />
              <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
            </mesh>
          </group>
        );
      })}

      {/* Central Holographic World Map Dais */}
      <CentralHoloMap />

      {/* Identity & Approach Terminal inside Hub */}
      <InteractiveTerminal
        id="hub-identity-terminal"
        label="Aayush's Profile"
        subtitle="WORLD 01 · NEXUS"
        position={[0, 0, 11.2]}
        rotationY={Math.PI}
        accentColor="#d5f76a"
        onInteract={() => setActivePanel({ type: 'education' })}
      />

      {/* Five Radial District Portals */}
      {PORTAL_DISTRICTS.map((d) => {
        const pos = d.portalPositionInHub ?? [0, 0, -23];
        const yaw = d.portalAngleInHub ?? 0;
        const len = Math.hypot(pos[0], pos[2]);
        const midX = pos[0] * 0.5;
        const midZ = pos[2] * 0.5;
        const pathAngle = Math.atan2(pos[0], pos[2]);

        return (
          <group key={d.id}>
            {/* Glowing floor walkway connecting dais to portal */}
            <mesh position={[midX, 0.02, midZ]} rotation={[0, pathAngle, 0]} receiveShadow>
              <boxGeometry args={[2.6, 0.04, len - 4]} />
              <meshStandardMaterial color="#101b2d" roughness={0.4} metalness={0.5} />
            </mesh>
            <mesh position={[midX, 0.045, midZ]} rotation={[0, pathAngle, 0]}>
              <boxGeometry args={[0.16, 0.02, len - 6]} />
              <meshStandardMaterial
                color={d.accentColor}
                emissive={d.accentColor}
                emissiveIntensity={1.25}
                toneMapped={false}
              />
            </mesh>

            <LampBollard position={[pos[0] * 0.65 - 1.9, 0, pos[2] * 0.65]} color={d.accentColor} />
            <LampBollard position={[pos[0] * 0.65 + 1.9, 0, pos[2] * 0.65]} color={d.accentColor} />

            <PortalGate
              id={d.id}
              targetDistrict={d.id}
              title={d.shortName}
              subtitle={d.code}
              position={pos}
              rotationY={yaw}
              accentColor={d.accentColor}
            />
          </group>
        );
      })}

      {/* Sculpted distant horizon spire silhouettes for open-world depth */}
      {[
        [-75, -18, -68, 10, 42],
        [72, -16, -62, 12, 38],
        [-84, -20, 48, 14, 34],
        [86, -15, 52, 11, 46],
        [0, -22, -96, 18, 52],
      ].map(([x, y, z, r, h], idx) => (
        <mesh key={idx} position={[x, y + h / 2, z]}>
          <cylinderGeometry args={[r * 0.45, r, h, 8]} />
          <meshStandardMaterial color="#142336" roughness={0.85} metalness={0.22} />
        </mesh>
      ))}

      {/* Instanced vegetation */}
      <InstancedTrees positions={treePositions} foliageColor="#1d4c40" />

      {/* Ambient atmosphere */}
      <AmbientParticles count={lowQuality ? 60 : 180} spread={44} height={18} color="#7dd3fc" />

      {/* Collectible Data Fragments */}
      <DistrictCollectibles district="central-hub" />

      {/* Animated water ocean */}
      <WaterPlane
        y={-2.2}
        deepColor="#081526"
        shallowColor="#164266"
        shimmerColor="#38bdf8"
        lowQuality={lowQuality}
      />
    </group>
  );
}
