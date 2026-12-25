'use client';

import { create } from 'zustand';
import type { GraphicsPreset } from '@/types/game';
import { soundEngine } from '@/game/audio/soundEngine';

const SETTINGS_KEY = 'aayushverse_settings_v1';

interface SettingsData {
  graphics: GraphicsPreset;
  musicVolume: number;
  environmentVolume: number;
  sfxVolume: number;
  muted: boolean;
  reducedMotion: boolean;
  seenIntro: boolean;
}

interface SettingsState extends SettingsData {
  hydrated: boolean;
  hydrate: () => void;
  setGraphics: (preset: GraphicsPreset) => void;
  setMusicVolume: (val: number) => void;
  setEnvironmentVolume: (val: number) => void;
  setSfxVolume: (val: number) => void;
  toggleMute: () => void;
  setReducedMotion: (val: boolean) => void;
  markIntroSeen: () => void;
}

function detectDefaultGraphics(): GraphicsPreset {
  if (typeof window === 'undefined') return 'medium';
  const cores = navigator.hardwareConcurrency || 4;
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 8;
  const dpr = window.devicePixelRatio || 1;
  if (cores >= 8 && mem >= 8 && dpr <= 2.5) return 'high';
  if (cores <= 4 || mem <= 4) return 'low';
  return 'medium';
}

function persistSettings(s: SettingsData) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    // Ignore storage issues
  }
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  hydrated: false,
  graphics: 'medium',
  musicVolume: 0.4,
  environmentVolume: 0.35,
  sfxVolume: 0.65,
  muted: false,
  reducedMotion: false,
  seenIntro: false,

  hydrate: () => {
    if (typeof window === 'undefined') return;
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let next: SettingsData = {
      graphics: detectDefaultGraphics(),
      musicVolume: 0.4,
      environmentVolume: 0.35,
      sfxVolume: 0.65,
      muted: false,
      reducedMotion: prefersReduced,
      seenIntro: false,
    };
    try {
      const raw = window.localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SettingsData>;
        next = {
          graphics:
            parsed.graphics === 'low' ||
            parsed.graphics === 'medium' ||
            parsed.graphics === 'high'
              ? parsed.graphics
              : next.graphics,
          musicVolume:
            typeof parsed.musicVolume === 'number' ? parsed.musicVolume : next.musicVolume,
          environmentVolume:
            typeof parsed.environmentVolume === 'number'
              ? parsed.environmentVolume
              : next.environmentVolume,
          sfxVolume: typeof parsed.sfxVolume === 'number' ? parsed.sfxVolume : next.sfxVolume,
          muted: typeof parsed.muted === 'boolean' ? parsed.muted : next.muted,
          reducedMotion:
            typeof parsed.reducedMotion === 'boolean'
              ? parsed.reducedMotion
              : next.reducedMotion,
          seenIntro: typeof parsed.seenIntro === 'boolean' ? parsed.seenIntro : false,
        };
      }
    } catch {
      // Fallback to defaults
    }
    soundEngine.setVolumes(
      next.musicVolume,
      next.environmentVolume,
      next.sfxVolume,
      next.muted
    );
    set({ ...next, hydrated: true });
  },

  setGraphics: (graphics) => {
    const s = get();
    const next: SettingsData = {
      graphics,
      musicVolume: s.musicVolume,
      environmentVolume: s.environmentVolume,
      sfxVolume: s.sfxVolume,
      muted: s.muted,
      reducedMotion: s.reducedMotion,
      seenIntro: s.seenIntro,
    };
    persistSettings(next);
    set({ graphics });
  },

  setMusicVolume: (musicVolume) => {
    const s = get();
    const next = { ...s, musicVolume };
    soundEngine.setVolumes(musicVolume, s.environmentVolume, s.sfxVolume, s.muted);
    persistSettings(next);
    set({ musicVolume });
  },

  setEnvironmentVolume: (environmentVolume) => {
    const s = get();
    const next = { ...s, environmentVolume };
    soundEngine.setVolumes(s.musicVolume, environmentVolume, s.sfxVolume, s.muted);
    persistSettings(next);
    set({ environmentVolume });
  },

  setSfxVolume: (sfxVolume) => {
    const s = get();
    const next = { ...s, sfxVolume };
    soundEngine.setVolumes(s.musicVolume, s.environmentVolume, sfxVolume, s.muted);
    persistSettings(next);
    set({ sfxVolume });
  },

  toggleMute: () => {
    const s = get();
    const muted = !s.muted;
    const next = { ...s, muted };
    soundEngine.setVolumes(s.musicVolume, s.environmentVolume, s.sfxVolume, muted);
    persistSettings(next);
    set({ muted });
  },

  setReducedMotion: (reducedMotion) => {
    const s = get();
    persistSettings({ ...s, reducedMotion });
    set({ reducedMotion });
  },

  markIntroSeen: () => {
    const s = get();
    persistSettings({ ...s, seenIntro: true });
    set({ seenIntro: true });
  },
}));
