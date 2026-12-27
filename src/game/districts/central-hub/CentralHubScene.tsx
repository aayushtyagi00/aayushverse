'use client';

import React, { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CuboidCollider, CylinderCollider } from '@react-three/rapier';
import * as THREE from 'three';
import type { DistrictId } from '@/types/game';
import { PORTAL_DISTRICTS } from '@/data/districts';
import { useGameStore } from '@/stores/gameStore';
import { GlbModel, preloadGlb, type Cc0TextureOverride } from '@/game/world/AssetLoader';
import {
  InstancedExternalProp,
  preloadExternalProp,
  type PropInstance,
} from '@/game/world/InstancedExternalProps';
import {
  AmbientParticles,
  DistrictCollectibles,
  InteractiveTerminal,
} from '@/game/world/EnvironmentPrimitives';
import { useInteractable } from '@/game/interaction/InteractionRegistry';
import { createSignTexture } from '@/game/world/textures';

const HUB_V3_URL = '/assets/environments/central-hub/hub_v3_world.glb';
const AERO_PAVILION_URL = '/assets/buildings/hub_aero_pavilion.glb';
const STARGATE_PORTAL_URL = '/assets/portals/hub_stargate_portal.glb';
const LANDSCAPE_SLICE_URL = '/assets/environments/central-hub/hub_landscape_slice.glb';
const ALPINE_MOUNTAINS_URL = '/assets/environments/central-hub/hub_alpine_mountains.glb';
const SKYLINE_URL = '/assets/environments/central-hub/hub_skyline_civilization.glb';

// Poly Haven CC0 1K photogrammetry/botanical assets (all local, instanced)
const ROCK_MOSS_URL = '/assets/external/models/rock_moss_set_01/rock_moss_set_01_1k.gltf';
const ROCK_FACE_URL = '/assets/external/models/rock_face_01/rock_face_01_1k.gltf';
const FERN_URL = '/assets/external/models/fern_02/fern_02_1k.gltf';
const SHRUB_URL = '/assets/external/models/shrub_03/shrub_03_1k.gltf';
const SORREL_URL = '/assets/external/models/shrub_sorrel_01/shrub_sorrel_01_1k.gltf';
const PLANTER_URL = '/assets/external/models/planter_box_01/planter_box_01_1k.gltf';
const HERO_TREE_URL = '/assets/external/models/hero_broadleaf_tree.glb';
const PINE_TREE_URL = '/assets/external/models/hero_pine_tree.glb';
const FLOWERING_TREE_URL = '/assets/external/models/hero_flowering_tree.glb';

preloadGlb(HUB_V3_URL);
preloadGlb(AERO_PAVILION_URL);
preloadGlb(STARGATE_PORTAL_URL);
preloadGlb(LANDSCAPE_SLICE_URL);
preloadGlb(ALPINE_MOUNTAINS_URL);
preloadGlb(SKYLINE_URL);
preloadExternalProp(ROCK_MOSS_URL);
preloadExternalProp(ROCK_FACE_URL);
preloadExternalProp(FERN_URL);
preloadExternalProp(SHRUB_URL);
preloadExternalProp(SORREL_URL);
preloadExternalProp(PLANTER_URL);
preloadExternalProp(HERO_TREE_URL);
preloadExternalProp(PINE_TREE_URL);
preloadExternalProp(FLOWERING_TREE_URL);

// Hide legacy v3 Pavilion, Hero Stargate, old stylized trees, and old lumpy mountains
const REPLACED_V3_PREFIXES = [
  'SM_Pav_',
  'HERO_STARGATE_PORTAL',
  'SM_Gate_',
  'HUB_BATCH_MAT_Bark_Realistic',
  'HUB_BATCH_MAT_LeafSprig_Cutout',
  'HUB_BATCH_MAT_Alpine_RockMoss',
];

const REPLACED_SLICE_PREFIXES = [
  'LANDSCAPE_SL_Bark',
  'LANDSCAPE_SL_LeafSprig_1K',
];

// Real Poly Haven CC0 1K PBR Texture Upgrades mapped cleanly onto Central Hub materials
const HUB_CC0_OVERRIDES: Record<string, Cc0TextureOverride> = {
  Travertine_Esplanade: {
    folder: 'granite_tile',
    repeat: [6, 10],
    colorTint: '#dde4ea',
    roughness: 0.62,
    metalness: 0.08,
    normalScale: 0.55,
  },
  Concrete_Ivory: {
    folder: 'brushed_concrete_03',
    repeat: [4, 4],
    colorTint: '#d8e0e6',
    roughness: 0.68,
    metalness: 0.1,
    normalScale: 0.45,
  },
  Alpine_RockMoss: {
    folder: 'cliff_side',
    repeat: [10, 6],
    colorTint: '#8d9b93',
    roughness: 0.94,
    metalness: 0.0,
    normalScale: 0.95,
  },
  Rock_Granite: {
    folder: 'mossy_rock',
    repeat: [2, 2],
    colorTint: '#4f5a55',
    roughness: 0.92,
    metalness: 0.0,
    normalScale: 0.85,
  },
  Garden_Grass: {
    folder: 'leafy_grass',
    repeat: [14, 18],
    colorTint: '#629650',
    roughness: 0.92,
    metalness: 0.0,
    normalScale: 0.5,
  },
  Metal_Titanium: {
    folder: 'metal_plate',
    repeat: [3, 3],
    colorTint: '#d8e2e8',
    roughness: 0.34,
    metalness: 0.72,
    normalScale: 0.25,
    useDiffuse: false,
  },
};

const SLICE_CC0_OVERRIDES: Record<string, Cc0TextureOverride> = {
  SL_Stone_Paving: {
    folder: 'granite_tile',
    repeat: [4, 4],
    colorTint: '#dde4ea',
    roughness: 0.58,
    metalness: 0.08,
    normalScale: 0.5,
  },
  SL_Titanium: {
    folder: 'metal_plate',
    repeat: [2, 2],
    colorTint: '#dde5e8',
    roughness: 0.34,
    metalness: 0.68,
    normalScale: 0.22,
    useDiffuse: false,
  },
};

/**
 * Phase 4 InstancedMesh scatter of photoreal Poly Haven CC0 cliffs, boulders,
 * ferns, shrubs, groundcover tufts, and architectural plaza planters.
 */
function CentralHubCc0Scenery({ lowQuality }: { lowQuality: boolean }) {
  const cliffInstances = useMemo<PropInstance[]>(
    () => [
      { pos: [-54, -1.5, -36], rotY: 1.4, scale: [5.5, 6.2, 5.0] },
      { pos: [-55, -1.5, -8], rotY: 1.6, scale: [6.0, 6.8, 5.2] },
      { pos: [-55, -1.5, 22], rotY: 1.35, scale: [5.2, 5.8, 4.8] },
      { pos: [-52, -1.5, 50], rotY: 1.1, scale: [5.0, 5.2, 4.8] },
      { pos: [54, -1.5, -36], rotY: -1.45, scale: [5.5, 6.4, 5.0] },
      { pos: [55, -1.5, -6], rotY: -1.55, scale: [6.2, 7.0, 5.4] },
      { pos: [55, -1.5, 24], rotY: -1.3, scale: [5.4, 5.8, 4.8] },
      { pos: [52, -1.5, 52], rotY: -1.15, scale: [5.0, 5.0, 4.6] },
      { pos: [-38, -1.5, -72], rotY: 0.35, scale: [7.5, 8.2, 6.5] },
      { pos: [38, -1.5, -72], rotY: -0.35, scale: [7.5, 8.2, 6.5] },
    ],
    []
  );

  const bouldersA = useMemo<PropInstance[]>(
    () => [
      { pos: [-14, -0.15, 22], rotY: 0.5, scale: 1.25 },
      { pos: [-18, -0.15, 16], rotY: 1.9, scale: 1.05 },
      { pos: [-31, -0.15, 9], rotY: 2.6, scale: 1.45 },
      { pos: [-35, -0.1, 24], rotY: 0.9, scale: 1.3 },
      { pos: [14, -0.15, 14], rotY: 1.2, scale: 1.15 },
      { pos: [28, -0.15, 2], rotY: 2.1, scale: 1.5 },
      { pos: [33, -0.15, -14], rotY: 0.4, scale: 1.35 },
      { pos: [34, -0.1, 34], rotY: 1.7, scale: 1.4 },
      { pos: [-28, -0.1, -24], rotY: 2.9, scale: 1.65 },
      { pos: [28, -0.1, -40], rotY: 0.8, scale: 1.55 },
      { pos: [-36, -0.1, -44], rotY: 1.5, scale: 1.85 },
      { pos: [38, -0.1, 16], rotY: 2.4, scale: 1.6 },
    ],
    []
  );

  const bouldersB = useMemo<PropInstance[]>(
    () => [
      { pos: [-16, -0.1, 32], rotY: 1.1, scale: 0.95 },
      { pos: [-29, -0.1, 38], rotY: 0.2, scale: 1.15 },
      { pos: [-40, -0.1, 4], rotY: 2.2, scale: 1.35 },
      { pos: [15, -0.1, 28], rotY: 1.8, scale: 1.0 },
      { pos: [26, -0.1, 38], rotY: 0.7, scale: 1.2 },
      { pos: [35, -0.1, -28], rotY: 2.5, scale: 1.45 },
      { pos: [-19, -0.1, -34], rotY: 0.6, scale: 1.25 },
      { pos: [18, -0.1, -44], rotY: 2.8, scale: 1.3 },
      { pos: [-42, -0.1, -18], rotY: 1.4, scale: 1.65 },
      { pos: [42, -0.1, 2], rotY: 0.9, scale: 1.5 },
    ],
    []
  );

  const ferns = useMemo<PropInstance[]>(
    () => [
      { pos: [-12.5, 0.02, 24], rotY: 0.4, scale: 2.5 },
      { pos: [-15.2, 0.02, 21.5], rotY: 1.7, scale: 2.2 },
      { pos: [-17.5, 0.02, 18.2], rotY: 2.9, scale: 2.8 },
      { pos: [-13.4, 0.02, 10.5], rotY: 0.8, scale: 2.4 },
      { pos: [-14.2, 0.02, -16], rotY: 1.3, scale: 2.6 },
      { pos: [-29.5, 0.02, 12], rotY: 2.1, scale: 2.7 },
      { pos: [-32.5, 0.02, 19], rotY: 0.2, scale: 2.5 },
      { pos: [-33.0, 0.02, 25], rotY: 1.9, scale: 2.4 },
      { pos: [12.5, 0.02, 16], rotY: 0.7, scale: 2.4 },
      { pos: [14.8, 0.02, 12.2], rotY: 2.3, scale: 2.7 },
      { pos: [13.2, 0.02, 26], rotY: 1.1, scale: 2.5 },
      { pos: [15.4, 0.02, 30], rotY: 2.8, scale: 2.3 },
      { pos: [27.5, 0.02, 4.5], rotY: 0.5, scale: 2.6 },
      { pos: [31.2, 0.02, -6], rotY: 1.8, scale: 2.9 },
      { pos: [32.0, 0.02, -16], rotY: 2.4, scale: 2.6 },
      { pos: [29.8, 0.02, 18], rotY: 0.9, scale: 2.5 },
      { pos: [-15.8, 0.02, 35], rotY: 1.6, scale: 2.2 },
      { pos: [14.6, 0.02, 39], rotY: 0.3, scale: 2.3 },
      { pos: [-20.5, 0.02, -26], rotY: 2.0, scale: 2.8 },
      { pos: [20.5, 0.02, -40], rotY: 1.2, scale: 2.9 },
      { pos: [-24.5, 0.02, -15], rotY: 2.6, scale: 2.4 },
      { pos: [25.5, 0.02, 32], rotY: 0.6, scale: 2.5 },
    ],
    []
  );

  const shrubs = useMemo<PropInstance[]>(
    () => [
      { pos: [-11.8, 0.0, 32], rotY: 0.4, scale: 4.5 },
      { pos: [-11.8, 0.0, 19], rotY: 1.9, scale: 5.0 },
      { pos: [-11.8, 0.0, 6], rotY: 2.7, scale: 4.6 },
      { pos: [-11.8, 0.0, -24], rotY: 0.9, scale: 5.2 },
      { pos: [11.8, 0.0, 32], rotY: 1.2, scale: 4.5 },
      { pos: [11.8, 0.0, 18], rotY: 2.4, scale: 4.8 },
      { pos: [11.8, 0.0, 6], rotY: 0.6, scale: 5.1 },
      { pos: [11.8, 0.0, -39], rotY: 1.7, scale: 5.3 },
      { pos: [-30.0, 0.0, 2], rotY: 2.2, scale: 5.4 },
      { pos: [-31.5, 0.0, -14], rotY: 0.3, scale: 5.8 },
      { pos: [30.0, 0.0, 12], rotY: 1.5, scale: 5.5 },
      { pos: [32.5, 0.0, -24], rotY: 2.9, scale: 5.6 },
      { pos: [-27.0, 0.0, 42], rotY: 0.8, scale: 4.9 },
      { pos: [27.0, 0.0, 42], rotY: 2.0, scale: 4.9 },
      { pos: [-38.0, 0.0, -28], rotY: 1.1, scale: 6.0 },
      { pos: [38.0, 0.0, -34], rotY: 2.5, scale: 6.0 },
    ],
    []
  );

  const sorrel = useMemo<PropInstance[]>(
    () => [
      { pos: [-12.2, 0.02, 28], rotY: 0.5, scale: 14 },
      { pos: [-13.4, 0.02, 16], rotY: 1.8, scale: 16 },
      { pos: [-16.2, 0.02, 22], rotY: 2.6, scale: 15 },
      { pos: [-12.8, 0.02, -10], rotY: 0.9, scale: 16 },
      { pos: [12.2, 0.02, 28], rotY: 1.3, scale: 14 },
      { pos: [13.5, 0.02, 12], rotY: 2.1, scale: 15 },
      { pos: [15.5, 0.02, 22], rotY: 0.4, scale: 16 },
      { pos: [12.9, 0.02, -4], rotY: 1.7, scale: 14 },
      { pos: [-28.0, 0.02, 16], rotY: 2.4, scale: 17 },
      { pos: [28.0, 0.02, 22], rotY: 0.7, scale: 17 },
      { pos: [-24.0, 0.02, 39], rotY: 1.2, scale: 15 },
      { pos: [24.0, 0.02, 39], rotY: 2.8, scale: 15 },
    ],
    []
  );

  const planters = useMemo<PropInstance[]>(
    () => [
      { pos: [-9.2, 0.08, 40.0], rotY: Math.PI / 2, scale: 2.8 },
      { pos: [9.2, 0.08, 40.0], rotY: Math.PI / 2, scale: 2.8 },
      { pos: [-9.2, 0.08, 26.0], rotY: Math.PI / 2, scale: 2.8 },
      { pos: [9.2, 0.08, 26.0], rotY: Math.PI / 2, scale: 2.8 },
      { pos: [-9.2, 0.08, 12.0], rotY: Math.PI / 2, scale: 2.8 },
      { pos: [9.2, 0.08, 12.0], rotY: Math.PI / 2, scale: 2.8 },
      { pos: [-9.2, 0.08, -2.0], rotY: Math.PI / 2, scale: 2.8 },
      { pos: [9.2, 0.08, -2.0], rotY: Math.PI / 2, scale: 2.8 },
      { pos: [10.0, 0.08, -16.5], rotY: 0, scale: 2.6 },
      { pos: [10.0, 0.08, -27.5], rotY: 0, scale: 2.6 },
    ],
    []
  );

  const planterFoliage = useMemo<PropInstance[]>(
    () =>
      planters.flatMap((p, i) => {
        const alongZ = Math.abs(Math.sin(p.rotY ?? 0)) > 0.5;
        return [
          { pos: [p.pos[0], p.pos[1] + 0.86, p.pos[2]], rotY: i * 1.1, scale: 2.15 },
          {
            pos: [
              p.pos[0] + (alongZ ? 0.06 : 0.48),
              p.pos[1] + 0.84,
              p.pos[2] + (alongZ ? 0.48 : 0.06),
            ],
            rotY: i * 2.3 + 0.8,
            scale: 1.75,
          },
          {
            pos: [
              p.pos[0] + (alongZ ? -0.06 : -0.48),
              p.pos[1] + 0.84,
              p.pos[2] + (alongZ ? -0.48 : -0.06),
            ],
            rotY: i * 1.7 + 1.4,
            scale: 1.85,
          },
        ];
      }),
    [planters]
  );

  const planterShrubs = useMemo<PropInstance[]>(
    () =>
      planters.map((p, i) => ({
        pos: [p.pos[0], p.pos[1] + 0.82, p.pos[2]],
        rotY: i * 1.4,
        scale: 3.1,
      })),
    [planters]
  );

  const heroTrees = useMemo<PropInstance[]>(
    () => [
      // Left Esplanade & Riverbank Grove (clear of spawn & portals)
      { pos: [-17.5, -0.05, 38], rotY: 0.4, scale: 1.1 },
      { pos: [-26.5, -0.05, 22], rotY: 1.9, scale: 1.18 },
      { pos: [-15.8, -0.05, 10], rotY: 2.7, scale: 0.95 },
      { pos: [-34.5, 0.0, 22], rotY: 0.8, scale: 1.25 },
      { pos: [-43.0, 0.0, 12], rotY: 2.1, scale: 1.3 },
      { pos: [-33.0, -0.05, -22], rotY: 1.2, scale: 1.28 },
      { pos: [-21.5, -0.05, -34], rotY: 2.9, scale: 1.18 },
      { pos: [-38.5, -0.05, -40], rotY: 0.3, scale: 1.35 },
      { pos: [-36.5, -0.05, 42], rotY: 1.5, scale: 1.2 },
      // Right Esplanade & Pavilion Grove
      { pos: [17.5, -0.05, 34], rotY: 1.1, scale: 1.08 },
      { pos: [23.0, -0.05, 16], rotY: 2.4, scale: 1.14 },
      { pos: [19.0, -0.05, 4], rotY: 0.6, scale: 1.02 },
      { pos: [31.5, -0.05, 16], rotY: 1.8, scale: 1.24 },
      { pos: [38.0, -0.05, -8], rotY: 2.9, scale: 1.3 },
      { pos: [36.5, -0.05, -32], rotY: 0.9, scale: 1.32 },
      { pos: [26.5, -0.05, -44], rotY: 2.2, scale: 1.22 },
      { pos: [33.0, -0.05, 36], rotY: 0.2, scale: 1.2 },
      { pos: [30.5, -0.05, 48], rotY: 1.6, scale: 1.16 },
    ],
    []
  );

  const pineTrees = useMemo<PropInstance[]>(
    () => [
      // Mid/Far alpine conifer forest belt flanking East & West ridges and behind Citadel flanks
      { pos: [-46, -0.1, -56], rotY: 0.3, scale: 1.35 },
      { pos: [-52, 0.2, -38], rotY: 1.7, scale: 1.45 },
      { pos: [-50, 0.0, -18], rotY: 2.5, scale: 1.25 },
      { pos: [-52, 0.1, 4], rotY: 0.8, scale: 1.4 },
      { pos: [-48, 0.0, 26], rotY: 1.9, scale: 1.28 },
      { pos: [-46, 0.0, 48], rotY: 0.4, scale: 1.38 },
      { pos: [-64, 2.2, -46], rotY: 2.1, scale: 1.65 },
      { pos: [-66, 2.6, -22], rotY: 0.9, scale: 1.7 },
      { pos: [-64, 2.1, 6], rotY: 1.4, scale: 1.55 },
      { pos: [-62, 1.8, 34], rotY: 2.8, scale: 1.6 },
      { pos: [-78, 5.5, -58], rotY: 0.6, scale: 1.9 },
      { pos: [-80, 6.0, -14], rotY: 2.2, scale: 1.85 },
      { pos: [-76, 5.2, 22], rotY: 1.2, scale: 1.8 },
      { pos: [-34, -0.1, -64], rotY: 1.6, scale: 1.3 },
      { pos: [-44, 0.2, -74], rotY: 0.2, scale: 1.55 },
      { pos: [-58, 1.8, -82], rotY: 2.4, scale: 1.75 },
      { pos: [-26, -0.2, 58], rotY: 1.1, scale: 1.25 },
      { pos: [-42, 0.0, 64], rotY: 2.6, scale: 1.45 },

      { pos: [46, -0.1, -56], rotY: 0.9, scale: 1.38 },
      { pos: [52, 0.2, -38], rotY: 2.2, scale: 1.48 },
      { pos: [50, 0.0, -18], rotY: 0.5, scale: 1.28 },
      { pos: [52, 0.1, 4], rotY: 1.6, scale: 1.42 },
      { pos: [48, 0.0, 26], rotY: 2.8, scale: 1.32 },
      { pos: [46, 0.0, 48], rotY: 1.1, scale: 1.4 },
      { pos: [64, 2.2, -46], rotY: 0.4, scale: 1.65 },
      { pos: [66, 2.6, -22], rotY: 1.9, scale: 1.72 },
      { pos: [64, 2.1, 6], rotY: 2.7, scale: 1.58 },
      { pos: [62, 1.8, 34], rotY: 0.7, scale: 1.62 },
      { pos: [78, 5.5, -58], rotY: 2.0, scale: 1.9 },
      { pos: [80, 6.0, -14], rotY: 0.8, scale: 1.85 },
      { pos: [76, 5.2, 22], rotY: 2.3, scale: 1.8 },
      { pos: [34, -0.1, -64], rotY: 0.3, scale: 1.32 },
      { pos: [44, 0.2, -74], rotY: 1.8, scale: 1.55 },
      { pos: [58, 1.8, -82], rotY: 0.9, scale: 1.75 },
      { pos: [26, -0.2, 58], rotY: 2.4, scale: 1.28 },
      { pos: [42, 0.0, 64], rotY: 0.5, scale: 1.48 },
    ],
    []
  );

  const floweringTrees = useMemo<PropInstance[]>(
    () => [
      // Ivory / Warm-Gold blossom accents framing promenade edges, Pavilion & Stargate gardens
      { pos: [-14.2, -0.05, 32], rotY: 0.6, scale: 0.96 },
      { pos: [-14.5, -0.05, -18], rotY: 1.8, scale: 1.05 },
      { pos: [-26.5, -0.05, -16], rotY: 2.5, scale: 0.98 },
      { pos: [-29.0, -0.05, 34], rotY: 0.9, scale: 1.02 },
      { pos: [-16.0, -0.05, -44], rotY: 1.2, scale: 1.1 },
      { pos: [-25.0, -0.05, 48], rotY: 2.7, scale: 0.95 },

      { pos: [14.2, -0.05, 30], rotY: 1.4, scale: 0.98 },
      { pos: [14.5, -0.05, -36], rotY: 0.3, scale: 1.06 },
      { pos: [28.0, -0.05, -6], rotY: 2.1, scale: 1.02 },
      { pos: [28.5, -0.05, 30], rotY: 1.0, scale: 0.96 },
      { pos: [16.5, -0.05, -46], rotY: 2.8, scale: 1.08 },
      { pos: [24.0, -0.05, 48], rotY: 0.7, scale: 0.95 },
    ],
    []
  );

  return (
    <Suspense fallback={null}>
      {/* Photoreal Poly Haven island_tree_02 (decimated 96% in Blender 5.3.1 -> 3 draw calls!) */}
      <InstancedExternalProp
        url={HERO_TREE_URL}
        meshName="Tree_Bark"
        instances={heroTrees}
        lowQuality={lowQuality}
      />
      <InstancedExternalProp
        url={HERO_TREE_URL}
        meshName="Tree_Branches"
        instances={heroTrees}
        lowQuality={lowQuality}
      />
      <InstancedExternalProp
        url={HERO_TREE_URL}
        meshName="Tree_Leaves"
        instances={heroTrees}
        isFoliage
        lowQuality={lowQuality}
      />
      {/* Phase 5 Tall Alpine Pine / Cedar Forest Belt (36 instances -> 2 draw calls!) */}
      <InstancedExternalProp
        url={PINE_TREE_URL}
        meshName="Pine_Bark"
        instances={pineTrees}
        lowQuality={lowQuality}
      />
      <InstancedExternalProp
        url={PINE_TREE_URL}
        meshName="Pine_Needles"
        instances={pineTrees}
        isFoliage
        lowQuality={lowQuality}
      />
      {/* Phase 5 Ornamental Ivory/Warm-Gold Flowering Trees (12 instances -> 2 draw calls!) */}
      <InstancedExternalProp
        url={FLOWERING_TREE_URL}
        meshName="Blossom_Bark"
        instances={floweringTrees}
        lowQuality={lowQuality}
      />
      <InstancedExternalProp
        url={FLOWERING_TREE_URL}
        meshName="Blossom_Canopy"
        instances={floweringTrees}
        isFoliage
        lowQuality={lowQuality}
      />
      <InstancedExternalProp
        url={ROCK_FACE_URL}
        instances={cliffInstances}
        lowQuality={lowQuality}
        tintHex="#9ea9a4"
      />
      <InstancedExternalProp
        url={ROCK_MOSS_URL}
        meshName="rock_moss_set_01_rock01"
        instances={bouldersA}
        lowQuality={lowQuality}
      />
      <InstancedExternalProp
        url={ROCK_MOSS_URL}
        meshName="rock_moss_set_01_rock02"
        instances={bouldersB}
        lowQuality={lowQuality}
      />
      <InstancedExternalProp
        url={FERN_URL}
        meshName="fern_02_b"
        instances={[...ferns, ...planterFoliage]}
        isFoliage
        lowQuality={lowQuality}
      />
      <InstancedExternalProp
        url={SHRUB_URL}
        meshName="shrub_03_a"
        instances={[...shrubs, ...planterShrubs]}
        isFoliage
        lowQuality={lowQuality}
      />
      <InstancedExternalProp
        url={SORREL_URL}
        meshName="shrub_sorrel_01_b"
        instances={sorrel}
        isFoliage
        lowQuality={lowQuality}
      />
      <InstancedExternalProp
        url={PLANTER_URL}
        instances={planters}
        lowQuality={lowQuality}
        tintHex="#f2e4cf"
      />
    </Suspense>
  );
}

/**
 * Animated turquoise reflecting water discs seated cleanly inside the 3 Grand Esplanade basins.
 */
function EsplanadeReflectingPools() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );
  useFrame((_, delta) => {
    if (matRef.current) matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
  });

  const pools: { z: number; r: number }[] = [
    { z: 24, r: 5.55 },
    { z: 0, r: 7.05 },
    { z: -25, r: 5.55 },
  ];

  return (
    <group>
      {pools.map((p) => (
        <mesh key={p.z} position={[0, 0.31, p.z]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[p.r, 48]} />
          <shaderMaterial
            ref={p.z === 24 ? matRef : undefined}
            uniforms={uniforms}
            vertexShader={`
              varying vec2 vUv;
              void main() {
                vUv = uv * 2.0 - 1.0;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
              }
            `}
            fragmentShader={`
              uniform float uTime;
              varying vec2 vUv;
              void main() {
                float r = length(vUv);
                float ripple = sin(r * 28.0 - uTime * 2.2) * 0.5 + 0.5;
                float edge = smoothstep(0.75, 1.0, r);
                vec3 deep = vec3(0.04, 0.24, 0.34);
                vec3 shallow = vec3(0.11, 0.48, 0.58);
                vec3 glint = vec3(0.45, 0.85, 0.90);
                vec3 col = mix(deep, shallow, r * 0.65 + ripple * 0.22);
                col = mix(col, glint, pow(ripple, 6.0) * 0.28 + edge * 0.14);
                gl_FragColor = vec4(col, 1.0);
              }
            `}
          />
        </mesh>
      ))}
    </group>
  );
}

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
 * Interactive Stargate hotspot, floating destination sign, and scaled Rapier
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
  irisY = 8.15,
  cradleX = 4.9,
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
  cradleX?: number;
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
      {/* Scaled side cradle blockers matching each portal's geometry */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[1.05, 4.0, 1.35]} position={[-cradleX, 4.0, 0]} />
        <CuboidCollider args={[1.05, 4.0, 1.35]} position={[cradleX, 4.0, 0]} />
      </RigidBody>

      {irisRadius > 0 && (
        <AnimatedPlasmaIris
          radius={irisRadius}
          colorHex={accentColor}
          position={[0, irisY, 0.1]}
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
      {/* Complete Rapier Physics Geometry matching hub_v3_world + modular Phase 3 GLBs */}
      <RigidBody type="fixed" colliders={false}>
        {/* Main walkable valley esplanade & flanking manicured gardens */}
        <CuboidCollider args={[58, 1.0, 82]} position={[0, -0.92, 0]} />
        {/* Citadel monumental podium & twin towers */}
        <CuboidCollider args={[38, 5.2, 15]} position={[0, 4.4, -68]} />
        {/* Citadel approach stairs slope proxy */}
        <CuboidCollider args={[11, 0.4, 6.2]} position={[0, 1.4, -55]} rotation={[0.38, 0, 0]} />
        {/* Phase 3 Slice A: Horizon Research Pavilion (exact rounded podium footprint) */}
        <CuboidCollider args={[9.2, 6.5, 13.8]} position={[19.5, 6.0, -22.0]} />
        {/* Phase 3 Slice B: Meridian Stargate Dais + relay pylons */}
        <CylinderCollider args={[0.85, 7.6]} position={[-23.5, 0.85, -4.0]} />
        <CylinderCollider args={[4.4, 1.9]} position={[-33.8, 4.4, -2.0]} />
        <CylinderCollider args={[4.4, 1.9]} position={[-13.2, 4.4, -6.0]} />
        {/* Secondary Stargate daises */}
        <CylinderCollider args={[0.35, 6.2]} position={[21.5, 0.32, 24.0]} />
        <CylinderCollider args={[0.35, 5.8]} position={[-23.0, 0.32, 30.0]} />
        <CylinderCollider args={[0.35, 5.4]} position={[19.0, 0.32, 44.0]} />
        {/* Safety perimeter walls keeping avatar inside scenic valley */}
        <CuboidCollider args={[1.0, 10, 82]} position={[-56, 5, 0]} />
        <CuboidCollider args={[1.0, 10, 82]} position={[56, 5, 0]} />
        <CuboidCollider args={[58, 10, 1.0]} position={[0, 5, 76]} />
      </RigidBody>

      {/* Base Valley, Citadel, Esplanade, Pools, Mountains & Skyline + CC0 1K PBR upgrades */}
      <Suspense fallback={null}>
        <GlbModel
          url={HUB_V3_URL}
          lowQuality={lowQuality}
          hidePrefixes={REPLACED_V3_PREFIXES}
          cc0Overrides={HUB_CC0_OVERRIDES}
        />
      </Suspense>

      {/* Phase 3 Slice A: Horizon Research Pavilion + CC0 paving/metal maps */}
      <Suspense fallback={null}>
        <GlbModel
          url={AERO_PAVILION_URL}
          position={[19.5, 0.0, -22.0]}
          rotation={[0, -Math.PI / 2, 0]}
          lowQuality={lowQuality}
          cc0Overrides={SLICE_CC0_OVERRIDES}
        />
      </Suspense>

      {/* Phase 3 Slice B: Meridian Stargate Portal + CC0 paving/metal maps */}
      <Suspense fallback={null}>
        <GlbModel
          url={STARGATE_PORTAL_URL}
          position={[-23.5, 0.0, -4.0]}
          rotation={[0, -0.42, 0]}
          lowQuality={lowQuality}
          cc0Overrides={SLICE_CC0_OVERRIDES}
        />
      </Suspense>

      {/* Phase 3 Slice C: Botanical Riverfront Garden Slice (old stylized trees swapped for photoreal CC0!) */}
      <Suspense fallback={null}>
        <GlbModel
          url={LANDSCAPE_SLICE_URL}
          position={[-38.5, 0.25, 16.0]}
          rotation={[0, 0.32, 0]}
          lowQuality={lowQuality}
          hidePrefixes={REPLACED_SLICE_PREFIXES}
          cc0Overrides={SLICE_CC0_OVERRIDES}
        />
      </Suspense>

      {/* Phase 5: Sculpted 680m Alpine Mountain Range (1 draw call, snow-dusted peaks & forested slopes!) */}
      <Suspense fallback={null}>
        <GlbModel
          url={ALPINE_MOUNTAINS_URL}
          castShadow={false}
          receiveShadow
          lowQuality={lowQuality}
        />
      </Suspense>

      {/* Phase 5: Futuristic Civilization Skyline & Smooth Curved Elevated Skywalks (6 draw calls!) */}
      <Suspense fallback={null}>
        <GlbModel
          url={SKYLINE_URL}
          castShadow={false}
          receiveShadow
          lowQuality={lowQuality}
        />
      </Suspense>

      {/* Phase 4 & 5: Instanced photoreal trees, alpine pines, flowering accents, cliffs, boulders, ferns & planters */}
      <CentralHubCc0Scenery lowQuality={lowQuality} />

      {/* Animated turquoise reflecting pools inside Grand Esplanade basins */}
      <EsplanadeReflectingPools />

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
        const irisRadius = isHQ
          ? 3.4
          : isDev
          ? 5.05
          : d.id === 'ai-research'
          ? 3.55
          : d.id === 'achievement-museum'
          ? 3.35
          : 3.05;
        const irisY = isHQ
          ? 12.6
          : isDev
          ? 8.15
          : d.id === 'ai-research'
          ? 5.42
          : d.id === 'achievement-museum'
          ? 5.18
          : 4.82;
        const cradleX = isHQ ? 5.2 : isDev ? 6.6 : d.id === 'ai-research' ? 4.2 : 3.9;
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
            cradleX={cradleX}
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
