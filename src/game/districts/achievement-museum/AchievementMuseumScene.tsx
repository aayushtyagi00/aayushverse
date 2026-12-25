'use client';

import React, { Suspense, useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { CERTIFICATIONS } from '@/data/certifications';
import { EDUCATION_TIMELINE } from '@/data/education';
import type { CertificationEntry } from '@/types/game';
import { useGameStore } from '@/stores/gameStore';
import { PortalGate } from '@/game/world/PortalGate';
import { WaterPlane } from '@/game/world/WaterPlane';
import {
  AmbientParticles,
  DistrictCollectibles,
  InteractiveTerminal,
  LampBollard,
} from '@/game/world/EnvironmentPrimitives';
import { createSignTexture, createStoneTexture } from '@/game/world/textures';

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
    () => createSignTexture(cert.title, cert.issuer, '#d4b072', '#1c1814'),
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

      {/* Marble gallery wall backing */}
      <mesh position={[0, 3.0, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 5.4, 0.55]} />
        <meshStandardMaterial color="#1f1b18" roughness={0.62} metalness={0.2} />
      </mesh>
      {/* Champagne gold bezel frame */}
      <mesh position={[0, 3.25, 0.14]} castShadow>
        <boxGeometry args={[4.75, 3.5, 0.14]} />
        <meshStandardMaterial color="#c9a96e" roughness={0.28} metalness={0.85} />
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
      <pointLight position={[0, 5.2, 2.2]} color="#ffe7be" intensity={6.5} distance={10} decay={2} />

      <InteractiveTerminal
        id={`cert-exhibit-${cert.id}`}
        label={cert.title}
        subtitle={`${cert.issuer} · ${cert.date}`}
        position={[0, 0, 2.5]}
        rotationY={0}
        accentColor="#d4b072"
        actionType="exhibit"
        onInteract={inspect}
      />
    </group>
  );
}

export function AchievementMuseumScene({ lowQuality }: { lowQuality: boolean }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const stoneTex = useMemo(() => createStoneTexture('#2a2520', 10), []);
  const timelineSignTex = useMemo(
    () => createSignTexture('EDUCATION & JOURNEY', 'ACADEMIC & BUILDING TIMELINE', '#d4b072', '#1c1814'),
    []
  );

  const exhibitPositions: { pos: [number, number, number]; rot: number }[] = [
    { pos: [-11.5, 0, -6.5], rot: Math.PI / 2 },
    { pos: [11.5, 0, -6.5], rot: -Math.PI / 2 },
    { pos: [-11.5, 0, 4.5], rot: Math.PI / 2 },
    { pos: [11.5, 0, 4.5], rot: -Math.PI / 2 },
  ];

  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[21, 1.0, 24]} position={[0, -1.0, 0]} />
      </RigidBody>

      {/* Warm travertine museum gallery floor */}
      <mesh position={[0, -0.75, 0]} receiveShadow>
        <boxGeometry args={[42, 1.5, 48]} />
        <meshStandardMaterial map={stoneTex} roughness={0.62} metalness={0.14} />
      </mesh>
      <mesh position={[0, -4.1, 0]}>
        <boxGeometry args={[38, 5.2, 44]} />
        <meshStandardMaterial color="#181411" roughness={0.92} />
      </mesh>

      {/* Center carpet runner */}
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.05, 40]} />
        <meshStandardMaterial color="#1c1614" roughness={0.85} />
      </mesh>
      <mesh position={[-2.25, 0.04, 0]}>
        <boxGeometry args={[0.1, 0.04, 40]} />
        <meshStandardMaterial color="#d4b072" emissive="#d4b072" emissiveIntensity={0.75} />
      </mesh>
      <mesh position={[2.25, 0.04, 0]}>
        <boxGeometry args={[0.1, 0.04, 40]} />
        <meshStandardMaterial color="#d4b072" emissive="#d4b072" emissiveIntensity={0.75} />
      </mesh>

      {/* Four Real Certificate 3D Exhibits */}
      {CERTIFICATIONS.map((cert, i) => (
        <CertificateExhibit
          key={cert.id}
          cert={cert}
          position={exhibitPositions[i].pos}
          rotationY={exhibitPositions[i].rot}
        />
      ))}

      {/* North Wall: Education & Journey Timeline Gallery */}
      <group position={[0, 0, -16]}>
        <RigidBody type="fixed" colliders={false}>
          <CuboidCollider args={[9.5, 3.2, 1.2]} position={[0, 3.2, -1]} />
        </RigidBody>
        <mesh position={[0, 3.4, -1]} castShadow>
          <boxGeometry args={[19, 6.8, 2.2]} />
          <meshStandardMaterial color="#1d1815" roughness={0.55} metalness={0.28} />
        </mesh>
        <mesh position={[0, 4.9, 0.16]}>
          <planeGeometry args={[9.2, 2.6]} />
          <meshBasicMaterial map={timelineSignTex} />
        </mesh>

        {/* Three physical milestone pillars */}
        {EDUCATION_TIMELINE.map((item, idx) => {
          const x = -5 + idx * 5;
          return (
            <group key={item.id} position={[x, 0, 2.4]}>
              <mesh position={[0, 0.75, 0]} castShadow>
                <cylinderGeometry args={[0.55, 0.7, 1.5, 12]} />
                <meshStandardMaterial color="#2a221c" roughness={0.45} metalness={0.35} />
              </mesh>
              <mesh position={[0, 1.62, 0]}>
                <dodecahedronGeometry args={[0.28, 0]} />
                <meshStandardMaterial
                  color="#d4b072"
                  emissive="#d4b072"
                  emissiveIntensity={1.2}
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
          accentColor="#d4b072"
          actionType="exhibit"
          onInteract={() => setActivePanel({ type: 'education' })}
        />
      </group>

      {[-12, 0, 12].map((z) => (
        <React.Fragment key={z}>
          <LampBollard position={[-4.5, 0, z]} color="#d4b072" />
          <LampBollard position={[4.5, 0, z]} color="#d4b072" />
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
        accentColor="#38bdf8"
      />

      <AmbientParticles count={lowQuality ? 45 : 120} spread={28} height={14} color="#d4b072" />
      <DistrictCollectibles district="achievement-museum" />
      <WaterPlane
        y={-2.5}
        deepColor="#17120e"
        shallowColor="#36281c"
        shimmerColor="#d4b072"
        lowQuality={lowQuality}
      />
    </group>
  );
}
