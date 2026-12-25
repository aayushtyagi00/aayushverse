'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  MapPin,
  FileText,
  Volume2,
  VolumeX,
  Sliders,
  Sparkles,
  RotateCcw,
  Briefcase,
  Award,
  GraduationCap,
} from 'lucide-react';
import { useGameStore, getMissionProgress } from '@/stores/gameStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { SKILL_LAB_MAP } from '@/data/skills';
import { PROJECT_MAP } from '@/data/projects';
import { CERT_MAP } from '@/data/certifications';
import { EDUCATION_TIMELINE } from '@/data/education';
import { DISTRICT_LIST } from '@/data/districts';
import { MISSIONS, COLLECTIBLES } from '@/data/missions';
import { SOCIAL_LINKS } from '@/data/social-links';
import { PROFILE } from '@/data/profile';
import type { GraphicsPreset } from '@/types/game';
import {
  CampusBiteSlotSimulator,
  MemoryCitationDemo,
  ResQRouteWeightSimulator,
} from '@/components/ui/ProjectMiniDemos';
import { AiLabDemoView } from '@/components/ui/AiLabDemos';
import { ContactForm } from '@/components/ui/ContactForm';

export function ModalPanels() {
  const activePanel = useGameStore((s) => s.activePanel);
  const closePanel = useGameStore((s) => s.closePanel);
  const district = useGameStore((s) => s.district);
  const travelToDistrict = useGameStore((s) => s.travelToDistrict);
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const visitedDistricts = useGameStore((s) => s.visitedDistricts);
  const inspectedLabs = useGameStore((s) => s.inspectedLabs);
  const inspectedProjects = useGameStore((s) => s.inspectedProjects);
  const inspectedAiDemos = useGameStore((s) => s.inspectedAiDemos);
  const inspectedCerts = useGameStore((s) => s.inspectedCerts);
  const hubMapInspected = useGameStore((s) => s.hubMapInspected);
  const collectedFragments = useGameStore((s) => s.collectedFragments);
  const completedMissionIds = useGameStore((s) => s.completedMissionIds);
  const resetProgress = useGameStore((s) => s.resetProgress);
  const setPhase = useGameStore((s) => s.setPhase);

  const graphics = useSettingsStore((s) => s.graphics);
  const setGraphics = useSettingsStore((s) => s.setGraphics);
  const musicVolume = useSettingsStore((s) => s.musicVolume);
  const setMusicVolume = useSettingsStore((s) => s.setMusicVolume);
  const environmentVolume = useSettingsStore((s) => s.environmentVolume);
  const setEnvironmentVolume = useSettingsStore((s) => s.setEnvironmentVolume);
  const sfxVolume = useSettingsStore((s) => s.sfxVolume);
  const setSfxVolume = useSettingsStore((s) => s.setSfxVolume);
  const muted = useSettingsStore((s) => s.muted);
  const toggleMute = useSettingsStore((s) => s.toggleMute);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const setReducedMotion = useSettingsStore((s) => s.setReducedMotion);

  const [resumeStatus, setResumeStatus] = useState<{
    hasPdf: boolean;
    pdfUrl: string | null;
  } | null>(null);

  useEffect(() => {
    if (activePanel?.type === 'resume') {
      fetch('/api/resume-status')
        .then((r) => r.json())
        .then((d) => setResumeStatus(d))
        .catch(() => setResumeStatus({ hasPdf: false, pdfUrl: null }));
    }
  }, [activePanel]);

  if (!activePanel) return null;

  const progressSnapshot = {
    visitedDistricts,
    inspectedLabs,
    inspectedProjects,
    inspectedAiDemos,
    inspectedCerts,
    hubMapInspected,
    collectedFragments,
  };

  const renderContent = () => {
    switch (activePanel.type) {
      case 'skill-lab': {
        const lab = SKILL_LAB_MAP[activePanel.labId];
        return (
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em]" style={{ color: lab.accentColor }}>
              {lab.code}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white">{lab.buildingName}</h2>
            <p className="mt-1 text-sm text-slate-300">{lab.tagline}</p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">{lab.description}</p>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {lab.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl border border-white/10 bg-slate-950/75 p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">{skill.name}</span>
                    <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[9px] text-slate-400">
                      {skill.source}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{skill.role}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-1.5 rounded-xl border border-white/10 bg-white/5 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Lab Notes (No Fabricated Skill Percentages)
              </p>
              {lab.highlights.map((h) => (
                <p key={h} className="text-xs text-slate-300">
                  • {h}
                </p>
              ))}
            </div>
          </div>
        );
      }

      case 'project': {
        const proj = PROJECT_MAP[activePanel.projectId];
        return (
          <div className="space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="font-mono text-[11px] font-bold tracking-[0.2em]"
                  style={{ color: proj.accentColor }}
                >
                  {proj.indexLabel} · {proj.category}
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  {proj.status}
                </span>
                {proj.tier === 'legacy-v1' && (
                  <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-200">
                    Legacy V1 Archive
                  </span>
                )}
              </div>
              <h2 className="mt-1 text-2xl font-bold text-white">{proj.title}</h2>
              <p className="text-sm text-slate-300">{proj.subtitle}</p>
            </div>

            {proj.verificationNote && (
              <div className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-xs text-amber-100">
                {proj.verificationNote}
              </div>
            )}

            {proj.images.length > 0 && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {proj.images.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    className="h-44 w-full rounded-xl border border-white/10 object-cover"
                  />
                ))}
              </div>
            )}

            <p className="text-sm leading-relaxed text-slate-200">{proj.summary}</p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-slate-950/70 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Problem Statement
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {proj.problemStatement}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950/70 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  My Contribution
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {proj.contribution}
                </p>
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Key Features
              </p>
              <ul className="mt-2 space-y-1.5">
                {proj.features.map((f) => (
                  <li key={f} className="text-xs text-slate-200">
                    • {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {proj.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>

            {proj.hasInteractiveDemo === 'campusbite-slots' && <CampusBiteSlotSimulator />}
            {proj.hasInteractiveDemo === 'resqroute-map' && <ResQRouteWeightSimulator />}
            {proj.hasInteractiveDemo === 'memory-citations' && <MemoryCitationDemo />}

            <div className="flex flex-wrap gap-3 pt-2">
              {proj.liveDemoUrl && (
                <a
                  href={proj.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-aether-cyan px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-sky-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Launch Live Demo
                </a>
              )}
              {proj.githubUrl && (
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-white/50"
                >
                  <Github className="h-3.5 w-3.5" />
                  View Source Code
                </a>
              )}
            </div>
          </div>
        );
      }

      case 'certificate': {
        const cert = CERT_MAP[activePanel.certId];
        return (
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-aether-gold">
                <Award className="mr-1.5 inline h-3.5 w-3.5" />
                {cert.type} · {cert.date}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">{cert.title}</h2>
              <p className="text-sm text-slate-300">{cert.issuer}</p>
            </div>
            <div className="overflow-hidden rounded-xl border border-aether-gold/40 bg-slate-950">
              <img
                src={cert.imageUrl}
                alt={cert.title}
                className="max-h-[420px] w-full object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-300">{cert.description}</p>
            <div className="flex flex-wrap gap-3">
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-aether-gold px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
                >
                  Verify Credential
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={cert.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-white/50"
              >
                Open Full Image
              </a>
            </div>
          </div>
        );
      }

      case 'education': {
        return (
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-aether-gold">
                <GraduationCap className="mr-1.5 inline h-3.5 w-3.5" />
                IDENTITY & TIMELINE
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">{PROFILE.name}</h2>
              <p className="text-sm text-slate-300">
                {PROFILE.degree} · {PROFILE.university}
              </p>
            </div>
            <div className="space-y-2 rounded-xl border border-white/10 bg-slate-950/70 p-4 text-sm leading-relaxed text-slate-300">
              {PROFILE.biography.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="space-y-3">
              {EDUCATION_TIMELINE.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-slate-950/75 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-aether-gold">
                    <span>{item.period}</span>
                    <span>{item.location}</span>
                  </div>
                  <h3 className="mt-1 text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-400">{item.institution}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.summary}</p>
                  <ul className="mt-2 space-y-1 text-xs text-slate-400">
                    {item.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                  <p className="mt-2 font-mono text-[9px] text-slate-500">{item.sourceNote}</p>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'ai-demo': {
        return <AiLabDemoView demo={activePanel.demo} />;
      }

      case 'resume': {
        return (
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-aether-lime">
              COMMUNICATION TOWER · RESUME
            </p>
            <h2 className="text-2xl font-bold text-white">Curriculum Vitae</h2>
            {resumeStatus?.hasPdf && resumeStatus.pdfUrl ? (
              <div className="space-y-3">
                <p className="text-sm text-slate-300">
                  Official PDF resume detected and ready to download.
                </p>
                <a
                  href={resumeStatus.pdfUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-lg bg-aether-lime px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-lime-300"
                >
                  <FileText className="h-4 w-4" />
                  Download Official PDF
                </a>
              </div>
            ) : (
              <div className="rounded-xl border border-amber-400/35 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-100">
                No uploaded PDF resume was found on V1 or V2 portfolios. Rather than serving a broken
                link, you can view and print/save a clean, verified CV generated directly from
                Aayush’s live portfolio data. (Drop an official PDF at{' '}
                <code className="rounded bg-black/30 px-1">
                  public/resume/Aayush_Tyagi_Resume.pdf
                </code>{' '}
                to enable direct PDF download automatically.)
              </div>
            )}
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-lg bg-aether-cyan px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
            >
              <FileText className="h-4 w-4" />
              Open Printable Resume / Save PDF
            </Link>
          </div>
        );
      }

      case 'social': {
        return (
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-aether-cyan">
                SIGNAL BEACONS · VERIFIED LINKS
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">Connect With Aayush</h2>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.id === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/75 p-4 transition hover:border-aether-cyan/60 hover:bg-white/5"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{link.label}</p>
                    <p className="font-mono text-[11px] text-slate-400">{link.handle}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-aether-cyan" />
                </a>
              ))}
            </div>
          </div>
        );
      }

      case 'contact': {
        return (
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber-400">
                TRANSMISSION CONSOLE
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">Send a Direct Message</h2>
              <p className="text-xs text-slate-400">
                Open to software engineering roles, AI/ML collaborations, and project inquiries.
              </p>
            </div>
            <ContactForm />
          </div>
        );
      }

      case 'world-map': {
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-aether-cyan">
                  INTERACTIVE WORLD MAP · FAST TRAVEL
                </p>
                <h2 className="mt-1 text-2xl font-bold text-white">AAYUSHVERSE Frontier</h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {visitedDistricts.length}/6 VISITED
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {DISTRICT_LIST.map((d) => {
                const isHere = d.id === district;
                const visited = visitedDistricts.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => travelToDistrict(d.id)}
                    className={`rounded-xl border p-4 text-left transition ${
                      isHere
                        ? 'bg-white/10'
                        : 'border-white/10 bg-slate-950/70 hover:bg-white/5'
                    }`}
                    style={{ borderColor: isHere ? d.accentColor : undefined }}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span style={{ color: d.accentColor }}>{d.code}</span>
                      <span className="flex items-center gap-1 text-slate-400">
                        {isHere ? (
                          <>
                            <MapPin className="h-3 w-3 text-white" /> CURRENT
                          </>
                        ) : visited ? (
                          <>
                            <CheckCircle2 className="h-3 w-3 text-aether-lime" /> VISITED
                          </>
                        ) : (
                          'FAST TRAVEL →'
                        )}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-bold text-white">{d.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{d.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        );
      }

      case 'missions': {
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-aether-lime">
                  OPTIONAL EXPLORATION LOG
                </p>
                <h2 className="mt-1 text-2xl font-bold text-white">Missions & Data Fragments</h2>
              </div>
              <button
                type="button"
                onClick={() => setActivePanel({ type: 'codex' })}
                className="rounded-lg border border-aether-cyan/40 bg-aether-cyan/10 px-3 py-1.5 font-mono text-[11px] text-aether-cyan hover:bg-aether-cyan/20"
              >
                <Sparkles className="mr-1 inline h-3 w-3" />
                Codex ({collectedFragments.length}/{COLLECTIBLES.length})
              </button>
            </div>
            <div className="space-y-2.5">
              {MISSIONS.map((m) => {
                const done = completedMissionIds.includes(m.id);
                const prog = getMissionProgress(m.id, progressSnapshot);
                return (
                  <div
                    key={m.id}
                    className={`rounded-xl border p-4 ${
                      done
                        ? 'border-aether-lime/50 bg-aether-lime/10'
                        : 'border-white/10 bg-slate-950/75'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className={done ? 'text-aether-lime' : 'text-aether-cyan'}>
                        {m.code}
                      </span>
                      <span className="text-slate-300">
                        {done ? 'COMPLETED ✓' : `${prog}/${m.targetCount}`}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-white">{m.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{m.description}</p>
                    {!done && m.targetDistrict && (
                      <button
                        type="button"
                        onClick={() => travelToDistrict(m.targetDistrict!)}
                        className="mt-2 font-mono text-[11px] text-aether-cyan hover:underline"
                      >
                        Fast travel to target district →
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      case 'codex': {
        return (
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-aether-cyan">
              COLLECTED FRAGMENTS ({collectedFragments.length}/{COLLECTIBLES.length})
            </p>
            <h2 className="text-2xl font-bold text-white">Discovery Codex</h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {COLLECTIBLES.map((c) => {
                const found = collectedFragments.includes(c.id);
                return (
                  <div
                    key={c.id}
                    className={`rounded-xl border p-3.5 ${
                      found
                        ? 'border-white/20 bg-slate-950/80'
                        : 'border-dashed border-slate-800 bg-slate-950/40 opacity-60'
                    }`}
                  >
                    <p className="font-mono text-[10px]" style={{ color: c.accentColor }}>
                      {found ? c.category : 'UNDISCOVERED'}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {found ? c.title : 'Hidden Data Fragment'}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {found ? c.lore : `Explore ${c.district.replace('-', ' ')} to collect.`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      case 'pause': {
        return (
          <div className="space-y-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-aether-cyan">
                SYSTEM MENU
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">Paused</h2>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <button
                type="button"
                onClick={closePanel}
                className="rounded-lg bg-aether-cyan px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-sky-300"
              >
                Resume Game
              </button>
              <a
                href="https://new.aayushtyagi.live/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-lg border border-aether-lime/50 bg-aether-lime/10 px-4 py-2.5 text-xs font-semibold text-aether-lime hover:bg-aether-lime/20"
              >
                <Briefcase className="h-3.5 w-3.5" /> Quick Portfolio ↗
              </a>
              <Link
                href="/resume"
                className="flex items-center justify-center gap-1.5 rounded-lg border border-white/20 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                <FileText className="h-3.5 w-3.5" /> Resume
              </Link>
            </div>

            {/* Graphics Presets */}
            <div className="rounded-xl border border-white/10 bg-slate-950/75 p-4">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <Sliders className="h-3.5 w-3.5" /> Graphics Quality Preset
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {(['low', 'medium', 'high'] as GraphicsPreset[]).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setGraphics(preset)}
                    className={`rounded-lg border py-2 font-mono text-xs uppercase transition ${
                      graphics === preset
                        ? 'border-aether-cyan bg-aether-cyan/20 text-white font-bold'
                        : 'border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <label className="mt-3 flex cursor-pointer items-center justify-between text-xs text-slate-300">
                <span>Reduced Motion</span>
                <input
                  type="checkbox"
                  checked={reducedMotion}
                  onChange={(e) => setReducedMotion(e.target.checked)}
                  className="h-4 w-4 accent-sky-400"
                />
              </label>
            </div>

            {/* Audio Mixer */}
            <div className="space-y-3 rounded-xl border border-white/10 bg-slate-950/75 p-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Audio Mixer
                </p>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="flex items-center gap-1 font-mono text-[10px] text-aether-cyan"
                >
                  {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  {muted ? 'UNMUTE' : 'MUTE ALL'}
                </button>
              </div>
              {[
                { label: 'Music', val: musicVolume, set: setMusicVolume },
                { label: 'Environment', val: environmentVolume, set: setEnvironmentVolume },
                { label: 'Sound Effects', val: sfxVolume, set: setSfxVolume },
              ].map((ch) => (
                <div key={ch.label} className="flex items-center gap-3">
                  <span className="w-24 text-xs text-slate-300">{ch.label}</span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={ch.val}
                    onChange={(e) => ch.set(parseFloat(e.target.value))}
                    className="flex-1 accent-sky-400"
                  />
                  <span className="w-10 text-right font-mono text-[11px] text-slate-400">
                    {Math.round(ch.val * 100)}%
                  </span>
                </div>
              ))}
            </div>

            {/* Character & Reset */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  closePanel();
                  setPhase('character-select');
                }}
                className="rounded-lg border border-white/15 px-3 py-2 font-mono text-[11px] text-slate-200 hover:border-white/40"
              >
                Switch Character
              </button>
              <button
                type="button"
                onClick={resetProgress}
                className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 font-mono text-[11px] text-slate-400 hover:border-red-400/50 hover:text-red-300"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Progress
              </button>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={closePanel}
    >
      <div
        className="hud-panel relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closePanel}
          aria-label="Close panel"
          className="absolute right-4 top-4 rounded-lg border border-white/15 bg-slate-900/80 p-1.5 text-slate-300 transition hover:border-white/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
        {renderContent()}
      </div>
    </div>
  );
}
