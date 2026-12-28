import type * as THREE from 'three';

export type DistrictId =
  | 'central-hub'
  | 'developer-city'
  | 'project-headquarters'
  | 'ai-research'
  | 'achievement-museum'
  | 'communication-tower';

export type CharacterId = 'engineer' | 'explorer' | 'synth';

export type CameraMode = 'third-person' | 'first-person';

export type GraphicsPreset = 'low' | 'medium' | 'high';

export type GamePhase =
  | 'loading'
  | 'intro'
  | 'character-select'
  | 'playing';

export type ProjectStatus = 'Completed' | 'Prototype' | 'In Progress' | 'Planned';

export type ProjectTier = 'verified-v2';

export interface ProjectEntry {
  id: string;
  indexLabel: string;
  title: string;
  category: 'AI & ML' | 'Full-Stack' | 'Mobile & Full-Stack' | 'Voice AI & Automation';
  subtitle: string;
  summary: string;
  problemStatement: string;
  features: string[];
  contribution: string;
  techStack: string[];
  status: ProjectStatus;
  tier: ProjectTier;
  githubUrl?: string;
  liveDemoUrl?: string;
  images: { src: string; alt: string }[];
  accentColor: string;
  hasInteractiveDemo?: 'campusbite-slots' | 'resqroute-map' | 'memory-citations';
  verificationNote?: string;
}

export interface SkillLab {
  id: 'frontend' | 'programming' | 'ai-lab' | 'engineering';
  buildingName: string;
  code: string;
  tagline: string;
  description: string;
  accentColor: string;
  position: [number, number, number];
  skills: {
    name: string;
    role: string;
    source: 'V2' | 'V2 Project' | 'V1 Supplemental';
  }[];
  highlights: string[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  verifyUrl?: string;
  imageUrl: string;
  type: 'Specialization' | 'Learning Path' | 'Hackathon';
}

export interface EducationEntry {
  id: string;
  period: string;
  location: string;
  title: string;
  institution: string;
  summary: string;
  highlights: string[];
  tags: string[];
  sourceNote: string;
}

export interface MissionDef {
  id: string;
  code: string;
  title: string;
  description: string;
  objectiveLabel: string;
  targetDistrict?: DistrictId;
  targetCount: number;
  type: 'visit-hub' | 'explore-dev-labs' | 'inspect-project' | 'visit-ai-lab' | 'complete-journey';
}

export interface CollectibleDef {
  id: string;
  district: DistrictId;
  position: [number, number, number];
  title: string;
  category: string;
  lore: string;
  accentColor: string;
}

export type ActivePanel =
  | null
  | { type: 'skill-lab'; labId: SkillLab['id'] }
  | { type: 'project'; projectId: string }
  | { type: 'certificate'; certId: string }
  | { type: 'education' }
  | { type: 'resume' }
  | { type: 'contact' }
  | { type: 'social' }
  | { type: 'ai-demo'; demo: 'neural' | 'knowledge-graph' | 'attention' | 'agents' }
  | { type: 'world-map' }
  | { type: 'missions' }
  | { type: 'pause' }
  | { type: 'codex' };

export interface InteractableTarget {
  id: string;
  label: string;
  subtitle?: string;
  position: [number, number, number];
  /** Optional live Three.js object whose world position overrides local `position` every frame. */
  anchorRef?: { current: THREE.Object3D | null };
  /** Offset added in world space after reading anchorRef.getWorldPosition(). */
  anchorOffsetY?: number;
  radius?: number;
  accentColor?: string;
  actionType: 'portal' | 'terminal' | 'exhibit' | 'collectible' | 'map' | 'demo';
  onInteract: () => void;
}
