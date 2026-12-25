'use client';

import React, { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CuboidCollider, CylinderCollider } from '@react-three/rapier';
import * as THREE from 'three';
import type { DistrictId } from '@/types/game';
import { PORTAL_DISTRICTS } from '@/data/districts';
import { useGameStore } from '@/stores/gameStore';
import { GlbModel, preloadGlb } from '@/game/world/AssetLoader';
import {
  AmbientParticles,
  DistrictCollectibles,
  InteractiveTerminal,
} from '@/game/world/EnvironmentPrimitives';
import { useInteractable } from '@/game/interaction/InteractionRegistry';
import { createSignTexture } from '@/game/world/textures';

const HUB_V3_URL = '/assets/environments/central-hub/hub_v3_world.glb';
preloadGlb(HUB_V3_URL);

/**
 * Custom animated GLSL swirling plasma iris overlaid directly inside
 * the Stargate turbine portals so energy looks genuinely alive in Three.js.
 */
function AnimatedPlasmaIris({
  radius,
  colorHex,
  position,
  rotationY = 0,
}: {
  radius: number;
  colorHex: string;
  position: [number, number, number];
  rotationY?: number;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) },
    }),
    [colorHex]
  );

  useFrame((_, delta) => {
    if (matRef.current) matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
  });

  return (
    <mesh position={position} rotation={[0, rotationY, 0]}>
      <circleGeometry args={[radius, 48]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv * 2.0 - 1.0;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uColor;
          varying vec2 vUv;
          void main() {
            float r = length(vUv);
            float ang = atan(vUv.y, vUv.x);
            float rings = sin(r * 22.0 - uTime * 3.8) * 0.5 + 0.5;
            float swirl = sin(ang * 6.0 + r * 8.0 - uTime * 2.4) * 0.5 + 0.5;
            float edge = smoothstep(0.98, 0.72, r);
            float coreHole = smoothstep(0.18, 0.42, r);
            float intensity = (rings * 0.55 + swirl * 0.45) * edge * (0.35 + 0.65 * coreHole);
            vec3 col = mix(uColor, vec3(0.92, 0.99, 1.0), smoothstep(0.65, 0.98, intensity));
            gl_FragColor = vec4(col, intensity * 0.68);
          }
        `}
      />
    </mesh>
  );
}

/**
 * Interactive Stargate hotspot, floating destination sign, and matching Rapier
 * pillar colliders (keeps center aperture wide open!).
 */
function StargateInteractionAnchor({
  id,
  targetDistrict,
  title,
  subtitle,
  position,
  rotationY = 0,
  accentColor,
  signHeight = 12.6,
  irisRadius = 0,
  irisY = 8.45,
}: {
  id: string;
  targetDistrict: DistrictId;
  title: string;
  subtitle: string;
  position: [number, number, number];
  rotationY?: number;
  accentColor: string;
  signHeight?: number;
  irisRadius?: number;
  irisY?: number;
}) {
  const travelToDistrict = useGameStore((s) => s.travelToDistrict);
  const signTex = useMemo(
    () => createSignTexture(title, subtitle, accentColor, '#101B2A'),
    [title, subtitle, accentColor]
  );

  useInteractable({
    id: `portal-${id}`,
    label: `Enter ${title}`,
    subtitle,
    position: [position[0], 2.0, position[2]],
    radius: 8.8,
    accentColor,
    actionType: 'portal',
    onInteract: () => travelToDistrict(targetDistrict),
  });

  return (
    <group
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        travelToDistrict(targetDistrict);
      }}
    >
      {/* Solid side cradle blockers (center opening remains passable!) */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[1.1, 4.0, 1.4]} position={[-4.9, 4.0, 0]} />
        <CuboidCollider args={[1.1, 4.0, 1.4]} position={[4.9, 4.0, 0]} />
      </RigidBody>

      {irisRadius > 0 && (
        <AnimatedPlasmaIris
          radius={irisRadius}
          colorHex={accentColor}
          position={[0, irisY, 0.08]}
        />
      )}

      {/* Sleek Midnight Navy + Accent sign above Stargate / Citadel */}
      <mesh position={[0, signHeight, 0]}>
        <boxGeometry args={[5.4, 1.78, 0.14]} />
        <meshStandardMaterial color="#101B2A" roughness={0.32} metalness={0.78} />
      </mesh>
      <mesh position={[0, signHeight, 0.09]}>
        <planeGeometry args={[5.2, 1.64]} />
        <meshBasicMaterial map={signTex} />
      </mesh>
      <mesh position={[0, signHeight, -0.09]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[5.2, 1.64]} />
        <meshBasicMaterial map={signTex} />
      </mesh>

      <pointLight
        position={[0, 4.8, 3.0]}
        color={accentColor}
        intensity={8}
        distance={22}
        decay={2}
      />
    </group>
  );
}

export function CentralHubScene({ lowQuality }: { lowQuality: boolean }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const recordHubMapInspect = useGameStore((s) => s.recordHubMapInspect);

  return (
    <group>
      {/* Complete Rapier Physics Geometry matching hub_v3_world.glb */}
      <RigidBody type="fixed" colliders={false}>
        {/* Main walkable valley esplanade & flanking manicured gardens */}
        <CuboidCollider args={[58, 1.0, 82]} position={[0, -0.92, 0]} />
        {/* Citadel monumental podium & twin towers */}
        <CuboidCollider args={[38, 5.2, 15]} position={[0, 4.4, -68]} />
        {/* Citadel approach stairs slope proxy */}
        <CuboidCollider args={[11, 0.4, 6.2]} position={[0, 1.4, -55]} rotation={[0.38, 0, 0]} />
        {/* Terraced Solarpunk River Pavilion East wing */}
        <CuboidCollider args={[8.5, 6.5, 14.5]} position={[20, 5.5, -22]} />
        {/* Hero Bronze Stargate circular dais */}
        <CylinderCollider args={[0.9, 8.2]} position={[-23.5, 0.85, -4.0]} />
        {/* Secondary Stargate daises */}
        <CylinderCollider args={[0.35, 6.2]} position={[21.5, 0.32, 24.0]} />
        <CylinderCollider args={[0.35, 5.8]} position={[-23.0, 0.32, 30.0]} />
        <CylinderCollider args={[0.35, 5.4]} position={[19.0, 0.32, 44.0]} />
        {/* Invisible safety perimeter walls keeping avatar inside scenic valley */}
        <CuboidCollider args={[1.0, 10, 82]} position={[-56, 5, 0]} />
        <CuboidCollider args={[1.0, 10, 82]} position={[56, 5, 0]} />
        <CuboidCollider args={[58, 10, 1.0]} position={[0, 5, 76]} />
      </RigidBody>

      {/* Theme-Locked Blender 5.3.1 Central Hub World (25 packed PBR maps + alpha-cutout trees) */}
      <Suspense fallback={null}>
        <GlbModel url={HUB_V3_URL} lowQuality={lowQuality} />
      </Suspense>

      {/* Interactive World Map Kiosk along the Grand Esplanade */}
      <InteractiveTerminal
        id="hub-holo-map"
        label="World Map"
        subtitle="6 Districts · Fast Travel"
        position={[-7.2, 0.15, 12.5]}
        rotationY={Math.PI / 2}
        accentColor="#48D6CE"
        actionType="map"
        onInteract={() => {
          recordHubMapInspect();
          setActivePanel({ type: 'world-map' });
        }}
      />

      {/* Profile / Identity Kiosk welcoming visitor near spawn */}
      <InteractiveTerminal
        id="hub-identity-terminal"
        label="Aayush's Profile"
        subtitle="WORLD 01 · NEXUS CITADEL"
        position={[7.2, 0.15, 36.0]}
        rotationY={-Math.PI / 2}
        accentColor="#F0B96A"
        onInteract={() => setActivePanel({ type: 'education' })}
      />

      {/* Five Distinct District Stargate Interactive Anchors + Animated GLSL Plasma */}
      {PORTAL_DISTRICTS.map((d) => {
        const pos = d.portalPositionInHub ?? [0, 0, -61];
        const yaw = d.portalAngleInHub ?? 0;
        const isHQ = d.id === 'project-headquarters';
        const isDev = d.id === 'developer-city';
        const signHeight = isHQ ? 24.5 : isDev ? 17.5 : 11.4;
        const irisRadius = isHQ ? 3.4 : isDev ? 5.15 : d.id === 'ai-research' ? 3.55 : d.id === 'achievement-museum' ? 3.35 : 3.05;
        const irisY = isHQ ? 12.6 : isDev ? 8.45 : d.id === 'ai-research' ? 5.42 : d.id === 'achievement-museum' ? 5.18 : 4.82;
        return (
          <StargateInteractionAnchor
            key={d.id}
            id={d.id}
            targetDistrict={d.id}
            title={d.shortName}
            subtitle={d.code}
            position={pos}
            rotationY={yaw}
            accentColor={
              isDev
                ? '#48D6CE'
                : d.id === 'achievement-museum' || d.id === 'communication-tower'
                ? '#F0B96A'
                : d.accentColor
            }
            signHeight={signHeight}
            irisRadius={irisRadius}
            irisY={irisY}
          />
        );
      })}

      {/* Restrained warm sunlit dust motes across the valley */}
      <AmbientParticles count={lowQuality ? 55 : 150} spread={68} height={24} color="#F0B96A" />

      {/* Collectible Digital Data Fragments */}
      <DistrictCollectibles district="central-hub" />
    </group>
  );
}
