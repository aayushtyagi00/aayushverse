'use client';

import React, { useMemo } from 'react';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { SKILL_LABS } from '@/data/skills';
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
import { createArchitecturalTileTexture, createSignTexture } from '@/game/world/textures';
import type { SkillLab } from '@/types/game';

function LabBuilding({ lab }: { lab: SkillLab }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const recordLabInspect = useGameStore((s) => s.recordLabInspect);
  const signTex = useMemo(
    () => createSignTexture(lab.buildingName, lab.code, lab.accentColor),
    [lab.buildingName, lab.code, lab.accentColor]
  );

  const facingInward = lab.position[0] < 0 ? Math.PI / 2 : -Math.PI / 2;
  const termOffset = lab.position[0] < 0 ? 5.6 : -5.6;

  const openLab = () => {
    recordLabInspect(lab.id);
    setActivePanel({ type: 'skill-lab', labId: lab.id });
  };

  return (
    <group position={lab.position}>
      {/* Solid building collider */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[4.4, 4.2, 4.2]} position={[0, 4.2, 0]} />
      </RigidBody>

      {/* Architectural concrete foundation */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.4, 0.5, 9.0]} />
        <meshStandardMaterial color="#1b2434" roughness={0.5} metalness={0.42} />
      </mesh>

      {/* Core glass lab atrium */}
      <mesh position={[0, 3.8, 0]} castShadow receiveShadow>
        <boxGeometry args={[8.2, 6.8, 7.6]} />
        <meshStandardMaterial color="#141e2e" roughness={0.28} metalness={0.68} />
      </mesh>
      {/* Front glass curtain wall */}
      <mesh position={[lab.position[0] < 0 ? 4.14 : -4.14, 3.6, 0]}>
        <boxGeometry args={[0.14, 5.4, 6.2]} />
        <meshStandardMaterial
          color={lab.accentColor}
          emissive={lab.accentColor}
          emissiveIntensity={0.25}
          transparent
          opacity={0.48}
          roughness={0.08}
          metalness={0.75}
        />
      </mesh>

      {/* Accent structural mullions & roof overhang */}
      <mesh position={[0, 7.4, 0]} castShadow>
        <boxGeometry args={[9.6, 0.55, 9.2]} />
        <meshStandardMaterial color="#233046" roughness={0.35} metalness={0.65} />
      </mesh>
      <mesh position={[0, 7.72, 0]}>
        <boxGeometry args={[9.0, 0.12, 8.6]} />
        <meshStandardMaterial
          color={lab.accentColor}
          emissive={lab.accentColor}
          emissiveIntensity={1.25}
          toneMapped={false}
        />
      </mesh>

      {/* Rooftop holographic dish / tower detail */}
      <mesh position={[0, 8.8, 0]}>
        <cylinderGeometry args={[0.55, 0.85, 2.0, 8]} />
        <meshStandardMaterial color="#1a2538" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[0, 10.1, 0]}>
        <torusGeometry args={[1.15, 0.06, 10, 32]} />
        <meshStandardMaterial
          color={lab.accentColor}
          emissive={lab.accentColor}
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>

      {/* Front sign facing central promenade */}
      <mesh
        position={[lab.position[0] < 0 ? 4.26 : -4.26, 6.1, 0]}
        rotation={[0, facingInward, 0]}
      >
        <planeGeometry args={[5.4, 1.85]} />
        <meshBasicMaterial map={signTex} />
      </mesh>

      {/* Interactive Lab Terminal */}
      <InteractiveTerminal
        id={`dev-lab-${lab.id}`}
        label={lab.buildingName}
        subtitle="Inspect Tech Stack"
        position={[termOffset, 0, 0]}
        rotationY={facingInward}
        accentColor={lab.accentColor}
        onInteract={openLab}
      />
    </group>
  );
}

export function DeveloperCityScene({ lowQuality }: { lowQuality: boolean }) {
  const floorTex = useMemo(
    () => createArchitecturalTileTexture('#1b2536', '#22d3ee', 0.2, 14),
    []
  );

  const trees = useMemo<[number, number, number, number?][]>(
    () => [
      [-23, 0, -18, 1.1],
      [23, 0, -18, 1.1],
      [-23, 0, 18, 1.0],
      [23, 0, 18, 1.0],
      [-8, 0, -21, 0.9],
      [8, 0, -21, 0.9],
    ],
    []
  );

  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[28, 1.0, 28]} position={[0, -1.0, 0]} />
      </RigidBody>

      {/* Main urban campus slab */}
      <mesh position={[0, -0.75, 0]} receiveShadow>
        <boxGeometry args={[56, 1.5, 56]} />
        <meshStandardMaterial map={floorTex} roughness={0.55} metalness={0.3} />
      </mesh>
      <mesh position={[0, -4.2, 0]}>
        <boxGeometry args={[52, 5.5, 52]} />
        <meshStandardMaterial color="#111927" roughness={0.9} />
      </mesh>

      {/* Central Skywalk Spine & Reflection Pool */}
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <boxGeometry args={[6.8, 0.06, 46]} />
        <meshStandardMaterial color="#111b2c" roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0.14, 1]} receiveShadow>
        <cylinderGeometry args={[3.2, 3.6, 0.28, 16]} />
        <meshStandardMaterial color="#1f2d42" roughness={0.35} metalness={0.62} />
      </mesh>
      <mesh position={[0, 0.3, 1]}>
        <cylinderGeometry args={[2.5, 2.5, 0.06, 24]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Central floating code spire sculpture */}
      <mesh position={[0, 4.4, 1]}>
        <octahedronGeometry args={[1.45, 0]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.95}
          wireframe
        />
      </mesh>

      {/* Four specialized labs from central data file */}
      {SKILL_LABS.map((lab) => (
        <LabBuilding key={lab.id} lab={lab} />
      ))}

      {/* Streetlight bollards along central spine */}
      {[-12, -4, 4, 12, 18].map((z) => (
        <React.Fragment key={z}>
          <LampBollard position={[-3.8, 0, z]} color="#22d3ee" />
          <LampBollard position={[3.8, 0, z]} color="#60a5fa" />
        </React.Fragment>
      ))}

      {/* Return Portal back to Central Hub */}
      <PortalGate
        id="dev-return-hub"
        targetDistrict="central-hub"
        title="Central Hub"
        subtitle="Return · WORLD 01"
        position={[0, 0, 24.5]}
        rotationY={Math.PI}
        accentColor="#38bdf8"
      />

      <InstancedTrees positions={trees} foliageColor="#1e494a" />
      <AmbientParticles count={lowQuality ? 55 : 150} spread={36} height={16} color="#22d3ee" />
      <DistrictCollectibles district="developer-city" />
      <WaterPlane
        y={-2.4}
        deepColor="#091829"
        shallowColor="#143e59"
        shimmerColor="#22d3ee"
        lowQuality={lowQuality}
      />
    </group>
  );
}
