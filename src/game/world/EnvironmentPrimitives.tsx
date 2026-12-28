'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { DistrictId } from '@/types/game';
import { COLLECTIBLES } from '@/data/missions';
import { useGameStore } from '@/stores/gameStore';
import { useInteractable } from '../interaction/InteractionRegistry';
import { createSignTexture } from './textures';

/**
 * Sky dome gradient mesh for crisp atmospheric lighting without external HDR fetches.
 */
export function SkyDome({ topColor, horizonColor }: { topColor: string; horizonColor: string }) {
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color(topColor) },
      uHorizon: { value: new THREE.Color(horizonColor) },
    }),
    [topColor, horizonColor]
  );

  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[210, 28, 18]} />
      <shaderMaterial
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vLocalPos;
          void main() {
            vLocalPos = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform vec3 uTop;
          uniform vec3 uHorizon;
          varying vec3 vLocalPos;
          void main() {
            float h = clamp(vLocalPos.y * 1.35 + 0.08, 0.0, 1.0);
            vec3 col = mix(uHorizon, uTop, pow(h, 0.65));
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}

/**
 * Architectural stylized conifer/cypress tree cluster using layered geometry.
 */
export function InstancedTrees({
  positions,
  foliageColor = '#1f4d3f',
  trunkColor = '#4a3a2e',
}: {
  positions: [number, number, number, number?][];
  foliageColor?: string;
  trunkColor?: string;
}) {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const cone1Ref = useRef<THREE.InstancedMesh>(null);
  const cone2Ref = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    positions.forEach(([x, y, z, scale = 1], i) => {
      if (trunkRef.current) {
        dummy.position.set(x, y + 1.0 * scale, z);
        dummy.scale.set(scale, scale, scale);
        dummy.rotation.set(0, i * 1.1, 0);
        dummy.updateMatrix();
        trunkRef.current.setMatrixAt(i, dummy.matrix);
      }
      if (cone1Ref.current) {
        dummy.position.set(x, y + 2.8 * scale, z);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        cone1Ref.current.setMatrixAt(i, dummy.matrix);
      }
      if (cone2Ref.current) {
        dummy.position.set(x, y + 4.3 * scale, z);
        dummy.scale.set(scale * 0.72, scale * 0.88, scale * 0.72);
        dummy.updateMatrix();
        cone2Ref.current.setMatrixAt(i, dummy.matrix);
      }
    });
    if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true;
    if (cone1Ref.current) cone1Ref.current.instanceMatrix.needsUpdate = true;
    if (cone2Ref.current) cone2Ref.current.instanceMatrix.needsUpdate = true;
  }, [positions]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[undefined, undefined, positions.length]} castShadow>
        <cylinderGeometry args={[0.16, 0.24, 2.0, 7]} />
        <meshStandardMaterial color={trunkColor} roughness={0.92} />
      </instancedMesh>
      <instancedMesh ref={cone1Ref} args={[undefined, undefined, positions.length]} castShadow>
        <coneGeometry args={[1.45, 3.2, 8]} />
        <meshStandardMaterial color={foliageColor} roughness={0.82} />
      </instancedMesh>
      <instancedMesh ref={cone2Ref} args={[undefined, undefined, positions.length]} castShadow>
        <coneGeometry args={[1.25, 2.7, 8]} />
        <meshStandardMaterial color={foliageColor} roughness={0.78} />
      </instancedMesh>
    </group>
  );
}

/**
 * Floating atmospheric dust motes / ambient particles.
 */
export function AmbientParticles({
  count = 160,
  spread = 56,
  height = 18,
  color = '#38bdf8',
}: {
  count?: number;
  spread?: number;
  height?: number;
  color?: string;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spread * 2;
      arr[i * 3 + 1] = 0.8 + Math.random() * height;
      arr[i * 3 + 2] = (Math.random() - 0.5) * spread * 2;
    }
    return arr;
  }, [count, spread, height]);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.015;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.22}
        transparent
        opacity={0.55}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Interactive freestanding glowing terminal kiosk.
 */
export function InteractiveTerminal({
  id,
  label,
  subtitle,
  position,
  rotationY = 0,
  accentColor = '#38bdf8',
  onInteract,
  actionType = 'terminal',
}: {
  id: string;
  label: string;
  subtitle: string;
  position: [number, number, number];
  rotationY?: number;
  accentColor?: string;
  onInteract: () => void;
  actionType?: 'terminal' | 'exhibit' | 'map' | 'demo';
}) {
  const groupRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Mesh>(null);
  const screenTex = useMemo(
    () => createSignTexture(label, subtitle, accentColor),
    [label, subtitle, accentColor]
  );

  useInteractable({
    id,
    label,
    subtitle,
    position: [position[0], position[1] + 1.2, position[2]],
    anchorRef: groupRef,
    anchorOffsetY: 1.2,
    radius: 4.3,
    accentColor,
    actionType,
    onInteract,
  });

  useFrame(({ clock }) => {
    if (beaconRef.current) {
      beaconRef.current.rotation.y = clock.getElapsedTime() * 1.4;
      beaconRef.current.position.y = 2.65 + Math.sin(clock.getElapsedTime() * 2.5) * 0.1;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onInteract();
      }}
    >
      {/* Pedestal base */}
      <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.95, 1.15, 0.3, 8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.65} />
      </mesh>
      {/* Column */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <boxGeometry args={[0.55, 1.35, 0.4]} />
        <meshStandardMaterial color="#152033" roughness={0.4} metalness={0.7} />
      </mesh>
      {/* Angled Holographic Screen */}
      <group position={[0, 1.72, 0.1]} rotation={[-0.25, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.9, 0.85, 0.08]} />
          <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0.048]}>
          <planeGeometry args={[1.76, 0.72]} />
          <meshBasicMaterial map={screenTex} />
        </mesh>
      </group>
      {/* Floating indicator diamond */}
      <mesh ref={beaconRef} position={[0, 2.65, 0]}>
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>
      {/* Floor halo ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[1.22, 1.38, 32]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/**
 * Collectible floating Digital Data Fragment for a district.
 */
function FragmentItem({
  id,
  position,
  title,
  lore,
  accentColor,
}: {
  id: string;
  position: [number, number, number];
  title: string;
  lore: string;
  accentColor: string;
}) {
  const ref = useRef<THREE.Group>(null);
  const collected = useGameStore((s) => s.collectedFragments.includes(id));
  const collectFragment = useGameStore((s) => s.collectFragment);

  useInteractable(
    {
      id: `collect-${id}`,
      label: `Collect ${title}`,
      subtitle: 'Digital Data Fragment',
      position,
      anchorRef: ref,
      anchorOffsetY: 0,
      radius: 3.3,
      accentColor,
      actionType: 'collectible',
      onInteract: () => collectFragment(id, title, lore, accentColor),
    },
    !collected
  );

  useFrame(({ clock }) => {
    if (ref.current && !collected) {
      const t = clock.getElapsedTime();
      ref.current.position.y = position[1] + Math.sin(t * 2.4 + position[0]) * 0.22;
      ref.current.rotation.y = t * 1.6;
    }
  });

  if (collected) return null;

  return (
    <group
      ref={ref}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        collectFragment(id, title, lore, accentColor);
      }}
    >
      <mesh>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.9}
          roughness={0.15}
          metalness={0.5}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.58, 0.03, 8, 24]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.75} />
      </mesh>
      <pointLight color={accentColor} intensity={2.2} distance={6} decay={2} />
    </group>
  );
}

export function DistrictCollectibles({ district }: { district: DistrictId }) {
  const items = COLLECTIBLES.filter((c) => c.district === district);
  return (
    <group>
      {items.map((item) => (
        <FragmentItem
          key={item.id}
          id={item.id}
          position={item.position}
          title={item.title}
          lore={item.lore}
          accentColor={item.accentColor}
        />
      ))}
    </group>
  );
}

/**
 * Bollard light fixture for walkways.
 */
export function LampBollard({
  position,
  color = '#38bdf8',
}: {
  position: [number, number, number];
  color?: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.14, 0.9, 8]} />
        <meshStandardMaterial color="#1f2937" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.16, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} toneMapped={false} />
      </mesh>
    </group>
  );
}
