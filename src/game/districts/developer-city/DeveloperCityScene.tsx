'use client';

import React, { Suspense, useMemo } from 'react';
import { RigidBody, CuboidCollider, CylinderCollider } from '@react-three/rapier';
import { SKILL_LABS } from '@/data/skills';
import { useGameStore } from '@/stores/gameStore';
import { GlbModel, preloadGlb } from '@/game/world/AssetLoader';
import { PortalGate } from '@/game/world/PortalGate';
import { WaterPlane } from '@/game/world/WaterPlane';
import {
  AmbientParticles,
  DistrictCollectibles,
  InstancedTrees,
  InteractiveTerminal,
  LampBollard,
} from '@/game/world/EnvironmentPrimitives';
import { createSignTexture } from '@/game/world/textures';
import type { SkillLab } from '@/types/game';

const DEV_CITY_GLB = '/assets/environments/developer-city/dev_city_campus.glb';
preloadGlb(DEV_CITY_GLB);

function LabAnchor({ lab }: { lab: SkillLab }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const recordLabInspect = useGameStore((s) => s.recordLabInspect);
  const signTex = useMemo(
    () => createSignTexture(lab.buildingName, lab.code, lab.accentColor, '#101B2A'),
    [lab.buildingName, lab.code, lab.accentColor]
  );

  const isLeft = lab.position[0] < 0;
  const facingInward = isLeft ? Math.PI / 2 : -Math.PI / 2;
  const termOffset = isLeft ? 6.2 : -6.2;

  const openLab = () => {
    recordLabInspect(lab.id);
    setActivePanel({ type: 'skill-lab', labId: lab.id });
  };

  return (
    <group position={lab.position}>
      {/* Solid Rapier collider matching Blender curved glass lab footprint */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[4.6, 7.8, 4.4]} position={[0, 7.8, 0]} />
      </RigidBody>

      {/* Architectural sign mounted clear of inward glass curtain wall */}
      <mesh
        position={[isLeft ? 5.05 : -5.05, 6.2, 0]}
        rotation={[0, facingInward, 0]}
      >
        <planeGeometry args={[5.4, 1.82]} />
        <meshBasicMaterial map={signTex} />
      </mesh>
      <pointLight
        position={[isLeft ? 5.8 : -5.8, 5.2, 0]}
        color={lab.accentColor}
        intensity={6}
        distance={14}
        decay={2}
      />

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
  const trees = useMemo<[number, number, number, number?][]>(
    () => [
      [-23, 0, -18, 1.15],
      [23, 0, -18, 1.15],
      [-23, 0, 18, 1.05],
      [23, 0, 18, 1.05],
      [-9, 0, -22, 0.95],
      [9, 0, -22, 0.95],
    ],
    []
  );

  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        {/* Main walkable campus deck matching dev_city_campus.glb */}
        <CuboidCollider args={[29, 1.0, 29]} position={[0, -1.0, 0]} />
        {/* Central fountain spire collider so avatar walks around water feature */}
        <CylinderCollider args={[1.0, 2.7]} position={[0, 1.0, 1]} />
        {/* Safety perimeter walls */}
        <CuboidCollider args={[0.8, 8, 29]} position={[-28.5, 4, 0]} />
        <CuboidCollider args={[0.8, 8, 29]} position={[28.5, 4, 0]} />
        <CuboidCollider args={[29, 8, 0.8]} position={[0, 4, -28.5]} />
      </RigidBody>

      {/* Blender 1K-PBR Developer City Campus (10 draw calls, curved glass labs, skywalks, skyline) */}
      <Suspense fallback={null}>
        <GlbModel url={DEV_CITY_GLB} lowQuality={lowQuality} />
      </Suspense>

      {/* Animated holographic code spire above central canal fountain */}
      <mesh position={[0, 4.4, 1]}>
        <octahedronGeometry args={[1.45, 0]} />
        <meshStandardMaterial
          color="#48D6CE"
          emissive="#48D6CE"
          emissiveIntensity={1.1}
          wireframe
          toneMapped={false}
        />
      </mesh>
      <pointLight position={[0, 4.2, 1]} color="#48D6CE" intensity={8} distance={18} decay={2} />

      {/* Four specialized labs from central data file */}
      {SKILL_LABS.map((lab) => (
        <LabAnchor key={lab.id} lab={lab} />
      ))}

      {/* Streetlight bollards flanking central canal (outside water bounds ±3.6) */}
      {[-12, -4, 4, 12, 18].map((z) => (
        <React.Fragment key={z}>
          <LampBollard position={[-4.4, 0, z]} color="#48D6CE" />
          <LampBollard position={[4.4, 0, z]} color="#F0B96A" />
        </React.Fragment>
      ))}

      {/* Return Portal back to Central Hub */}
      <PortalGate
        id="dev-return-hub"
        targetDistrict="central-hub"
        title="Central Hub"
        subtitle="Return · WORLD 01"
        position={[0, 0, 25.0]}
        rotationY={Math.PI}
        accentColor="#48D6CE"
      />

      <InstancedTrees positions={trees} foliageColor="#264b3b" />
      <AmbientParticles count={lowQuality ? 55 : 150} spread={36} height={16} color="#48D6CE" />
      <DistrictCollectibles district="developer-city" />
      <WaterPlane
        y={-2.4}
        deepColor="#101B2A"
        shallowColor="#263C50"
        shimmerColor="#48D6CE"
        lowQuality={lowQuality}
      />
    </group>
  );
}
