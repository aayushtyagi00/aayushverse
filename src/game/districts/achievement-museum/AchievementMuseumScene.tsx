'use client';

import React, { Suspense, useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { CERTIFICATIONS } from '@/data/certifications';
import { EDUCATION_TIMELINE } from '@/data/education';
import type { CertificationEntry } from '@/types/game';
import { useGameStore } from '@/stores/gameStore';
import { GlbModel, preloadGlb } from '@/game/world/AssetLoader';
import { PortalGate } from '@/game/world/PortalGate';
import { WaterPlane } from '@/game/world/WaterPlane';
import {
  AmbientParticles,
  DistrictCollectibles,
  InteractiveTerminal,
  LampBollard,
} from '@/game/world/EnvironmentPrimitives';
import { createSignTexture } from '@/game/world/textures';

const MUSEUM_GLB = '/assets/environments/achievement-museum/museum_hall.glb';
preloadGlb(MUSEUM_GLB);

function CertificateCanvas({ url }: { url: string }) {
  const tex = useTexture(url);
  return (
    <mesh position={[0, 3.25, 0.24]}>
      <planeGeometry args={[4.4, 3.15]} />
      <meshBasicMaterial map={tex} />
    </mesh>
  );
}

function CertificateExhibit({
  cert,
  position,
  rotationY,
}: {
  cert: CertificationEntry;
  position: [number, number, number];
  rotationY: number;
}) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const recordCertInspect = useGameStore((s) => s.recordCertInspect);
  const fallbackTex = useMemo(
    () => createSignTexture(cert.title, cert.issuer, '#F0B96A', '#101B2A'),
    [cert.title, cert.issuer]
  );

  const inspect = () => {
    recordCertInspect(cert.id);
    setActivePanel({ type: 'certificate', certId: cert.id });
  };

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[2.6, 2.7, 0.55]} position={[0, 2.7, 0]} />
      </RigidBody>

      {/* Midnight Navy gallery wall backing */}
      <mesh position={[0, 3.0, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 5.4, 0.55]} />
        <meshStandardMaterial color="#101B2A" roughness={0.48} metalness={0.38} />
      </mesh>
      {/* Warm Gold bezel frame */}
      <mesh position={[0, 3.25, 0.14]} castShadow>
        <boxGeometry args={[4.75, 3.5, 0.14]} />
        <meshStandardMaterial color="#F0B96A" roughness={0.24} metalness={0.88} />
      </mesh>

      <Suspense
        fallback={
          <mesh position={[0, 3.25, 0.24]}>
            <planeGeometry args={[4.4, 3.15]} />
            <meshBasicMaterial map={fallbackTex} />
          </mesh>
        }
      >
        <CertificateCanvas url={cert.imageUrl} />
      </Suspense>

      {/* Museum overhead gallery light */}
      <pointLight position={[0, 5.2, 2.2]} color="#ffe7be" intensity={7} distance={11} decay={2} />

      <InteractiveTerminal
        id={`cert-exhibit-${cert.id}`}
        label={cert.title}
        subtitle={`${cert.issuer} · ${cert.date}`}
        position={[0, 0, 2.5]}
        rotationY={0}
        accentColor="#F0B96A"
        actionType="exhibit"
        onInteract={inspect}
      />
    </group>
  );
}

export function AchievementMuseumScene({ lowQuality }: { lowQuality: boolean }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const timelineSignTex = useMemo(
    () => createSignTexture('EDUCATION & JOURNEY', 'ACADEMIC & BUILDING TIMELINE', '#F0B96A', '#101B2A'),
    []
  );

  const exhibitPositions: { pos: [number, number, number]; rot: number }[] = [
    { pos: [-12.0, 0, -6.5], rot: Math.PI / 2 },
    { pos: [12.0, 0, -6.5], rot: -Math.PI / 2 },
    { pos: [-12.0, 0, 4.5], rot: Math.PI / 2 },
    { pos: [12.0, 0, 4.5], rot: -Math.PI / 2 },
  ];

  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        {/* Main walkable gallery deck matching museum_hall.glb */}
        <CuboidCollider args={[22, 1.0, 25]} position={[0, -1.0, 0]} />
        {/* North Education Wall collider */}
        <CuboidCollider args={[10.2, 3.8, 1.6]} position={[0, 3.8, -17.2]} />
        {/* Safety perimeter walls */}
        <CuboidCollider args={[0.8, 8, 25]} position={[-21.5, 4, 0]} />
        <CuboidCollider args={[0.8, 8, 25]} position={[21.5, 4, 0]} />
      </RigidBody>

      {/* Blender 1K-PBR Museum Hall (6 draw calls, vaulted Titanium skylight ribs, Warm Gold runner) */}
      <Suspense fallback={null}>
        <GlbModel url={MUSEUM_GLB} lowQuality={lowQuality} />
      </Suspense>

      {/* Four Real Certificate 3D Exhibits */}
      {CERTIFICATIONS.map((cert, i) => (
        <CertificateExhibit
          key={cert.id}
          cert={cert}
          position={exhibitPositions[i].pos}
          rotationY={exhibitPositions[i].rot}
        />
      ))}

      {/* North Wall: Education & Journey Timeline Gallery (mounted clear of GoldLight trim at z=-15.61) */}
      <group position={[0, 0, -16]}>
        <mesh position={[0, 4.6, 0.56]}>
          <planeGeometry args={[9.2, 2.5]} />
          <meshBasicMaterial map={timelineSignTex} />
        </mesh>

        {/* Three physical milestone pillars */}
        {EDUCATION_TIMELINE.map((item, idx) => {
          const x = -5 + idx * 5;
          return (
            <group key={item.id} position={[x, 0, 2.6]}>
              <mesh position={[0, 0.75, 0]} castShadow>
                <cylinderGeometry args={[0.55, 0.7, 1.5, 12]} />
                <meshStandardMaterial color="#263C50" roughness={0.38} metalness={0.45} />
              </mesh>
              <mesh position={[0, 1.62, 0]}>
                <dodecahedronGeometry args={[0.28, 0]} />
                <meshStandardMaterial
                  color="#F0B96A"
                  emissive="#F0B96A"
                  emissiveIntensity={1.3}
                  toneMapped={false}
                />
              </mesh>
            </group>
          );
        })}

        <InteractiveTerminal
          id="museum-education-term"
          label="Education Timeline"
          subtitle="LPU & Milestones"
          position={[0, 0, 5.2]}
          rotationY={0}
          accentColor="#F0B96A"
          actionType="exhibit"
          onInteract={() => setActivePanel({ type: 'education' })}
        />
      </group>

      {[-12, 0, 12].map((z) => (
        <React.Fragment key={z}>
          <LampBollard position={[-4.5, 0, z]} color="#F0B96A" />
          <LampBollard position={[4.5, 0, z]} color="#F0B96A" />
        </React.Fragment>
      ))}

      {/* Return Portal */}
      <PortalGate
        id="museum-return-hub"
        targetDistrict="central-hub"
        title="Central Hub"
        subtitle="Return · WORLD 01"
        position={[0, 0, 20.5]}
        rotationY={Math.PI}
        accentColor="#48D6CE"
      />

      <AmbientParticles count={lowQuality ? 45 : 120} spread={28} height={14} color="#F0B96A" />
      <DistrictCollectibles district="achievement-museum" />
      <WaterPlane
        y={-2.5}
        deepColor="#101B2A"
        shallowColor="#263C50"
        shimmerColor="#F0B96A"
        lowQuality={lowQuality}
      />
    </group>
  );
}
