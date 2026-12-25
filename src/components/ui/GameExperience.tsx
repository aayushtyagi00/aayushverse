'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { AlertTriangle, Briefcase, FileText } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { OpeningSequence } from '@/components/ui/OpeningSequence';
import { CharacterSelectUI } from '@/components/character/CharacterSelectUI';
import { GameHud } from '@/components/hud/GameHud';
import { ModalPanels } from '@/components/menus/ModalPanels';
import { PROFILE } from '@/data/profile';

const AayushverseCanvas = dynamic(
  () => import('@/game/engine/AayushverseCanvas').then((m) => m.AayushverseCanvas),
  { ssr: false }
);

export function GameExperience() {
  const hydrateGame = useGameStore((s) => s.hydrate);
  const hydrateSettings = useSettingsStore((s) => s.hydrate);
  const webglError = useGameStore((s) => s.webglError);

  useEffect(() => {
    hydrateSettings();
    hydrateGame();
  }, [hydrateGame, hydrateSettings]);

  if (webglError) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-obsidian-950 px-6 py-16 text-center">
        <div className="hud-panel max-w-lg rounded-2xl p-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/10 text-amber-300">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-aether-cyan">
            {PROFILE.worldName} · FALLBACK MODE
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white">3D WebGL Renderer Unavailable</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{webglError}</p>
          <p className="mt-2 text-xs text-slate-400">
            All projects, certifications, skills, resume, and contact options are available in the
            fast Quick Portfolio experience.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="https://new.aayushtyagi.live/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-aether-cyan px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-sky-300"
            >
              <Briefcase className="h-4 w-4" />
              Open Quick Portfolio ↗
            </a>
            <Link
              href="/resume"
              className="flex items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:border-white/50"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-obsidian-950">
      <AayushverseCanvas />
      <OpeningSequence />
      <CharacterSelectUI />
      <GameHud />
      <ModalPanels />
    </main>
  );
}
