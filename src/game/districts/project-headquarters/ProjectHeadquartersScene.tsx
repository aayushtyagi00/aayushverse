'use client';

import React, { Suspense, useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { LEGACY_V1_PROJECTS, VERIFIED_PROJECTS } from '@/data/projects';
import type { ProjectEntry } from '@/types/game';
import { useGameStore } from '@/stores/gameStore';
import { GlbModel, preloadGlb } from '@/game/world/AssetLoader';
import { PortalGate } from '@/game/world/PortalGate';
import { WaterPlane } from '@/game/world/WaterPlane';
import {
  AmbientParticles,
  DistrictCollectibles,
  InstancedTrees,
  InteractiveTerminal,
  LampBollard,
} from '@/game/world/EnvironmentPrimitives';
import {
  createProjectScreenTexture,
  createSignTexture,
} from '@/game/world/textures';

const PROJECT_HQ_GLB = '/assets/environments/project-headquarters/project_hq_campus.glb';
preloadGlb(PROJECT_HQ_GLB);

function ProjectRealScreen({
  src,
  position,
  rotationY,
}: {
  src: string;
  position: [number, number, number];
  rotationY: number;
}) {
  const tex = useTexture(src);
  return (
    <mesh position={position} rotation={[0, rotationY, 0]}>
      <planeGeometry args={[5.4, 3.1]} />
      <meshBasicMaterial map={tex} />
    </mesh>
  );
}

/**
 * Dynamically generated Pavilion for every verified project in src/data/projects.ts.
 * Adding a new project entry in projects.ts automatically spawns a building here.
 */
function ProjectPavilion({
  project,
  position,
  facingAngle,
}: {
  project: ProjectEntry;
  position: [number, number, number];
  facingAngle: number;
}) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const recordProjectInspect = useGameStore((s) => s.recordProjectInspect);

  const screenTex = useMemo(
    () =>
      createProjectScreenTexture(
        project.title,
        `${project.indexLabel} · ${project.category}`,
        project.techStack,
        project.accentColor
      ),
    [project.title, project.indexLabel, project.category, project.techStack, project.accentColor]
  );

  const openProject = () => {
    recordProjectInspect(project.id);
    setActivePanel({ type: 'project', projectId: project.id });
  };

  const hasPhoto = project.images.length > 0;

  return (
    <group position={position} rotation={[0, facingAngle, 0]}>
      {/* Solid Pavilion collider */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[4.8, 3.8, 3.2]} position={[0, 3.8, -1.2]} />
      </RigidBody>

      {/* Raised gallery slab */}
      <mesh position={[0, 0.18, 0]} receiveShadow castShadow>
        <boxGeometry args={[10.4, 0.36, 8.8]} />
        <meshStandardMaterial color="#101B2A" roughness={0.44} metalness={0.45} />
      </mesh>
      <mesh position={[0, 0.38, 4.15]}>
        <boxGeometry args={[10.0, 0.06, 0.25]} />
        <meshStandardMaterial
          color={project.accentColor}
          emissive={project.accentColor}
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>

      {/* Architectural canopy roof & rear monolith */}
      <mesh position={[0, 3.6, -1.6]} castShadow receiveShadow>
        <boxGeometry args={[9.4, 6.6, 4.6]} />
        <meshStandardMaterial color="#263C50" roughness={0.38} metalness={0.58} />
      </mesh>
      <mesh position={[0, 7.05, 0.2]} castShadow>
        <boxGeometry args={[10.8, 0.5, 8.2]} />
        <meshStandardMaterial color="#DDE5E8" roughness={0.28} metalness={0.62} />
      </mesh>
      <mesh position={[0, 7.34, 4.15]}>
        <boxGeometry args={[10.6, 0.1, 0.22]} />
        <meshStandardMaterial
          color={project.accentColor}
          emissive={project.accentColor}
          emissiveIntensity={1.35}
          toneMapped={false}
        />
      </mesh>

      {/* Front Display Screen (real screenshot when available, crisp procedural UI card otherwise) */}
      <mesh position={[0, 3.8, 0.78]}>
        <boxGeometry args={[6.1, 3.6, 0.14]} />
        <meshStandardMaterial color="#0b1018" roughness={0.3} metalness={0.8} />
      </mesh>

      {hasPhoto ? (
        <Suspense
          fallback={
            <mesh position={[0, 3.8, 0.88]}>
              <planeGeometry args={[5.4, 3.1]} />
              <meshBasicMaterial map={screenTex} />
            </mesh>
          }
        >
          <ProjectRealScreen
            src={project.images[0].src}
            position={[0, 3.8, 0.88]}
            rotationY={0}
          />
        </Suspense>
      ) : (
        <mesh position={[0, 3.8, 0.88]}>
          <planeGeometry args={[5.6, 3.15]} />
          <meshBasicMaterial map={screenTex} />
        </mesh>
      )}

      {/* Structural slim front columns */}
      {[-4.7, 4.7].map((cx) => (
        <mesh key={cx} position={[cx, 3.5, 3.6]} castShadow>
          <boxGeometry args={[0.38, 6.7, 0.38]} />
          <meshStandardMaterial color="#DDE5E8" roughness={0.32} metalness={0.78} />
        </mesh>
      ))}

      {/* Subtle architectural spotlight */}
      <pointLight
        position={[0, 5.8, 2.8]}
        color={project.accentColor}
        intensity={5.5}
        distance={14}
        decay={2}
      />

      {/* Interactive Inspection Terminal */}
      <InteractiveTerminal
        id={`project-term-${project.id}`}
        label={project.title}
        subtitle={`${project.status} · ${project.category}`}
        position={[0, 0, 3.3]}
        rotationY={0}
        accentColor={project.accentColor}
        onInteract={openProject}
        actionType="exhibit"
      />
    </group>
  );
}

export function ProjectHeadquartersScene({ lowQuality }: { lowQuality: boolean }) {
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const recordProjectInspect = useGameStore((s) => s.recordProjectInspect);
  const archiveSignTex = useMemo(
    () => createSignTexture('LEGACY V1 ARCHIVE', 'RECOVERED CONCEPTS · VERIFY LINKS', '#F0B96A', '#101B2A'),
    []
  );

  // Compute flanking exhibition slots clear of the grand central Titanium arched canopies (±11.8)
  const pavilionSlots = useMemo(() => {
    return VERIFIED_PROJECTS.map((project, idx) => {
      const col = idx % 2 === 0 ? -16.5 : 16.5;
      const row = Math.floor(idx / 2);
      const z = -9 + row * 15.5;
      const facing = idx % 2 === 0 ? Math.PI / 2 : -Math.PI / 2;
      return { project, position: [col, 0, z] as [number, number, number], facing };
    });
  }, []);

  const trees = useMemo<[number, number, number, number?][]>(
    () => [
      [-27, 0, -24, 1.15],
      [27, 0, -24, 1.15],
      [-27, 0, 22, 1.05],
      [27, 0, 22, 1.05],
    ],
    []
  );

  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        {/* Main walkable campus deck matching project_hq_campus.glb */}
        <CuboidCollider args={[32, 1.0, 33]} position={[0, -1.0, 0]} />
        {/* North Legacy V1 Archive Hall collider */}
        <CuboidCollider args={[11.2, 3.5, 3.3]} position={[0, 3.5, -26.2]} />
        {/* Safety perimeter walls */}
        <CuboidCollider args={[0.8, 8, 33]} position={[-31.5, 4, 0]} />
        <CuboidCollider args={[0.8, 8, 33]} position={[31.5, 4, 0]} />
        <CuboidCollider args={[32, 8, 0.8]} position={[0, 4, -32.2]} />
      </RigidBody>

      {/* Blender 1K-PBR Project HQ Campus (7 draw calls, Titanium boulevard, arched canopies, North Archive Hall) */}
      <Suspense fallback={null}>
        <GlbModel url={PROJECT_HQ_GLB} lowQuality={lowQuality} />
      </Suspense>

      {/* Data-Driven Verified V2 Project Pavilions */}
      {pavilionSlots.map(({ project, position, facing }) => (
        <ProjectPavilion
          key={project.id}
          project={project}
          position={position}
          facingAngle={facing}
        />
      ))}

      {/* Legacy V1 Archive Sign & Terminals anchored to Blender North Archive Hall */}
      <group position={[0, 0, -22.65]}>
        <mesh position={[0, 4.9, 0]}>
          <planeGeometry args={[9.4, 2.3]} />
          <meshBasicMaterial map={archiveSignTex} />
        </mesh>

        {LEGACY_V1_PROJECTS.map((proj, i) => {
          const x = -7.2 + i * 4.8;
          return (
            <InteractiveTerminal
              key={proj.id}
              id={`legacy-term-${proj.id}`}
              label={proj.title}
              subtitle="V1 Archive · Verify Link"
              position={[x, 0, 1.8]}
              rotationY={0}
              accentColor={proj.accentColor}
              actionType="exhibit"
              onInteract={() => {
                recordProjectInspect(proj.id);
                setActivePanel({ type: 'project', projectId: proj.id });
              }}
            />
          );
        })}
      </group>

      {/* Walkway lamps flanking Titanium boulevard */}
      {[-12, -2, 8, 18].map((z) => (
        <React.Fragment key={z}>
          <LampBollard position={[-4.5, 0, z]} color="#F0B96A" />
          <LampBollard position={[4.5, 0, z]} color="#48D6CE" />
        </React.Fragment>
      ))}

      {/* Return Portal */}
      <PortalGate
        id="hq-return-hub"
        targetDistrict="central-hub"
        title="Central Hub"
        subtitle="Return · WORLD 01"
        position={[0, 0, 28.5]}
        rotationY={Math.PI}
        accentColor="#48D6CE"
      />

      <InstancedTrees positions={trees} foliageColor="#264b3b" />
      <AmbientParticles count={lowQuality ? 55 : 150} spread={38} height={18} color="#F0B96A" />
      <DistrictCollectibles district="project-headquarters" />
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
