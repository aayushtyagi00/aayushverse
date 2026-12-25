'use client';

import React, { Suspense, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CylinderCollider } from '@react-three/rapier';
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

const COMM_TOWER_GLB = '/assets/environments/communication-tower/comm_tower_deck.glb';
preloadGlb(COMM_TOWER_GLB);

function OrbitalBeaconSculpture() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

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
  });

  return (
    <group position={[0, 7.6, -2.5]}>
      {/* V1 homage: rotating faceted gold polyhedron inside orbital rings */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.65, 0]} />
        <meshStandardMaterial
          color="#F0B96A"
          roughness={0.2}
          metalness={0.9}
          emissive="#F0B96A"
          emissiveIntensity={0.55}
        />
      </mesh>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[2.3, 0]} />
        <meshStandardMaterial color="#48D6CE" wireframe emissive="#48D6CE" emissiveIntensity={0.95} />
      </mesh>
      <mesh ref={outerRef}>
        <torusGeometry args={[3.4, 0.08, 12, 64]} />
        <meshStandardMaterial
          color="#F0B96A"
          emissive="#F0B96A"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>
      {/* Vertical sky transmission beam */}
      <mesh position={[0, 12, 0]}>
        <cylinderGeometry args={[0.12, 0.9, 24, 16, 1, true]} />
        <meshBasicMaterial
          color="#F0B96A"
          transparent
          opacity={0.14}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <pointLight color="#F0B96A" intensity={12} distance={24} decay={2} />
    </group>
  );
}

export function CommunicationTowerScene({ lowQuality }: { lowQuality: boolean }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);

  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        {/* Walkable sky-deck matching comm_tower_deck.glb */}
        <CylinderCollider args={[1.0, 23.8]} position={[0, -1.0, 0]} />
        {/* Central beacon pedestal collider */}
        <CylinderCollider args={[1.85, 2.75]} position={[0, 1.85, -2.5]} />
      </RigidBody>

      {/* Blender 1K-PBR Communication Tower Deck (7 draw calls, curved glass windscreen, spire shaft, antenna masts) */}
      <Suspense fallback={null}>
        <GlbModel url={COMM_TOWER_GLB} lowQuality={lowQuality} />
      </Suspense>

      <OrbitalBeaconSculpture />

      {/* Three Primary Interactive Consoles */}
      <InteractiveTerminal
        id="tower-contact-term"
        label="Contact Console"
        subtitle="Send Direct Message"
        position={[0, 0, 5.2]}
        rotationY={Math.PI}
        accentColor="#F0B96A"
        onInteract={() => setActivePanel({ type: 'contact' })}
      />
      <InteractiveTerminal
        id="tower-resume-term"
        label="Resume Access"
        subtitle="Printable CV / PDF"
        position={[-8.8, 0, -0.8]}
        rotationY={Math.PI / 2.6}
        accentColor="#DDE5E8"
        onInteract={() => setActivePanel({ type: 'resume' })}
      />
      <InteractiveTerminal
        id="tower-social-term"
        label="Signal Beacons"
        subtitle="GitHub · LinkedIn · X"
        position={[8.8, 0, -0.8]}
        rotationY={-Math.PI / 2.6}
        accentColor="#48D6CE"
        onInteract={() => setActivePanel({ type: 'social' })}
      />

      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <LampBollard
            key={i}
            position={[Math.cos(a) * 16.5, 0, Math.sin(a) * 16.5]}
            color={i % 2 === 0 ? '#F0B96A' : '#48D6CE'}
          />
        );
      })}

      {/* Return Portal */}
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
