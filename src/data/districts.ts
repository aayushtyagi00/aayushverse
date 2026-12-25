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
    fogColor: '#b9d2e4',
    fogNear: 120,
    fogFar: 520,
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
    accentColor: '#22d3ee',
    secondaryColor: '#60a5fa',
    skyTop: '#0e1c2f',
    skyHorizon: '#315a78',
    fogColor: '#203f58',
    fogNear: 45,
    fogFar: 165,
    ambientIntensity: 0.78,
    sunColor: '#e8f4ff',
    sunIntensity: 2.2,
    sunPosition: [35, 50, -25],
    spawnPosition: [0, 1.4, 21],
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
      'Data-driven architectural exhibition featuring verified V2 projects (Memory AI, ResQRoute, Aurel Hotels, CampusBite) plus a Legacy V1 Archive wing.',
    accentColor: '#d5f76a',
    secondaryColor: '#38bdf8',
    skyTop: '#111922',
    skyHorizon: '#34473e',
    fogColor: '#22312e',
    fogNear: 48,
    fogFar: 170,
    ambientIntensity: 0.8,
    sunColor: '#fff2cc',
    sunIntensity: 2.4,
    sunPosition: [-35, 48, 35],
    spawnPosition: [0, 1.4, 25],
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
    accentColor: '#a78bfa',
    secondaryColor: '#22d3ee',
    skyTop: '#0b0e24',
    skyHorizon: '#2a2257',
    fogColor: '#1b173d',
    fogNear: 44,
    fogFar: 160,
    ambientIntensity: 0.68,
    sunColor: '#d6c8ff',
    sunIntensity: 2.0,
    sunPosition: [40, 40, -30],
    spawnPosition: [0, 1.4, 22],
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
    accentColor: '#d4b072',
    secondaryColor: '#f5e6c8',
    skyTop: '#16141a',
    skyHorizon: '#42362a',
    fogColor: '#2c251f',
    fogNear: 40,
    fogFar: 145,
    ambientIntensity: 0.85,
    sunColor: '#ffe7be',
    sunIntensity: 2.1,
    sunPosition: [28, 38, 30],
    spawnPosition: [0, 1.4, 18.5],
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
    accentColor: '#f59e0b',
    secondaryColor: '#38bdf8',
    skyTop: '#0d1526',
    skyHorizon: '#4a3548',
    fogColor: '#2c2638',
    fogNear: 45,
    fogFar: 185,
    ambientIntensity: 0.72,
    sunColor: '#ffd29d',
    sunIntensity: 2.35,
    sunPosition: [-40, 32, -25],
    spawnPosition: [0, 1.4, 17],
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
