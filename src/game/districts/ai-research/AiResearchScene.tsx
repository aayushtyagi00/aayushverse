'use client';

import React, { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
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

const AI_ISLAND_GLB = '/assets/environments/ai-research/ai_island_observatory.glb';
preloadGlb(AI_ISLAND_GLB);

function NeuralSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const { nodes, edges } = useMemo(() => {
    const layerXs = [-4.2, -1.4, 1.4, 4.2];
    const counts = [3, 5, 5, 3];
    const pts: { pos: [number, number, number]; layer: number }[] = [];
    const layerStarts: number[] = [];

    layerXs.forEach((x, li) => {
      layerStarts.push(pts.length);
      const count = counts[li];
      for (let i = 0; i < count; i++) {
        const y = 3.2 + (i - (count - 1) / 2) * 1.15;
        const z = (i % 2 === 0 ? 1 : -1) * (li === 1 || li === 2 ? 0.65 : 0.25);
        pts.push({ pos: [x, y, z], layer: li });
      }
    });

    const lines: [[number, number, number], [number, number, number]][] = [];
    for (let li = 0; li < layerXs.length - 1; li++) {
      for (let a = 0; a < counts[li]; a++) {
        for (let b = 0; b < counts[li + 1]; b++) {
          if ((a + b + li) % 2 === 0) {
            lines.push([pts[layerStarts[li] + a].pos, pts[layerStarts[li + 1] + b].pos]);
          }
        }
      }
    }
    return { nodes: pts, edges: lines };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.22) * 0.22;
    }
    if (pulseRef.current) {
      pulseRef.current.position.x = -4.2 + ((t * 2.8) % 8.4);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.3, -2]}>
      {edges.map((edge, i) => (
        <Line key={i} points={edge} color="#48D6CE" lineWidth={1.2} transparent opacity={0.58} />
      ))}
      {nodes.map((n, i) => (
        <mesh key={i} position={n.pos}>
          <sphereGeometry args={[0.26, 14, 14]} />
          <meshStandardMaterial
            color={n.layer === 0 ? '#48D6CE' : n.layer === 3 ? '#F0B96A' : '#DDE5E8'}
            emissive={n.layer === 0 ? '#48D6CE' : n.layer === 3 ? '#F0B96A' : '#7dd3fc'}
            emissiveIntensity={1.65}
            toneMapped={false}
          />
        </mesh>
      ))}
      {/* Traveling activation wave plane */}
      <mesh ref={pulseRef} position={[-2, 3.2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <ringGeometry args={[1.4, 1.65, 24]} />
        <meshBasicMaterial color="#48D6CE" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <pointLight position={[0, 3.2, 0]} color="#48D6CE" intensity={10} distance={20} decay={2} />
    </group>
  );
}

function AgentRingSculpture({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.55;
  });

  const colors = ['#48D6CE', '#DDE5E8', '#F0B96A', '#38bdf8'];
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.2, 0]}>
        <torusGeometry args={[2.0, 0.05, 10, 48]} />
        <meshStandardMaterial color="#48D6CE" emissive="#48D6CE" emissiveIntensity={1.2} />
      </mesh>
      <group ref={ref} position={[0, 2.2, 0]}>
        {colors.map((col, i) => {
          const a = (i / colors.length) * Math.PI * 2;
          return (
            <mesh key={col} position={[Math.cos(a) * 2.0, Math.sin(a * 2) * 0.3, Math.sin(a) * 2.0]}>
              <octahedronGeometry args={[0.38, 0]} />
              <meshStandardMaterial
                color={col}
                emissive={col}
                emissiveIntensity={1.55}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

export function AiResearchScene({ lowQuality }: { lowQuality: boolean }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const recordAiDemoInspect = useGameStore((s) => s.recordAiDemoInspect);

  const openDemo = (demo: 'neural' | 'knowledge-graph' | 'attention' | 'agents') => {
    recordAiDemoInspect(demo);
    setActivePanel({ type: 'ai-demo', demo });
  };

  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        {/* Main walkable circular island matching ai_island_observatory.glb */}
        <CylinderCollider args={[1.0, 30]} position={[0, -1.0, 0]} />
      </RigidBody>

      {/* Blender 1K-PBR AI Observatory Island (5 draw calls, swept ribs, halo canopy, cliff spires) */}
      <Suspense fallback={null}>
        <GlbModel url={AI_ISLAND_GLB} lowQuality={lowQuality} />
      </Suspense>

      {/* Centerpiece Animated Neural Network Visualization */}
      <NeuralSculpture />

      {/* Four Interactive Client-Side Visualization Terminals */}
      <InteractiveTerminal
        id="ai-demo-neural"
        label="Neural Network Lab"
        subtitle="Forward-Pass Visualizer"
        position={[0, 0, 6.2]}
        rotationY={Math.PI}
        accentColor="#48D6CE"
        actionType="demo"
        onInteract={() => openDemo('neural')}
      />
      <InteractiveTerminal
        id="ai-demo-graph"
        label="AI Knowledge Graph"
        subtitle="Tools & Projects Map"
        position={[-12, 0, 0]}
        rotationY={Math.PI / 2}
        accentColor="#DDE5E8"
        actionType="demo"
        onInteract={() => openDemo('knowledge-graph')}
      />
      <InteractiveTerminal
        id="ai-demo-attention"
        label="LLM Research Center"
        subtitle="Token Attention Demo"
        position={[12, 0, 0]}
        rotationY={-Math.PI / 2}
        accentColor="#F0B96A"
        actionType="demo"
        onInteract={() => openDemo('attention')}
      />
      <InteractiveTerminal
        id="ai-demo-agents"
        label="AI Agent Workspace"
        subtitle="Multi-Agent Debate Sim"
        position={[0, 0, -14.5]}
        rotationY={0}
        accentColor="#48D6CE"
        actionType="demo"
        onInteract={() => openDemo('agents')}
      />

      {/* Sculpted flanking research rings */}
      <AgentRingSculpture position={[-14.5, 0, -7.5]} />
      <AgentRingSculpture position={[14.5, 0, -7.5]} />

      {[0, 1, 2, 3, 4, 5].map((i) => {
        const ang = (i / 6) * Math.PI * 2;
        return (
          <LampBollard
            key={i}
            position={[Math.cos(ang) * 19.5, 0, Math.sin(ang) * 19.5]}
            color={i % 2 === 0 ? '#48D6CE' : '#F0B96A'}
          />
        );
      })}

      {/* Return Portal */}
      <PortalGate
        id="ai-return-hub"
        targetDistrict="central-hub"
        title="Central Hub"
        subtitle="Return · WORLD 01"
        position={[0, 0, 24.5]}
        rotationY={Math.PI}
        accentColor="#48D6CE"
      />

      <AmbientParticles count={lowQuality ? 65 : 190} spread={36} height={18} color="#48D6CE" />
      <DistrictCollectibles district="ai-research" />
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
