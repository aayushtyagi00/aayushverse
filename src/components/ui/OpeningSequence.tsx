'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Volume2, VolumeX, FastForward, Sparkles, ArrowRight, FileText } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { PROFILE } from '@/data/profile';
import { soundEngine } from '@/game/audio/soundEngine';

export function OpeningSequence() {
  const phase = useGameStore((s) => s.phase);
  const setPhase = useGameStore((s) => s.setPhase);
  const muted = useSettingsStore((s) => s.muted);
  const toggleMute = useSettingsStore((s) => s.toggleMute);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const setReducedMotion = useSettingsStore((s) => s.setReducedMotion);
  const seenIntro = useSettingsStore((s) => s.seenIntro);
  const markIntroSeen = useSettingsStore((s) => s.markIntroSeen);

  const [step, setStep] = useState(0); // 0=init, 1=logo, 2=world reveal
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (phase !== 'loading' && phase !== 'intro') return;

    const pTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(pTimer);
          return 100;
        }
        return Math.min(100, prev + (prev < 70 ? 18 : 9));
      });
    }, 110);

    const t1 = setTimeout(() => {
      setPhase('intro');
      setStep(1);
    }, 650);

    const t2 = setTimeout(() => {
      setStep(2);
    }, reducedMotion ? 1000 : 2100);

    return () => {
      clearInterval(pTimer);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [phase, reducedMotion, setPhase]);

  const enterCharacterSelect = () => {
    soundEngine.unlock();
    soundEngine.playUiClick();
    markIntroSeen();
    setPhase('character-select');
  };

  const quickSpawn = () => {
    soundEngine.unlock();
    soundEngine.playPortalTravel();
    markIntroSeen();
    setPhase('playing');
  };

  if (phase !== 'loading' && phase !== 'intro') return null;

  return (
    <div
      className={`fixed inset-0 z-40 flex flex-col justify-between transition-all duration-1000 ${
        step < 2
          ? 'bg-[#050910]'
          : 'bg-gradient-to-t from-[#050910]/90 via-[#050910]/35 to-[#050910]/70'
      }`}
    >
      {/* Top Bar Controls */}
      <div className="flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-aether-cyan/40 bg-aether-cyan/10 font-mono text-xs font-bold text-aether-cyan">
            AT
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-300">
              {PROFILE.worldName}
            </p>
            <p className="font-mono text-[10px] tracking-[0.18em] text-slate-500">
              PORTFOLIO V3 · 3D FRONTIER
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              toggleMute();
            }}
            className="hud-pill flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-aether-cyan/50 hover:text-white"
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            {muted ? 'MUTED' : 'SOUND'}
          </button>
          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            className={`hud-pill rounded-lg px-3 py-1.5 font-mono text-[11px] transition ${
              reducedMotion
                ? 'border-aether-lime/50 text-aether-lime'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {reducedMotion ? 'REDUCED MOTION' : 'MOTION ON'}
          </button>
          <button
            type="button"
            onClick={enterCharacterSelect}
            className="hud-pill flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] text-slate-200 transition hover:border-aether-cyan/60 hover:text-white"
          >
            <FastForward className="h-3.5 w-3.5" />
            SKIP INTRO
          </button>
        </div>
      </div>

      {/* Center Cinematic Title */}
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        {step === 0 && (
          <div className="space-y-4">
            <p className="font-mono text-xs tracking-[0.35em] text-aether-cyan">
              INITIALIZING AAYUSHVERSE...
            </p>
            <div className="mx-auto h-1 w-56 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full bg-gradient-to-r from-aether-cyan to-aether-lime transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="font-mono text-[11px] text-slate-500">
              LOADING NEXUS SHADERS & PHYSICS · {progress}%
            </p>
          </div>
        )}

        {step >= 1 && (
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-aether-cyan/30 bg-aether-cyan/10 px-4 py-1 font-mono text-[11px] tracking-[0.22em] text-aether-cyan">
              <Sparkles className="h-3.5 w-3.5" />
              {step === 1 ? 'INITIALIZING AAYUSHVERSE' : PROFILE.worldSubtitle}
            </div>
            <h1 className="text-5xl font-bold tracking-[0.14em] text-white sm:text-7xl drop-shadow-[0_4px_28px_rgba(56,189,248,0.35)]">
              {PROFILE.worldName}
            </h1>
            <p className="max-w-xl text-sm tracking-wide text-slate-300 sm:text-base">
              {PROFILE.tagline} — An interactive 3D world showcasing the projects, AI explorations,
              technical labs, and milestones of <span className="text-white">{PROFILE.name}</span>.
            </p>

            {step >= 2 && (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={enterCharacterSelect}
                  className="group flex items-center gap-2 rounded-xl border border-aether-cyan/60 bg-aether-cyan px-6 py-3 text-sm font-semibold tracking-wide text-slate-950 shadow-[0_0_32px_rgba(56,189,248,0.4)] transition hover:bg-sky-300"
                >
                  SELECT CHARACTER & ENTER
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </button>
                {seenIntro && (
                  <button
                    type="button"
                    onClick={quickSpawn}
                    className="hud-pill rounded-xl px-5 py-3 text-sm font-medium text-white transition hover:border-aether-lime/60 hover:text-aether-lime"
                  >
                    CONTINUE TO HUB
                  </button>
                )}
                <a
                  href="https://new.aayushtyagi.live/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hud-pill flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-white/40 hover:text-white"
                >
                  <FileText className="h-4 w-4" />
                  QUICK PORTFOLIO ↗
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Footer Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5 font-mono text-[11px] text-slate-400 sm:px-10">
        <span>{PROFILE.degree} · {PROFILE.university}</span>
        <div className="flex items-center gap-4">
          <Link href="/resume" className="hover:text-aether-lime">
            RESUME ↗
          </Link>
          <span>6 EXPLORABLE DISTRICTS</span>
        </div>
      </div>
    </div>
  );
}
