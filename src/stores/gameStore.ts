'use client';

import { create } from 'zustand';
import type {
  ActivePanel,
  CameraMode,
  CharacterId,
  DistrictId,
  GamePhase,
  InteractableTarget,
} from '@/types/game';
import { MISSIONS } from '@/data/missions';
import { DISTRICTS } from '@/data/districts';
import { soundEngine } from '@/game/audio/soundEngine';

const CHAR_STORAGE_KEY = 'aayushverse_character_v1';
const PROGRESS_STORAGE_KEY = 'aayushverse_progress_v1';

interface SavedProgress {
  visitedDistricts: DistrictId[];
  inspectedLabs: string[];
  inspectedProjects: string[];
  inspectedAiDemos: string[];
  inspectedCerts: string[];
  hubMapInspected: boolean;
  collectedFragments: string[];
}

function loadSavedCharacter(): CharacterId {
  if (typeof window === 'undefined') return 'engineer';
  const stored = window.localStorage.getItem(CHAR_STORAGE_KEY);
  if (stored === 'engineer' || stored === 'explorer' || stored === 'synth') {
    return stored;
  }
  return 'engineer';
}

function loadSavedProgress(): SavedProgress {
  const empty: SavedProgress = {
    visitedDistricts: ['central-hub'],
    inspectedLabs: [],
    inspectedProjects: [],
    inspectedAiDemos: [],
    inspectedCerts: [],
    hubMapInspected: false,
    collectedFragments: [],
  };
  if (typeof window === 'undefined') return empty;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      visitedDistricts: Array.isArray(parsed.visitedDistricts)
        ? parsed.visitedDistricts
        : ['central-hub'],
      inspectedLabs: Array.isArray(parsed.inspectedLabs) ? parsed.inspectedLabs : [],
      inspectedProjects: Array.isArray(parsed.inspectedProjects)
        ? parsed.inspectedProjects
        : [],
      inspectedAiDemos: Array.isArray(parsed.inspectedAiDemos) ? parsed.inspectedAiDemos : [],
      inspectedCerts: Array.isArray(parsed.inspectedCerts) ? parsed.inspectedCerts : [],
      hubMapInspected: Boolean(parsed.hubMapInspected),
      collectedFragments: Array.isArray(parsed.collectedFragments)
        ? parsed.collectedFragments
        : [],
    };
  } catch {
    return empty;
  }
}

function persistProgress(p: SavedProgress) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(p));
  } catch {
    // Ignore storage quota issues
  }
}

export interface ToastNotice {
  id: string;
  title: string;
  detail?: string;
  accent?: string;
}

interface GameState extends SavedProgress {
  phase: GamePhase;
  district: DistrictId;
  isTransitioning: boolean;
  transitionTarget: DistrictId | null;
  character: CharacterId;
  cameraMode: CameraMode;
  activePanel: ActivePanel;
  nearbyInteractable: InteractableTarget | null;
  playerPosition: [number, number, number];
  playerYaw: number;
  isMoving: boolean;
  isSprinting: boolean;
  pointerLocked: boolean;
  waypointDistrict: DistrictId | null;
  toast: ToastNotice | null;
  completedMissionIds: string[];
  webglError: string | null;

  hydrate: () => void;
  setPhase: (phase: GamePhase) => void;
  setCharacter: (character: CharacterId) => void;
  toggleCameraMode: () => void;
  setCameraMode: (mode: CameraMode) => void;
  setActivePanel: (panel: ActivePanel) => void;
  closePanel: () => void;
  setNearbyInteractable: (target: InteractableTarget | null) => void;
  updatePlayerTransform: (
    pos: [number, number, number],
    yaw: number,
    isMoving: boolean,
    isSprinting: boolean
  ) => void;
  setPointerLocked: (locked: boolean) => void;
  setWaypointDistrict: (district: DistrictId | null) => void;
  travelToDistrict: (district: DistrictId) => void;
  recordHubMapInspect: () => void;
  recordLabInspect: (labId: string) => void;
  recordProjectInspect: (projectId: string) => void;
  recordAiDemoInspect: (demoId: string) => void;
  recordCertInspect: (certId: string) => void;
  collectFragment: (fragmentId: string, title: string, lore: string, accent?: string) => void;
  showToast: (title: string, detail?: string, accent?: string) => void;
  clearToast: () => void;
  resetProgress: () => void;
  setWebglError: (err: string | null) => void;
}

let toastTimer: ReturnType<typeof setTimeout> | null = null;
let travelTimer: ReturnType<typeof setTimeout> | null = null;
let travelEndTimer: ReturnType<typeof setTimeout> | null = null;

function computeCompletedMissions(p: SavedProgress): string[] {
  const done: string[] = [];
  if (p.hubMapInspected || p.visitedDistricts.length >= 2) {
    done.push('m1-discover-world');
  }
  if (p.inspectedLabs.length >= 2) {
    done.push('m2-developer-district');
  }
  if (p.inspectedProjects.length >= 1) {
    done.push('m3-discover-project');
  }
  if (p.inspectedAiDemos.length >= 1) {
    done.push('m4-ai-research');
  }
  if (p.visitedDistricts.length >= 6) {
    done.push('m5-complete-journey');
  }
  return done;
}

export function getMissionProgress(missionId: string, state: SavedProgress): number {
  switch (missionId) {
    case 'm1-discover-world':
      return state.hubMapInspected || state.visitedDistricts.length >= 2 ? 1 : 0;
    case 'm2-developer-district':
      return Math.min(2, state.inspectedLabs.length);
    case 'm3-discover-project':
      return Math.min(1, state.inspectedProjects.length);
    case 'm4-ai-research':
      return Math.min(1, state.inspectedAiDemos.length);
    case 'm5-complete-journey':
      return Math.min(6, state.visitedDistricts.length);
    default:
      return 0;
  }
}

export const useGameStore = create<GameState>((set, get) => {
  const notifyNewMissions = (nextProgress: SavedProgress, prevCompleted: string[]) => {
    const completed = computeCompletedMissions(nextProgress);
    const newlyDone = completed.filter((id) => !prevCompleted.includes(id));
    if (newlyDone.length > 0) {
      const m = MISSIONS.find((item) => item.id === newlyDone[0]);
      if (m) {
        soundEngine.playMissionComplete();
        get().showToast(`Mission Complete · ${m.code}`, m.title, '#d5f76a');
      }
    }
    return completed;
  };

  return {
    phase: 'loading',
    district: 'central-hub',
    isTransitioning: false,
    transitionTarget: null,
    character: 'engineer',
    cameraMode: 'third-person',
    activePanel: null,
    nearbyInteractable: null,
    playerPosition: DISTRICTS['central-hub'].spawnPosition,
    playerYaw: DISTRICTS['central-hub'].spawnYaw,
    isMoving: false,
    isSprinting: false,
    pointerLocked: false,
    waypointDistrict: 'developer-city',
    toast: null,
    webglError: null,

    visitedDistricts: ['central-hub'],
    inspectedLabs: [],
    inspectedProjects: [],
    inspectedAiDemos: [],
    inspectedCerts: [],
    hubMapInspected: false,
    collectedFragments: [],
    completedMissionIds: [],

    hydrate: () => {
      const character = loadSavedCharacter();
      const progress = loadSavedProgress();
      set({
        character,
        ...progress,
        completedMissionIds: computeCompletedMissions(progress),
      });
    },

    setPhase: (phase) => set({ phase }),

    setCharacter: (character) => {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(CHAR_STORAGE_KEY, character);
      }
      soundEngine.playUiClick();
      set({ character });
    },

    toggleCameraMode: () => {
      const next = get().cameraMode === 'third-person' ? 'first-person' : 'third-person';
      soundEngine.playUiClick();
      set({ cameraMode: next });
      get().showToast(
        next === 'first-person' ? 'First-Person View' : 'Third-Person View',
        'Press V anytime to switch camera perspective',
        '#38bdf8'
      );
    },

    setCameraMode: (cameraMode) => set({ cameraMode }),

    setActivePanel: (activePanel) => {
      if (activePanel) {
        soundEngine.playPanelOpen();
        if (typeof document !== 'undefined' && document.pointerLockElement) {
          document.exitPointerLock?.();
        }
      }
      set({ activePanel });
    },

    closePanel: () => {
      soundEngine.playUiClick();
      set({ activePanel: null });
    },

    setNearbyInteractable: (nearbyInteractable) => {
      if (get().nearbyInteractable?.id === nearbyInteractable?.id) return;
      set({ nearbyInteractable });
    },

    updatePlayerTransform: (playerPosition, playerYaw, isMoving, isSprinting) => {
      set({ playerPosition, playerYaw, isMoving, isSprinting });
    },

    setPointerLocked: (pointerLocked) => set({ pointerLocked }),

    setWaypointDistrict: (waypointDistrict) => set({ waypointDistrict }),

    travelToDistrict: (targetDistrict) => {
      const current = get().district;
      if (get().isTransitioning) return;
      if (current === targetDistrict) {
        set({ activePanel: null });
        return;
      }

      soundEngine.playPortalTravel();
      if (typeof document !== 'undefined' && document.pointerLockElement) {
        document.exitPointerLock?.();
      }

      set({
        activePanel: null,
        nearbyInteractable: null,
        isTransitioning: true,
        transitionTarget: targetDistrict,
      });

      if (travelTimer) clearTimeout(travelTimer);
      if (travelEndTimer) clearTimeout(travelEndTimer);

      travelTimer = setTimeout(() => {
        const s = get();
        const meta = DISTRICTS[targetDistrict];
        const visited = s.visitedDistricts.includes(targetDistrict)
          ? s.visitedDistricts
          : [...s.visitedDistricts, targetDistrict];
        const nextProgress: SavedProgress = {
          visitedDistricts: visited,
          inspectedLabs: s.inspectedLabs,
          inspectedProjects: s.inspectedProjects,
          inspectedAiDemos: s.inspectedAiDemos,
          inspectedCerts: s.inspectedCerts,
          hubMapInspected: s.hubMapInspected,
          collectedFragments: s.collectedFragments,
        };
        persistProgress(nextProgress);
        const completedMissionIds = notifyNewMissions(nextProgress, s.completedMissionIds);

        set({
          district: targetDistrict,
          playerPosition: meta.spawnPosition,
          playerYaw: meta.spawnYaw,
          visitedDistricts: visited,
          completedMissionIds,
          waypointDistrict: s.waypointDistrict === targetDistrict ? null : s.waypointDistrict,
        });

        travelEndTimer = setTimeout(() => {
          set({ isTransitioning: false, transitionTarget: null });
          get().showToast(`${meta.code} · ${meta.name}`, meta.subtitle, meta.accentColor);
        }, 420);
      }, 480);
    },

    recordHubMapInspect: () => {
      const s = get();
      if (s.hubMapInspected) return;
      const nextProgress: SavedProgress = {
        visitedDistricts: s.visitedDistricts,
        inspectedLabs: s.inspectedLabs,
        inspectedProjects: s.inspectedProjects,
        inspectedAiDemos: s.inspectedAiDemos,
        inspectedCerts: s.inspectedCerts,
        hubMapInspected: true,
        collectedFragments: s.collectedFragments,
      };
      persistProgress(nextProgress);
      const completedMissionIds = notifyNewMissions(nextProgress, s.completedMissionIds);
      set({ hubMapInspected: true, completedMissionIds });
    },

    recordLabInspect: (labId) => {
      const s = get();
      if (s.inspectedLabs.includes(labId)) return;
      const inspectedLabs = [...s.inspectedLabs, labId];
      const nextProgress: SavedProgress = {
        visitedDistricts: s.visitedDistricts,
        inspectedLabs,
        inspectedProjects: s.inspectedProjects,
        inspectedAiDemos: s.inspectedAiDemos,
        inspectedCerts: s.inspectedCerts,
        hubMapInspected: s.hubMapInspected,
        collectedFragments: s.collectedFragments,
      };
      persistProgress(nextProgress);
      const completedMissionIds = notifyNewMissions(nextProgress, s.completedMissionIds);
      set({ inspectedLabs, completedMissionIds });
    },

    recordProjectInspect: (projectId) => {
      const s = get();
      if (s.inspectedProjects.includes(projectId)) return;
      const inspectedProjects = [...s.inspectedProjects, projectId];
      const nextProgress: SavedProgress = {
        visitedDistricts: s.visitedDistricts,
        inspectedLabs: s.inspectedLabs,
        inspectedProjects,
        inspectedAiDemos: s.inspectedAiDemos,
        inspectedCerts: s.inspectedCerts,
        hubMapInspected: s.hubMapInspected,
        collectedFragments: s.collectedFragments,
      };
      persistProgress(nextProgress);
      const completedMissionIds = notifyNewMissions(nextProgress, s.completedMissionIds);
      set({ inspectedProjects, completedMissionIds });
    },

    recordAiDemoInspect: (demoId) => {
      const s = get();
      if (s.inspectedAiDemos.includes(demoId)) return;
      const inspectedAiDemos = [...s.inspectedAiDemos, demoId];
      const nextProgress: SavedProgress = {
        visitedDistricts: s.visitedDistricts,
        inspectedLabs: s.inspectedLabs,
        inspectedProjects: s.inspectedProjects,
        inspectedAiDemos,
        inspectedCerts: s.inspectedCerts,
        hubMapInspected: s.hubMapInspected,
        collectedFragments: s.collectedFragments,
      };
      persistProgress(nextProgress);
      const completedMissionIds = notifyNewMissions(nextProgress, s.completedMissionIds);
      set({ inspectedAiDemos, completedMissionIds });
    },

    recordCertInspect: (certId) => {
      const s = get();
      if (s.inspectedCerts.includes(certId)) return;
      const inspectedCerts = [...s.inspectedCerts, certId];
      const nextProgress: SavedProgress = {
        visitedDistricts: s.visitedDistricts,
        inspectedLabs: s.inspectedLabs,
        inspectedProjects: s.inspectedProjects,
        inspectedAiDemos: s.inspectedAiDemos,
        inspectedCerts,
        hubMapInspected: s.hubMapInspected,
        collectedFragments: s.collectedFragments,
      };
      persistProgress(nextProgress);
      set({ inspectedCerts });
    },

    collectFragment: (fragmentId, title, lore, accent = '#38bdf8') => {
      const s = get();
      if (s.collectedFragments.includes(fragmentId)) return;
      const collectedFragments = [...s.collectedFragments, fragmentId];
      const nextProgress: SavedProgress = {
        visitedDistricts: s.visitedDistricts,
        inspectedLabs: s.inspectedLabs,
        inspectedProjects: s.inspectedProjects,
        inspectedAiDemos: s.inspectedAiDemos,
        inspectedCerts: s.inspectedCerts,
        hubMapInspected: s.hubMapInspected,
        collectedFragments,
      };
      persistProgress(nextProgress);
      soundEngine.playCollectible();
      set({ collectedFragments });
      get().showToast(`Data Fragment · ${title}`, lore, accent);
    },

    showToast: (title, detail, accent = '#38bdf8') => {
      if (toastTimer) clearTimeout(toastTimer);
      set({ toast: { id: `${Date.now()}`, title, detail, accent } });
      toastTimer = setTimeout(() => {
        set({ toast: null });
      }, 4200);
    },

    clearToast: () => set({ toast: null }),

    resetProgress: () => {
      const empty: SavedProgress = {
        visitedDistricts: ['central-hub'],
        inspectedLabs: [],
        inspectedProjects: [],
        inspectedAiDemos: [],
        inspectedCerts: [],
        hubMapInspected: false,
        collectedFragments: [],
      };
      persistProgress(empty);
      set({ ...empty, completedMissionIds: [] });
      get().showToast('Exploration Progress Reset', 'All districts remain open to explore.', '#38bdf8');
    },

    setWebglError: (webglError) => set({ webglError }),
  };
});
