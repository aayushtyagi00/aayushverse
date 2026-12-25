'use client';

import React, { useEffect } from 'react';
import {
  Camera,
  Compass,
  Map as MapIcon,
  Pause,
  Sparkles,
  Target,
  Volume2,
  VolumeX,
  Briefcase,
} from 'lucide-react';
import { useGameStore, getMissionProgress } from '@/stores/gameStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { DISTRICTS, DISTRICT_LIST } from '@/data/districts';
import { MISSIONS, COLLECTIBLES } from '@/data/missions';
import { soundEngine } from '@/game/audio/soundEngine';

export function GameHud() {
  const phase = useGameStore((s) => s.phase);
  const district = useGameStore((s) => s.district);
  const isTransitioning = useGameStore((s) => s.isTransitioning);
  const transitionTarget = useGameStore((s) => s.transitionTarget);
  const cameraMode = useGameStore((s) => s.cameraMode);
  const toggleCameraMode = useGameStore((s) => s.toggleCameraMode);
  const activePanel = useGameStore((s) => s.activePanel);
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const closePanel = useGameStore((s) => s.closePanel);
  const nearby = useGameStore((s) => s.nearbyInteractable);
  const playerPosition = useGameStore((s) => s.playerPosition);
  const playerYaw = useGameStore((s) => s.playerYaw);
  const toast = useGameStore((s) => s.toast);
  const completedMissionIds = useGameStore((s) => s.completedMissionIds);
  const collectedFragments = useGameStore((s) => s.collectedFragments);
  const visitedDistricts = useGameStore((s) => s.visitedDistricts);
  const inspectedLabs = useGameStore((s) => s.inspectedLabs);
  const inspectedProjects = useGameStore((s) => s.inspectedProjects);
  const inspectedAiDemos = useGameStore((s) => s.inspectedAiDemos);
  const inspectedCerts = useGameStore((s) => s.inspectedCerts);
  const hubMapInspected = useGameStore((s) => s.hubMapInspected);

  const muted = useSettingsStore((s) => s.muted);
  const toggleMute = useSettingsStore((s) => s.toggleMute);

  // Hotkeys: ESC (pause/close), M (world map), TAB (missions)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (useGameStore.getState().phase !== 'playing') return;

      if (e.code === 'Escape') {
        e.preventDefault();
        const cur = useGameStore.getState().activePanel;
        if (cur) {
          closePanel();
        } else {
          setActivePanel({ type: 'pause' });
        }
      } else if (e.code === 'KeyM' && !e.repeat) {
        e.preventDefault();
        const cur = useGameStore.getState().activePanel;
        if (cur?.type === 'world-map') closePanel();
        else setActivePanel({ type: 'world-map' });
      } else if (e.code === 'Tab' && !e.repeat) {
        e.preventDefault();
        const cur = useGameStore.getState().activePanel;
        if (cur?.type === 'missions') closePanel();
        else setActivePanel({ type: 'missions' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closePanel, setActivePanel]);

  if (phase !== 'playing') return null;

  const meta = DISTRICTS[district];
  const progressSnapshot = {
    visitedDistricts,
    inspectedLabs,
    inspectedProjects,
    inspectedAiDemos,
    inspectedCerts,
    hubMapInspected,
    collectedFragments,
  };

  const activeMission =
    MISSIONS.find((m) => !completedMissionIds.includes(m.id)) ?? MISSIONS[MISSIONS.length - 1];
  const activeProg = getMissionProgress(activeMission.id, progressSnapshot);

  // Minimap coordinate mapping (Hub valley r=72m; other districts r=34m -> 0..100%)
  const mapRadius = district === 'central-hub' ? 72 : 34;
  const mapX = Math.max(8, Math.min(92, 50 + (playerPosition[0] / mapRadius) * 42));
  const mapZ = Math.max(8, Math.min(92, 50 + (playerPosition[2] / mapRadius) * 42));
  const headingDeg = (-playerYaw * 180) / Math.PI;

  const districtCollectibles = COLLECTIBLES.filter(
    (c) => c.district === district && !collectedFragments.includes(c.id)
  );

  return (
    <>
      {/* District Fast-Travel Transition Curtain */}
      {isTransitioning && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060a12]/95 backdrop-blur-md transition-opacity">
          <p className="font-mono text-xs tracking-[0.32em] text-aether-cyan">
            TRAVERSING FRONTIER
          </p>
          <p className="mt-2 text-2xl font-bold tracking-wider text-white">
            {transitionTarget ? DISTRICTS[transitionTarget].name : meta.name}
          </p>
          <p className="mt-1 font-mono text-xs text-slate-400">
            {transitionTarget ? DISTRICTS[transitionTarget].subtitle : ''}
          </p>
        </div>
      )}

      <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4 sm:p-5">
        {/* TOP ROW */}
        <div className="flex items-start justify-between gap-4">
          {/* Top-Left: AAYUSHVERSE Branding & Quick Actions */}
          <div className="pointer-events-auto flex flex-col gap-2">
            <div className="hud-panel flex items-center gap-3 rounded-xl px-4 py-2.5">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold text-slate-950"
                style={{ backgroundColor: meta.accentColor }}
              >
                AT
              </span>
              <div>
                <p className="text-sm font-bold tracking-[0.14em] text-white">AAYUSHVERSE</p>
                <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400">
                  {completedMissionIds.length}/{MISSIONS.length} MISSIONS · {collectedFragments.length}/
                  {COLLECTIBLES.length} FRAGMENTS
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <a
                href="https://new.aayushtyagi.live/"
                target="_blank"
                rel="noopener noreferrer"
                className="hud-pill flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[10px] font-semibold text-aether-lime transition hover:border-aether-lime/60"
              >
                <Briefcase className="h-3 w-3" />
                QUICK PORTFOLIO ↗
              </a>
              <button
                type="button"
                onClick={() => setActivePanel({ type: 'world-map' })}
                className="hud-pill flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[10px] text-slate-200 transition hover:border-aether-cyan/60 hover:text-white"
              >
                <MapIcon className="h-3 w-3" /> MAP [M]
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  toggleMute();
                }}
                className="hud-pill flex items-center rounded-lg p-1.5 text-slate-200 transition hover:border-white/40"
                aria-label="Toggle mute"
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setActivePanel({ type: 'pause' })}
                className="hud-pill flex items-center rounded-lg p-1.5 text-slate-200 transition hover:border-white/40"
                aria-label="Pause menu"
              >
                <Pause className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Top-Right: Minimap & Current District */}
          <div className="pointer-events-auto flex flex-col items-end gap-2">
            <button
              type="button"
              onClick={() => setActivePanel({ type: 'world-map' })}
              className="hud-panel group flex items-center gap-3 rounded-xl p-2.5 text-right transition hover:border-aether-cyan/50"
            >
              <div className="pr-1">
                <p className="font-mono text-[10px] tracking-[0.2em]" style={{ color: meta.accentColor }}>
                  {meta.code}
                </p>
                <p className="text-sm font-bold text-white">{meta.name}</p>
                <p className="font-mono text-[10px] text-slate-400">{meta.subtitle}</p>
              </div>
              <div className="relative h-20 w-20 overflow-hidden rounded-full border border-white/20 bg-slate-950/90">
                <div className="absolute inset-2 rounded-full border border-dashed border-white/10" />
                {/* District collectible dots */}
                {districtCollectibles.map((c) => {
                  const cx = Math.max(10, Math.min(90, 50 + (c.position[0] / mapRadius) * 42));
                  const cz = Math.max(10, Math.min(90, 50 + (c.position[2] / mapRadius) * 42));
                  return (
                    <span
                      key={c.id}
                      className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aether-lime"
                      style={{ left: `${cx}%`, top: `${cz}%` }}
                    />
                  );
                })}
                {/* Portal markers inside Central Hub */}
                {district === 'central-hub' &&
                  DISTRICT_LIST.filter((d) => d.portalPositionInHub).map((d) => {
                    const [px, , pz] = d.portalPositionInHub!;
                    const dx = 50 + (px / mapRadius) * 42;
                    const dz = 50 + (pz / mapRadius) * 42;
                    return (
                      <span
                        key={d.id}
                        className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                        style={{ left: `${dx}%`, top: `${dz}%`, backgroundColor: d.accentColor }}
                      />
                    );
                  })}
                {/* Player Arrow */}
                <span
                  className="absolute flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_0_8px_#fff]"
                  style={{
                    left: `${mapX}%`,
                    top: `${mapZ}%`,
                    transform: `translate(-50%, -50%) rotate(${headingDeg}deg)`,
                  }}
                >
                  <Compass className="h-2.5 w-2.5 text-slate-950" />
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Floating Toast Notification (sits below top bar & above avatar so it never overlaps HUD cards or player) */}
        {toast && !activePanel && (
          <div className="pointer-events-none fixed left-1/2 top-[92px] z-30 max-w-xs -translate-x-1/2 px-3">
            <div
              className="hud-panel flex items-start gap-2.5 rounded-xl px-3.5 py-2 text-left"
              style={{ borderColor: `${toast.accent ?? '#48D6CE'}66` }}
            >
              <Sparkles
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: toast.accent ?? '#38bdf8' }}
              />
              <div>
                <p className="font-mono text-xs font-bold text-white">{toast.title}</p>
                {toast.detail && (
                  <p className="mt-0.5 text-xs leading-snug text-slate-300">{toast.detail}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM ROW */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          {/* Bottom-Left: Active Mission Widget */}
          <button
            type="button"
            onClick={() => setActivePanel({ type: 'missions' })}
            className="pointer-events-auto hud-panel w-64 rounded-xl p-3.5 text-left transition hover:border-aether-cyan/50"
          >
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="flex items-center gap-1.5 text-aether-cyan">
                <Target className="h-3.5 w-3.5" />
                {activeMission.code}
              </span>
              <span className="text-slate-400">
                {activeProg}/{activeMission.targetCount}
              </span>
            </div>
            <p className="mt-1 text-xs font-bold tracking-wide text-white">{activeMission.title}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
              {activeMission.objectiveLabel}
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full bg-gradient-to-r from-aether-cyan to-aether-lime transition-all"
                style={{
                  width: `${Math.min(100, (activeProg / activeMission.targetCount) * 100)}%`,
                }}
              />
            </div>
          </button>

          {/* Bottom-Center: Interactive [ E ] Prompt */}
          <div className="flex flex-1 justify-center">
            {nearby && !activePanel && (
              <button
                type="button"
                onClick={() => nearby.onInteract()}
                className="pointer-events-auto hud-panel flex items-center gap-3 rounded-xl px-5 py-3 shadow-[0_0_28px_rgba(56,189,248,0.28)] transition hover:scale-[1.03]"
                style={{ borderColor: `${nearby.accentColor ?? '#38bdf8'}aa` }}
              >
                <span
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md font-mono text-xs font-bold text-slate-950"
                  style={{ backgroundColor: nearby.accentColor ?? '#38bdf8' }}
                >
                  E
                </span>
                <div className="text-left">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-300">
                    INTERACT
                  </p>
                  <p className="text-sm font-semibold text-white">{nearby.label}</p>
                </div>
              </button>
            )}
          </div>

          {/* Bottom-Right: Camera Mode & Controls Legend */}
          <div className="pointer-events-auto hud-panel flex flex-col items-end gap-2 rounded-xl px-4 py-3">
            <button
              type="button"
              onClick={toggleCameraMode}
              className="flex items-center gap-2 font-mono text-[11px] font-semibold text-aether-cyan transition hover:text-white"
            >
              <Camera className="h-3.5 w-3.5" />
              {cameraMode === 'third-person' ? 'THIRD-PERSON' : 'FIRST-PERSON'} [V]
            </button>
            <div className="flex flex-wrap justify-end gap-2 font-mono text-[10px] text-slate-400">
              <span>WASD Move</span>
              <span>·</span>
              <span>Shift Sprint</span>
              <span>·</span>
              <span>Space Jump</span>
              <span>·</span>
              <span>Drag Look</span>
            </div>
            <div className="flex gap-2 font-mono text-[10px] text-slate-500">
              <span>[TAB] Missions</span>
              <span>[ESC] Menu</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
