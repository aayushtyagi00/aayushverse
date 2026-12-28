import type { DistrictId } from '@/types/game';

export interface DistrictMeta {
  id: DistrictId;
  code: string;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  accentColor: string;
  secondaryColor: string;
  skyTop: string;
  skyHorizon: string;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  ambientIntensity: number;
  sunColor: string;
  sunIntensity: number;
  sunPosition: [number, number, number];
  spawnPosition: [number, number, number];
  spawnYaw: number;
  mapCoords: { x: number; y: number }; // 0..100 normalized for World Map
  portalPositionInHub?: [number, number, number];
  portalAngleInHub?: number;
}

export const DISTRICTS: Record<DistrictId, DistrictMeta> = {
  'central-hub': {
    id: 'central-hub',
    code: 'WORLD 01',
    name: 'Central Hub',
    shortName: 'Nexus Citadel',
    subtitle: 'Grand Esplanade & Gateways',
    description:
      'Sunlit futuristic valley crafted in Blender with the Twin-Tower Nexus Citadel, five distinct Stargate portals, river pavilion, botanical foliage, and distant city skyline.',
    accentColor: '#38bdf8',
    secondaryColor: '#d5f76a',
    skyTop: '#4e87bd',
    skyHorizon: '#dce8f2',
    fogColor: '#b9d4e8',
    fogNear: 135,
    fogFar: 610,
    ambientIntensity: 0.92,
    sunColor: '#fff0d6',
    sunIntensity: 3.1,
    sunPosition: [74, 58, 48],
    spawnPosition: [0, 1.4, 48.0],
    spawnYaw: Math.PI,
    mapCoords: { x: 50, y: 50 },
  },
  'developer-city': {
    id: 'developer-city',
    code: 'WORLD 02',
    name: 'Developer City',
    shortName: 'Dev City',
    subtitle: 'Technical Skills Campus',
    description:
      'Four interactive research and engineering labs cataloging verified frontend, programming, AI/ML, and infrastructure tools.',
    accentColor: '#48D6CE',
    secondaryColor: '#DDE5E8',
    skyTop: '#101B2A',
    skyHorizon: '#263C50',
    fogColor: '#1f364c',
    fogNear: 52,
    fogFar: 185,
    ambientIntensity: 0.85,
    sunColor: '#e8f4ff',
    sunIntensity: 2.5,
    sunPosition: [35, 50, -25],
    spawnPosition: [0, 1.4, 15.5],
    spawnYaw: Math.PI,
    mapCoords: { x: 20, y: 28 },
    portalPositionInHub: [-23.5, 0, -4.0],
    portalAngleInHub: -0.42,
  },
  'project-headquarters': {
    id: 'project-headquarters',
    code: 'WORLD 03',
    name: 'Project Headquarters',
    shortName: 'Project HQ',
    subtitle: 'Exhibition Campus',
    description:
      'Data-driven architectural exhibition showcasing the four selected projects from new.aayushtyagi.live: Memory AI, ResQRoute, Aurel Hotels, and CampusBite.',
    accentColor: '#F0B96A',
    secondaryColor: '#48D6CE',
    skyTop: '#101B2A',
    skyHorizon: '#263C50',
    fogColor: '#213447',
    fogNear: 52,
    fogFar: 185,
    ambientIntensity: 0.85,
    sunColor: '#fff2d6',
    sunIntensity: 2.6,
    sunPosition: [-35, 48, 35],
    spawnPosition: [0, 1.4, 19.5],
    spawnYaw: Math.PI,
    mapCoords: { x: 50, y: 15 },
    portalPositionInHub: [0, 0, -61.0],
    portalAngleInHub: 0,
  },
  'ai-research': {
    id: 'ai-research',
    code: 'WORLD 04',
    name: 'AI Research Island',
    shortName: 'AI Island',
    subtitle: 'Neural Frontier Labs',
    description:
      'Interactive client-side visualizations of neural networks, knowledge graphs, attention flows, and multi-agent architectures.',
    accentColor: '#48D6CE',
    secondaryColor: '#F0B96A',
    skyTop: '#0b1422',
    skyHorizon: '#1f364d',
    fogColor: '#16283b',
    fogNear: 50,
    fogFar: 180,
    ambientIntensity: 0.78,
    sunColor: '#d9f1ff',
    sunIntensity: 2.3,
    sunPosition: [40, 40, -30],
    spawnPosition: [0, 1.4, 10.5],
    spawnYaw: Math.PI,
    mapCoords: { x: 80, y: 28 },
    portalPositionInHub: [21.5, 0, 24.0],
    portalAngleInHub: 0.48,
  },
  'achievement-museum': {
    id: 'achievement-museum',
    code: 'WORLD 05',
    name: 'Achievement Museum',
    shortName: 'Museum',
    subtitle: 'Hall of Milestones',
    description:
      'Modern gallery displaying verified certificates from Google, Microsoft, and THRYVE alongside the academic and engineering timeline.',
    accentColor: '#F0B96A',
    secondaryColor: '#DDE5E8',
    skyTop: '#101B2A',
    skyHorizon: '#38322c',
    fogColor: '#262830',
    fogNear: 46,
    fogFar: 165,
    ambientIntensity: 0.9,
    sunColor: '#ffe7be',
    sunIntensity: 2.4,
    sunPosition: [28, 38, 30],
    spawnPosition: [0, 1.4, 13.0],
    spawnYaw: Math.PI,
    mapCoords: { x: 25, y: 74 },
    portalPositionInHub: [-23.0, 0, 30.0],
    portalAngleInHub: -0.56,
  },
  'communication-tower': {
    id: 'communication-tower',
    code: 'WORLD 06',
    name: 'Communication Tower',
    shortName: 'Comm Tower',
    subtitle: 'Orbital Sky-Deck',
    description:
      'High-altitude spire overlooking the horizon with resume access, verified social beacons, and direct message transmission console.',
    accentColor: '#F0B96A',
    secondaryColor: '#48D6CE',
    skyTop: '#101B2A',
    skyHorizon: '#42363c',
    fogColor: '#262d3d',
    fogNear: 50,
    fogFar: 190,
    ambientIntensity: 0.82,
    sunColor: '#ffd7a3',
    sunIntensity: 2.6,
    sunPosition: [-40, 32, -25],
    spawnPosition: [0, 1.4, 11.8],
    spawnYaw: Math.PI,
    mapCoords: { x: 75, y: 74 },
    portalPositionInHub: [19.0, 0, 44.0],
    portalAngleInHub: 0.38,
  },
};

export const DISTRICT_LIST: DistrictMeta[] = [
  DISTRICTS['central-hub'],
  DISTRICTS['developer-city'],
  DISTRICTS['project-headquarters'],
  DISTRICTS['ai-research'],
  DISTRICTS['achievement-museum'],
  DISTRICTS['communication-tower'],
];

export const PORTAL_DISTRICTS: DistrictMeta[] = DISTRICT_LIST.filter(
  (d) => d.id !== 'central-hub'
);
