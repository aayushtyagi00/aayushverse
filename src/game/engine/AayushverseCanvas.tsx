'use client';

import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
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

/**
 * Procedural HDR-like IBL cubemap so Titanium Silver (#DDE5E8), Warm Gold (#F0B96A),
 * Steel Blue (#263C50), and Architectural Glass gleam identically to Blender!
 * Zero external HDR network requests.
 */
function ProceduralWorldIBL({ intensity }: { intensity: number }) {
  const isBright = intensity >= 0.85;
  return (
    <Environment resolution={256} frames={1} environmentIntensity={intensity}>
      {/* Upper sky dome bounce */}
      <Lightformer
        form="ring"
        intensity={isBright ? 2.1 : 1.45}
        color={isBright ? '#a9d0f2' : '#73a3cf'}
        position={[0, 14, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={28}
      />
      {/* Golden key sun disc */}
      <Lightformer
        form="circle"
        intensity={isBright ? 4.2 : 3.1}
        color="#ffe8c2"
        position={[18, 9, 12]}
        scale={9}
      />
      {/* Soft warm horizon strip */}
      <Lightformer
        form="rect"
        intensity={isBright ? 1.5 : 1.15}
        color={isBright ? '#f2dfbe' : '#967c6a'}
        position={[-16, 4, -14]}
        rotation={[0, Math.PI / 4, 0]}
        scale={[26, 6, 1]}
      />
      {/* Cool Steel-Blue ground bounce */}
      <Lightformer
        form="rect"
        intensity={0.75}
        color="#263C50"
        position={[0, -6, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[36, 36, 1]}
      />
    </Environment>
  );
}

function StudioCameraRig() {
  useFrame(({ camera }) => {
    // Framed slightly wider/lower so full rigged avatar from head to boots clears bottom cards
    camera.position.lerp(new THREE.Vector3(0, 1.85, 6.25), 0.12);
    camera.lookAt(0, 0.72, 0);
  });
  return null;
}

function CharacterSelectStudio() {
  const character = useGameStore((s) => s.character);
  const meta = CHARACTER_MAP[character];
  const turntableRef = useRef<THREE.Group>(null);
  const dragYawRef = useRef(0);
  const draggingRef = useRef(false);

  useEffect(() => {
    const onDown = () => { draggingRef.current = true; };
    const onUp = () => { draggingRef.current = false; };
    const onMove = (e: MouseEvent) => {
      if (draggingRef.current) dragYawRef.current += e.movementX * 0.012;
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
      if (!draggingRef.current) dragYawRef.current += Math.min(delta, 0.05) * 0.4;
      turntableRef.current.rotation.y = dragYawRef.current;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <ProceduralWorldIBL intensity={0.92} />
      <SkyDome topColor="#08151d" horizonColor="#173842" />
      <ambientLight intensity={0.72} />
      <directionalLight position={[4.5, 7, 6]} intensity={2.6} color="#f5fbff" castShadow />
      <pointLight position={[-3.8, 3, 2.5]} intensity={12} color="#34d3d3" distance={14} />
      <pointLight position={[3.8, 2.2, -2.5]} intensity={8} color={meta.accentColor} distance={14} />

      <mesh position={[0, -0.18, 0]} receiveShadow>
        <cylinderGeometry args={[2.1, 2.45, 0.36, 48]} />
        <meshStandardMaterial color="#101B2A" roughness={0.32} metalness={0.78} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <torusGeometry args={[2.02, 0.04, 12, 64]} />
        <meshStandardMaterial
          color={meta.accentColor}
          emissive={meta.accentColor}
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>

      <group ref={turntableRef} position={[0, 0.02, 0]} scale={1.15}>
        <CharacterAvatar character={character} animState="Idle" previewMode />
      </group>
    </group>
  );
}

function HubRealHdriIBL() {
  return (
    <Environment
      files="/assets/external/hdri/drakensberg_solitary_mountain_puresky_1k.hdr"
      environmentIntensity={0.86}
      background={false}
    />
  );
}

function ActiveDistrictWorld() {
  const district = useGameStore((s) => s.district);
  const graphics = useSettingsStore((s) => s.graphics);
  const meta = DISTRICTS[district];
  const lowQuality = graphics === 'low';
  const isHubDaylight = district === 'central-hub';
  const shadowSize = graphics === 'high' ? 2048 : graphics === 'medium' ? 1024 : 512;

  const iblIntensity =
    district === 'central-hub'
      ? 0.94
      : district === 'ai-research'
      ? 0.72
      : 0.84;

  return (
    <>
      <color attach="background" args={[meta.skyTop]} />
      <fog attach="fog" args={[meta.fogColor, meta.fogNear, meta.fogFar]} />
      <SkyDome topColor={meta.skyTop} horizonColor={meta.skyHorizon} />
      {isHubDaylight ? (
        <Suspense fallback={<ProceduralWorldIBL intensity={iblIntensity} />}>
          <HubRealHdriIBL />
        </Suspense>
      ) : (
        <ProceduralWorldIBL intensity={iblIntensity} />
      )}

      <hemisphereLight
        args={[
          isHubDaylight ? '#cfe6fa' : meta.sunColor,
          isHubDaylight ? '#263C50' : meta.fogColor,
          isHubDaylight ? 0.95 : meta.ambientIntensity * 0.85,
        ]}
      />
      <ambientLight intensity={isHubDaylight ? 0.25 : meta.ambientIntensity * 0.4} />
      <directionalLight
        position={meta.sunPosition}
        color={meta.sunColor}
        intensity={meta.sunIntensity}
        castShadow={!lowQuality}
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-near={1}
        shadow-camera-far={240}
        shadow-camera-left={-78}
        shadow-camera-right={78}
        shadow-camera-top={78}
        shadow-camera-bottom={-78}
        shadow-bias={-0.0004}
        shadow-normalBias={0.045}
      />

      {/* Crisp arcade-tuned gravity (-24 m/s²) paired with JUMP_SPEED 9.4 for natural feel */}
      <Physics gravity={[0, -24, 0]} timeStep="vary">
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

/**
 * Lightweight FPS / Draw-Call / Triangle reporter inside window.__AAYUSHVERSE_PERF
 * for honest performance auditing without spamming React renders.
 */
function PerfProbe() {
  const { gl } = useThree();
  const frames = useRef(0);
  const acc = useRef(0);
  useFrame((_, delta) => {
    frames.current++;
    acc.current += delta;
    if (acc.current >= 0.5) {
      const fps = Math.round(frames.current / acc.current);
      (window as unknown as Record<string, unknown>).__AAYUSHVERSE_PERF = {
        fps,
        calls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
        geometries: gl.info.memory.geometries,
        textures: gl.info.memory.textures,
      };
      frames.current = 0;
      acc.current = 0;
    }
  });
  return null;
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
          shadows={graphics !== 'low' ? 'percentage' : false}
          dpr={dpr}
          camera={{ fov: 54, near: 0.2, far: 980, position: [0, 8, 56] }}
          gl={{
            antialias: graphics !== 'low',
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.04,
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setWebglError('WebGL context lost. Open https://new.aayushtyagi.live/ or reload.');
            });
          }}
        >
          <PerfProbe />
          <InteractionRegistryProvider>
            <Suspense fallback={null}>
              {phase === 'character-select' ? (
                <>
                  <CharacterSelectStudio />
                  <StudioCameraRig />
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
