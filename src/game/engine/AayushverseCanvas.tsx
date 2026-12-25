'use client';

import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import * as THREE from 'three';
import { useGameStore } from '@/stores/gameStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { DISTRICTS } from '@/data/districts';
import { CHARACTER_MAP } from '@/data/characters';
import { InteractionRegistryProvider } from '@/game/interaction/InteractionRegistry';
import { PlayerController } from '@/game/player/PlayerController';
import { CharacterAvatar } from '@/game/player/CharacterModels';
import { SkyDome } from '@/game/world/EnvironmentPrimitives';
import { CentralHubScene } from '@/game/districts/central-hub/CentralHubScene';
import { DeveloperCityScene } from '@/game/districts/developer-city/DeveloperCityScene';
import { ProjectHeadquartersScene } from '@/game/districts/project-headquarters/ProjectHeadquartersScene';
import { AiResearchScene } from '@/game/districts/ai-research/AiResearchScene';
import { AchievementMuseumScene } from '@/game/districts/achievement-museum/AchievementMuseumScene';
import { CommunicationTowerScene } from '@/game/districts/communication-tower/CommunicationTowerScene';

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; onError: (msg: string) => void },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error) {
    this.props.onError(error.message || 'WebGL rendering failed.');
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function CharacterSelectStudio() {
  const character = useGameStore((s) => s.character);
  const meta = CHARACTER_MAP[character];
  const turntableRef = useRef<THREE.Group>(null);
  const dragYawRef = useRef(0);
  const draggingRef = useRef(false);

  useEffect(() => {
    const onDown = () => {
      draggingRef.current = true;
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    const onMove = (e: MouseEvent) => {
      if (draggingRef.current) {
        dragYawRef.current += e.movementX * 0.012;
      }
    };
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  useFrame((_, delta) => {
    if (turntableRef.current) {
      if (!draggingRef.current) {
        dragYawRef.current += Math.min(delta, 0.05) * 0.42;
      }
      turntableRef.current.rotation.y = dragYawRef.current;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <SkyDome topColor="#060b14" horizonColor="#15243b" />
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 8, 6]} intensity={2.2} color="#f8fafc" castShadow />
      <pointLight position={[-4, 3, 3]} intensity={9} color={meta.accentColor} distance={14} />
      <pointLight position={[4, 2, -3]} intensity={6} color="#38bdf8" distance={14} />

      {/* Studio pedestal */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <cylinderGeometry args={[2.1, 2.45, 0.36, 40]} />
        <meshStandardMaterial color="#111927" roughness={0.38} metalness={0.68} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <torusGeometry args={[2.02, 0.05, 10, 48]} />
        <meshStandardMaterial
          color={meta.accentColor}
          emissive={meta.accentColor}
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>

      {/* Background glowing studio arch */}
      <mesh position={[0, 2.3, -4.5]}>
        <torusGeometry args={[3.4, 0.04, 10, 64]} />
        <meshStandardMaterial
          color={meta.accentColor}
          emissive={meta.accentColor}
          emissiveIntensity={1.0}
          transparent
          opacity={0.55}
        />
      </mesh>

      <group ref={turntableRef} position={[0, 0.02, 0]} scale={1.38}>
        <CharacterAvatar character={character} previewMode />
      </group>
    </group>
  );
}

function ActiveDistrictWorld() {
  const district = useGameStore((s) => s.district);
  const graphics = useSettingsStore((s) => s.graphics);
  const meta = DISTRICTS[district];
  const lowQuality = graphics === 'low';
  const shadowSize = graphics === 'high' ? 2048 : graphics === 'medium' ? 1024 : 512;

  return (
    <>
      <color attach="background" args={[meta.skyTop]} />
      <fog attach="fog" args={[meta.fogColor, meta.fogNear, meta.fogFar]} />
      <SkyDome topColor={meta.skyTop} horizonColor={meta.skyHorizon} />

      <hemisphereLight args={[meta.sunColor, meta.fogColor, meta.ambientIntensity * 0.85]} />
      <ambientLight intensity={meta.ambientIntensity * 0.45} />
      <directionalLight
        position={meta.sunPosition}
        color={meta.sunColor}
        intensity={meta.sunIntensity}
        castShadow={!lowQuality}
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-near={1}
        shadow-camera-far={130}
        shadow-camera-left={-38}
        shadow-camera-right={38}
        shadow-camera-top={38}
        shadow-camera-bottom={-38}
        shadow-bias={-0.0005}
      />

      <Physics gravity={[0, -20, 0]} timeStep="vary">
        {district === 'central-hub' && <CentralHubScene lowQuality={lowQuality} />}
        {district === 'developer-city' && <DeveloperCityScene lowQuality={lowQuality} />}
        {district === 'project-headquarters' && (
          <ProjectHeadquartersScene lowQuality={lowQuality} />
        )}
        {district === 'ai-research' && <AiResearchScene lowQuality={lowQuality} />}
        {district === 'achievement-museum' && (
          <AchievementMuseumScene lowQuality={lowQuality} />
        )}
        {district === 'communication-tower' && (
          <CommunicationTowerScene lowQuality={lowQuality} />
        )}

        <PlayerController />
      </Physics>
    </>
  );
}

export function AayushverseCanvas() {
  const phase = useGameStore((s) => s.phase);
  const setWebglError = useGameStore((s) => s.setWebglError);
  const graphics = useSettingsStore((s) => s.graphics);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) {
        setSupported(false);
        setWebglError('WebGL is not available in this browser or device.');
      }
    } catch {
      setSupported(false);
      setWebglError('Failed to initialize WebGL context.');
    }
  }, [setWebglError]);

  if (!supported) return null;

  const dpr: [number, number] =
    graphics === 'high' ? [1, 2] : graphics === 'medium' ? [1, 1.5] : [0.85, 1];

  return (
    <WebGLErrorBoundary onError={(msg) => setWebglError(msg)}>
      <div className="fixed inset-0 z-0">
        <Canvas
          shadows={graphics !== 'low'}
          dpr={dpr}
          camera={{ fov: 56, near: 0.2, far: 300, position: [0, 14, 32] }}
          gl={{
            antialias: graphics !== 'low',
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setWebglError('WebGL context lost. Switch to Quick Portfolio mode or reload.');
            });
          }}
        >
          <InteractionRegistryProvider>
            <Suspense fallback={null}>
              {phase === 'character-select' ? (
                <>
                  <CharacterSelectStudio />
                  <PlayerController />
                </>
              ) : (
                <ActiveDistrictWorld />
              )}
            </Suspense>
          </InteractionRegistryProvider>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
