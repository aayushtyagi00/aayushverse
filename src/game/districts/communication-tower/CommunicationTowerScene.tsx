'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CylinderCollider } from '@react-three/rapier';
import * as THREE from 'three';
import { useGameStore } from '@/stores/gameStore';
import { PortalGate } from '@/game/world/PortalGate';
import { WaterPlane } from '@/game/world/WaterPlane';
import {
  AmbientParticles,
  DistrictCollectibles,
  InteractiveTerminal,
  LampBollard,
} from '@/game/world/EnvironmentPrimitives';
import { createArchitecturalTileTexture } from '@/game/world/textures';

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
          color="#d4b072"
          roughness={0.22}
          metalness={0.88}
          emissive="#f59e0b"
          emissiveIntensity={0.45}
        />
      </mesh>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[2.3, 0]} />
        <meshStandardMaterial color="#f59e0b" wireframe emissive="#f59e0b" emissiveIntensity={0.9} />
      </mesh>
      <mesh ref={outerRef}>
        <torusGeometry args={[3.4, 0.08, 12, 64]} />
        <meshStandardMaterial
          color="#ffd29d"
          emissive="#f59e0b"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>
      {/* Vertical sky transmission beam */}
      <mesh position={[0, 12, 0]}>
        <cylinderGeometry args={[0.12, 0.9, 24, 16, 1, true]} />
        <meshBasicMaterial
          color="#f59e0b"
          transparent
          opacity={0.14}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <pointLight color="#f59e0b" intensity={12} distance={24} decay={2} />
    </group>
  );
}

export function CommunicationTowerScene({ lowQuality }: { lowQuality: boolean }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const floorTex = useMemo(
    () => createArchitecturalTileTexture('#1b1a28', '#f59e0b', 0.2, 10),
    []
  );

  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        <CylinderCollider args={[1.0, 23]} position={[0, -1.0, 0]} />
        <CylinderCollider args={[1.2, 2.2]} position={[0, 1.2, -2.5]} />
      </RigidBody>

      {/* High-Altitude Observation Sky-Deck */}
      <mesh position={[0, -0.75, 0]} receiveShadow>
        <cylinderGeometry args={[23, 21, 1.5, 48]} />
        <meshStandardMaterial map={floorTex} roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <torusGeometry args={[22.4, 0.14, 10, 64]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={1.1}
          toneMapped={false}
        />
      </mesh>
      {/* Towering spire shaft beneath deck */}
      <mesh position={[0, -16, 0]}>
        <cylinderGeometry args={[9, 14, 30, 18]} />
        <meshStandardMaterial color="#151422" roughness={0.78} metalness={0.45} />
      </mesh>

      {/* Center Beacon Spire Base */}
      <mesh position={[0, 1.8, -2.5]} castShadow>
        <cylinderGeometry args={[1.5, 2.4, 3.6, 12]} />
        <meshStandardMaterial color="#1f1e30" roughness={0.35} metalness={0.75} />
      </mesh>
      <OrbitalBeaconSculpture />

      {/* Three Primary Interactive Consoles */}
      <InteractiveTerminal
        id="tower-contact-term"
        label="Contact Console"
        subtitle="Send Direct Message"
        position={[0, 0, 5.2]}
        rotationY={Math.PI}
        accentColor="#f59e0b"
        onInteract={() => setActivePanel({ type: 'contact' })}
      />
      <InteractiveTerminal
        id="tower-resume-term"
        label="Resume Access"
        subtitle="Printable CV / PDF"
        position={[-8.8, 0, -0.8]}
        rotationY={Math.PI / 2.6}
        accentColor="#d5f76a"
        onInteract={() => setActivePanel({ type: 'resume' })}
      />
      <InteractiveTerminal
        id="tower-social-term"
        label="Signal Beacons"
        subtitle="GitHub · LinkedIn · X"
        position={[8.8, 0, -0.8]}
        rotationY={-Math.PI / 2.6}
        accentColor="#38bdf8"
        onInteract={() => setActivePanel({ type: 'social' })}
      />

      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <LampBollard
            key={i}
            position={[Math.cos(a) * 16.5, 0, Math.sin(a) * 16.5]}
            color={i % 2 === 0 ? '#f59e0b' : '#38bdf8'}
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
        accentColor="#38bdf8"
      />

      <AmbientParticles count={lowQuality ? 55 : 160} spread={32} height={22} color="#ffd29d" />
      <DistrictCollectibles district="communication-tower" />
      <WaterPlane
        y={-8.5}
        deepColor="#121020"
        shallowColor="#362738"
        shimmerColor="#f59e0b"
        lowQuality={lowQuality}
      />
    </group>
  );
}
