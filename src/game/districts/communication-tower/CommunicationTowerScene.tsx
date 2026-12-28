'use client';

import React, { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CylinderCollider, CuboidCollider } from '@react-three/rapier';
import * as THREE from 'three';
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

const COMM_TOWER_GLB = '/assets/environments/communication-tower/comm_tower_deck.glb';
preloadGlb(COMM_TOWER_GLB);

function OrbitalBeaconSculpture() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.28;
      outerRef.current.rotation.x = Math.sin(t * 0.35) * 0.22;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.42;
      innerRef.current.rotation.z = t * 0.3;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.6;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = -t * 0.22;
    }
  });

  return (
    <group position={[0, 7.2, -2.5]}>
      {/* Faceted Warm Gold core inside orbital rings */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.65, 0]} />
        <meshStandardMaterial
          color="#F0B96A"
          roughness={0.2}
          metalness={0.9}
          emissive="#F0B96A"
          emissiveIntensity={0.62}
        />
      </mesh>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[2.35, 0]} />
        <meshStandardMaterial color="#48D6CE" wireframe emissive="#48D6CE" emissiveIntensity={1.0} />
      </mesh>
      <mesh ref={outerRef}>
        <torusGeometry args={[3.45, 0.08, 12, 64]} />
        <meshStandardMaterial
          color="#F0B96A"
          emissive="#F0B96A"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={haloRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 7.1, 0]}>
        <torusGeometry args={[8.4, 0.05, 8, 64]} />
        <meshStandardMaterial
          color="#48D6CE"
          emissive="#48D6CE"
          emissiveIntensity={1.35}
          toneMapped={false}
        />
      </mesh>
      {/* Vertical sky transmission beam */}
      <mesh position={[0, 12, 0]}>
        <cylinderGeometry args={[0.14, 0.95, 24, 16, 1, true]} />
        <meshBasicMaterial
          color="#F0B96A"
          transparent
          opacity={0.14}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <pointLight color="#F0B96A" intensity={14} distance={26} decay={2} />
    </group>
  );
}

export function CommunicationTowerScene({ lowQuality }: { lowQuality: boolean }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);

  const hubHeaderTex = useMemo(
    () =>
      createSignTexture(
        'COMMUNICATION HUB',
        'CONTACT · RESUME · VERIFIED SIGNALS',
        '#F0B96A',
        '#101B2A'
      ),
    []
  );
  const resumeSignTex = useMemo(
    () => createSignTexture('RESUME / CV', 'DOWNLOAD PDF & VIEW ONLINE', '#48D6CE', '#101B2A'),
    []
  );
  const socialSignTex = useMemo(
    () => createSignTexture('SIGNAL BEACONS', 'GITHUB · LINKEDIN · X · EMAIL', '#F0B96A', '#101B2A'),
    []
  );

  // Arch base colliders matching Blender W06_CommTower (Blender Y = -Three.js Z)
  const archBaseColliders = useMemo<[number, number, number][]>(
    () =>
      [42, 138, 222, 318].map((deg) => {
        const a = (deg * Math.PI) / 180;
        const bx = Math.cos(a) * 17.6;
        const byBl = 2.5 + Math.sin(a) * 17.6;
        return [bx, 1.0, -byBl];
      }),
    []
  );

  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        {/* Walkable sky-deck matching rebuilt comm_tower_deck.glb */}
        <CylinderCollider args={[1.0, 23.8]} position={[0, -1.0, 0]} />
        {/* Central elevated relay dais collider */}
        <CylinderCollider args={[2.0, 3.85]} position={[0, 2.0, -2.5]} />
        {/* Arch base plinth colliders */}
        {archBaseColliders.map((pos, idx) => (
          <CylinderCollider key={idx} args={[1.0, 1.45]} position={pos} />
        ))}
        {/* Side backing console walls (West Resume / East Signals) */}
        <CuboidCollider args={[0.5, 2.0, 2.4]} position={[-13.7, 2.0, -1.2]} />
        <CuboidCollider args={[0.5, 2.0, 2.4]} position={[13.7, 2.0, -1.2]} />
        {/* Twin deep-space satellite dish pylons */}
        <CylinderCollider args={[2.2, 1.7]} position={[-16.0, 2.2, -10.2]} />
        <CylinderCollider args={[2.2, 1.7]} position={[16.0, 2.2, -10.2]} />
        {/* North curved observation wall proxy */}
        <CuboidCollider args={[10.5, 2.4, 1.2]} position={[0, 2.4, -20.5]} />
      </RigidBody>

      {/* Rebuilt Blender Communication Hub Deck (8 draw calls, halo crown arches, twin dishes, glass balustrade, radial walkways) */}
      <Suspense fallback={null}>
        <GlbModel url={COMM_TOWER_GLB} lowQuality={lowQuality} />
      </Suspense>

      <OrbitalBeaconSculpture />

      {/* North Observation Hub Banner */}
      <mesh position={[0, 6.2, -19.2]}>
        <boxGeometry args={[9.4, 2.15, 0.22]} />
        <meshStandardMaterial color="#101B2A" roughness={0.35} metalness={0.75} />
      </mesh>
      <mesh position={[0, 6.2, -19.06]}>
        <planeGeometry args={[9.0, 1.9]} />
        <meshBasicMaterial map={hubHeaderTex} />
      </mesh>

      {/* West Resume Alcove Signage */}
      <mesh position={[-13.3, 2.85, -1.2]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[4.0, 1.4]} />
        <meshBasicMaterial map={resumeSignTex} />
      </mesh>

      {/* East Signal Beacons Alcove Signage */}
      <mesh position={[13.3, 2.85, -1.2]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[4.0, 1.4]} />
        <meshBasicMaterial map={socialSignTex} />
      </mesh>

      {/* Three Primary Interactive Consoles seated EXACTLY on Blender radial pads */}
      <InteractiveTerminal
        id="tower-contact-term"
        label="Contact Console"
        subtitle="Send via Formspree"
        position={[0, 0, 6.4]}
        rotationY={0}
        accentColor="#F0B96A"
        onInteract={() => setActivePanel({ type: 'contact' })}
      />
      <InteractiveTerminal
        id="tower-resume-term"
        label="Resume / CV"
        subtitle="Preview & Download PDF"
        position={[-9.6, 0, -1.2]}
        rotationY={Math.PI / 2}
        accentColor="#48D6CE"
        onInteract={() => setActivePanel({ type: 'resume' })}
      />
      <InteractiveTerminal
        id="tower-social-term"
        label="Signal Beacons"
        subtitle="GitHub · LinkedIn · X"
        position={[9.6, 0, -1.2]}
        rotationY={-Math.PI / 2}
        accentColor="#F0B96A"
        onInteract={() => setActivePanel({ type: 'social' })}
      />

      {/* Subtle guide bollards flanking central arrival walkway */}
      {[-14.5, -10.5].map((z) => (
        <React.Fragment key={z}>
          <LampBollard position={[-3.3, 0, -z]} color="#F0B96A" />
          <LampBollard position={[3.3, 0, -z]} color="#F0B96A" />
        </React.Fragment>
      ))}

      {/* Return Portal seated squarely on Blender arrival pad (0, 0, 19.8) */}
      <PortalGate
        id="tower-return-hub"
        targetDistrict="central-hub"
        title="Central Hub"
        subtitle="Return · WORLD 01"
        position={[0, 0, 19.8]}
        rotationY={Math.PI}
        accentColor="#48D6CE"
      />

      <AmbientParticles count={lowQuality ? 55 : 160} spread={32} height={22} color="#F0B96A" />
      <DistrictCollectibles district="communication-tower" />
      <WaterPlane
        y={-8.5}
        deepColor="#101B2A"
        shallowColor="#263C50"
        shimmerColor="#F0B96A"
        lowQuality={lowQuality}
      />
    </group>
  );
}
