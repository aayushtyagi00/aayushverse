'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  ExternalLink,
  FileText,
  Gamepad2,
  Github,
  GraduationCap,
  Layers,
  X,
} from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { SKILL_LABS } from '@/data/skills';
import { LEGACY_V1_PROJECTS, VERIFIED_PROJECTS } from '@/data/projects';
import { CERTIFICATIONS } from '@/data/certifications';
import { EDUCATION_TIMELINE } from '@/data/education';
import { SOCIAL_LINKS } from '@/data/social-links';
import type { CertificationEntry } from '@/types/game';
import {
  CampusBiteSlotSimulator,
  MemoryCitationDemo,
  ResQRouteWeightSimulator,
} from '@/components/ui/ProjectMiniDemos';
import { ContactForm } from '@/components/ui/ContactForm';

export default function QuickPortfolioPage() {
  const [filter, setFilter] = useState<'ALL' | 'AI & ML' | 'Full-Stack'>('ALL');
  const [activeCert, setActiveCert] = useState<CertificationEntry | null>(null);

  const visibleProjects = VERIFIED_PROJECTS.filter((p) => {
    if (filter === 'ALL') return true;
    return p.category === filter;
  });

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070b12]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-aether-cyan font-mono text-xs font-bold text-slate-950">
              AT
            </span>
            <div>
              <p className="text-sm font-bold tracking-wider text-white">{PROFILE.name}</p>
              <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400">
                QUICK PORTFOLIO · RECRUITER MODE
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/resume"
              className="flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-mono text-[11px] text-slate-200 hover:border-aether-lime/50 hover:text-aether-lime"
            >
              <FileText className="h-3.5 w-3.5" /> Resume
            </Link>
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-lg bg-aether-cyan px-3.5 py-1.5 font-mono text-[11px] font-bold text-slate-950 hover:bg-sky-300"
            >
              <Gamepad2 className="h-3.5 w-3.5" /> Launch 3D World
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-20 px-5 py-14">
        {/* Hero */}
        <section className="space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to AAYUSHVERSE 3D Game
          </Link>
          <div className="inline-flex items-center gap-2 rounded-full border border-aether-lime/30 bg-aether-lime/10 px-3.5 py-1 font-mono text-[11px] text-aether-lime">
            {PROFILE.statusLabel} · {PROFILE.statusDomains}
          </div>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-6xl">
            Ideas into <span className="text-aether-lime">intelligence.</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300">
            {PROFILE.shortIntro} {PROFILE.biography[0]}
          </p>
          <div className="flex flex-wrap gap-3">
            {SOCIAL_LINKS.filter((l) => l.id !== 'github-repos').map((link) => (
              <a
                key={link.id}
                href={link.url}
                target={link.id === 'email' ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-aether-cyan/60 hover:text-white"
              >
                {link.label}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </section>

        {/* Verified V2 Projects */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-aether-lime">
                01 / VERIFIED PROJECTS (V2)
              </p>
              <h2 className="mt-1 text-3xl font-bold text-white">Selected Engineering Work</h2>
            </div>
            <div className="flex gap-2">
              {(['ALL', 'AI & ML', 'Full-Stack'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs transition ${
                    filter === tab
                      ? 'border-aether-lime bg-aether-lime/15 text-aether-lime font-bold'
                      : 'border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {visibleProjects.map((proj) => (
              <article
                key={proj.id}
                className="hud-panel flex flex-col justify-between gap-4 rounded-2xl p-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono text-xs font-bold tracking-wider"
                      style={{ color: proj.accentColor }}
                    >
                      {proj.indexLabel} · {proj.category}
                    </span>
                    <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                      {proj.status}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{proj.title}</h3>
                  <p className="text-xs font-medium text-slate-400">{proj.subtitle}</p>
                  {proj.images.length > 0 && (
                    <div className="grid grid-cols-2 gap-2.5">
                      {proj.images.map((img) => (
                        <img
                          key={img.src}
                          src={img.src}
                          alt={img.alt}
                          className="h-32 w-full rounded-lg border border-white/10 object-cover"
                        />
                      ))}
                    </div>
                  )}
                  <p className="text-sm leading-relaxed text-slate-300">{proj.summary}</p>
                  <ul className="space-y-1 text-xs text-slate-400">
                    {proj.features.map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {proj.hasInteractiveDemo === 'campusbite-slots' && (
                    <div className="pt-2">
                      <CampusBiteSlotSimulator />
                    </div>
                  )}
                  {proj.hasInteractiveDemo === 'resqroute-map' && (
                    <div className="pt-2">
                      <ResQRouteWeightSimulator />
                    </div>
                  )}
                  {proj.hasInteractiveDemo === 'memory-citations' && (
                    <div className="pt-2">
                      <MemoryCitationDemo />
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {proj.liveDemoUrl && (
                    <a
                      href={proj.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-lg bg-aether-cyan px-4 py-2 text-xs font-bold text-slate-950 hover:bg-sky-300"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-white/50"
                    >
                      <Github className="h-3.5 w-3.5" /> Source Code
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Legacy V1 Archive */}
          <div className="rounded-2xl border border-amber-400/25 bg-slate-950/60 p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300">
              Legacy V1 Archive · Links Pending Verification
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Recovered from www.aayushtyagi.live (V1). Original links pointed to placeholders, so no
              unverified URLs or statistics are shown.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {LEGACY_V1_PROJECTS.map((p) => (
                <div key={p.id} className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                  <p className="text-sm font-bold text-white">{p.title}</p>
                  <p className="mt-1 text-[11px] text-slate-400">{p.subtitle}</p>
                  <p className="mt-2 font-mono text-[10px] text-slate-500">
                    {p.techStack.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-aether-cyan">
              02 / TECHNICAL TOOLKIT
            </p>
            <h2 className="mt-1 flex items-center gap-2 text-3xl font-bold text-white">
              <Layers className="h-6 w-6 text-aether-cyan" /> Stack & Domains
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {SKILL_LABS.map((lab) => (
              <div key={lab.id} className="hud-panel rounded-2xl p-6">
                <p className="font-mono text-[10px] tracking-[0.2em]" style={{ color: lab.accentColor }}>
                  {lab.code}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">{lab.buildingName}</h3>
                <p className="mt-1 text-xs text-slate-400">{lab.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {lab.skills.map((s) => (
                    <span
                      key={s.name}
                      className="rounded-lg border border-white/15 bg-slate-950/75 px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-aether-gold">
              03 / VERIFIED CREDENTIALS
            </p>
            <h2 className="mt-1 flex items-center gap-2 text-3xl font-bold text-white">
              <Award className="h-6 w-6 text-aether-gold" /> Certifications & Hackathons
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="hud-panel flex flex-col justify-between gap-4 rounded-2xl p-5"
              >
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="block w-full overflow-hidden rounded-xl border border-aether-gold/30 bg-slate-950"
                  >
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="h-44 w-full object-cover transition hover:scale-[1.02]"
                    />
                  </button>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-aether-gold">
                    {cert.issuer} · {cert.date}
                  </p>
                  <h3 className="text-lg font-bold text-white">{cert.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-300">{cert.description}</p>
                </div>
                <div className="flex gap-2">
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-aether-gold px-3.5 py-1.5 text-xs font-bold text-slate-950"
                    >
                      Verify <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="rounded-lg border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    Zoom
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Timeline */}
        <section id="education" className="space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-aether-gold">
              04 / JOURNEY & ACADEMICS
            </p>
            <h2 className="mt-1 flex items-center gap-2 text-3xl font-bold text-white">
              <GraduationCap className="h-6 w-6 text-aether-gold" /> Education Timeline
            </h2>
          </div>
          <div className="space-y-4">
            {EDUCATION_TIMELINE.map((item) => (
              <div key={item.id} className="hud-panel rounded-2xl p-6">
                <div className="flex flex-wrap justify-between gap-2 font-mono text-xs text-aether-gold">
                  <span>{item.period}</span>
                  <span>{item.location}</span>
                </div>
                <h3 className="mt-1 text-xl font-bold text-white">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.institution}</p>
                <p className="mt-2 text-sm text-slate-300">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="space-y-6 pb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400">
              05 / DIRECT CONTACT
            </p>
            <h2 className="mt-1 text-3xl font-bold text-white">Let’s Build Something Great</h2>
          </div>
          <div className="hud-panel max-w-2xl rounded-2xl p-6">
            <ContactForm />
          </div>
        </section>
      </main>

      {/* Certificate Zoom Lightbox */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="hud-panel relative max-w-3xl rounded-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCert(null)}
              className="absolute right-3 top-3 rounded-lg bg-slate-900/90 p-1.5 text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={activeCert.imageUrl}
              alt={activeCert.title}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
            <p className="mt-3 text-center text-sm font-semibold text-white">
              {activeCert.title} — {activeCert.issuer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
