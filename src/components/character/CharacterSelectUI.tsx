'use client';

import React from 'react';
import { ArrowRight, Check, Rotate3d, FileText } from 'lucide-react';
import { CHARACTERS } from '@/data/characters';
import { useGameStore } from '@/stores/gameStore';
import { soundEngine } from '@/game/audio/soundEngine';

export function CharacterSelectUI() {
  const phase = useGameStore((s) => s.phase);
  const character = useGameStore((s) => s.character);
  const setCharacter = useGameStore((s) => s.setCharacter);
  const setPhase = useGameStore((s) => s.setPhase);
  const showToast = useGameStore((s) => s.showToast);

  if (phase !== 'character-select') return null;

  const selected = CHARACTERS.find((c) => c.id === character) || CHARACTERS[0];

  const startJourney = () => {
    soundEngine.unlock();
    soundEngine.playPortalTravel();
    setPhase('playing');
    showToast(
      'WORLD 01 · Central Hub',
      'Use WASD to move, V for camera view, E to interact, M for world map.',
      '#38bdf8'
    );
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-5 sm:p-8">
      {/* Header */}
      <div className="pointer-events-auto flex items-center justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-aether-cyan">
            STEP 01 / AVATAR SELECTION
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-wide text-white sm:text-3xl">
            Choose Your Explorer
          </h2>
        </div>

        <a
          href="https://new.aayushtyagi.live/"
          target="_blank"
          rel="noopener noreferrer"
          className="hud-pill flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-[11px] text-slate-200 transition hover:border-aether-cyan/50 hover:text-white"
        >
          <FileText className="h-3.5 w-3.5" />
          QUICK PORTFOLIO ↗
        </a>
      </div>

      {/* Bottom Interactive Dock */}
      <div className="pointer-events-auto mx-auto flex w-full max-w-6xl flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        {/* Character Cards */}
        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
          {CHARACTERS.map((char) => {
            const active = char.id === character;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => setCharacter(char.id)}
                className={`hud-panel rounded-xl p-4 text-left transition ${
                  active
                    ? 'ring-1 ring-white/50 translate-y-[-2px]'
                    : 'opacity-80 hover:opacity-100'
                }`}
                style={{
                  borderColor: active ? `${char.accentColor}cc` : undefined,
                  boxShadow: active ? `0 0 28px ${char.accentColor}30` : undefined,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: char.accentColor }}
                  />
                  {active && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white">
                      <Check className="h-3 w-3" /> SELECTED
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm font-bold tracking-wider text-white">{char.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {char.role}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {char.gearSummary.map((g) => (
                    <span
                      key={g}
                      className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Details & Start Button */}
        <div className="hud-panel flex w-full flex-col gap-3 rounded-xl p-5 lg:w-80">
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span className="flex items-center gap-1">
              <Rotate3d className="h-3.5 w-3.5 text-aether-cyan" />
              DRAG TO ROTATE
            </span>
            <span>COSMETIC ONLY</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">{selected.description}</p>
          <button
            type="button"
            onClick={startJourney}
            className="flex items-center justify-center gap-2 rounded-lg bg-aether-cyan px-5 py-3 text-sm font-bold tracking-wide text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.4)] transition hover:bg-sky-300"
          >
            START JOURNEY
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
