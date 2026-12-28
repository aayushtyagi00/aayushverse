'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, Printer, FileDown } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { VERIFIED_PROJECTS } from '@/data/projects';
import { CERTIFICATIONS } from '@/data/certifications';
import { EDUCATION_TIMELINE } from '@/data/education';
import { SOCIAL_LINKS } from '@/data/social-links';

export default function ResumePage() {
  const [hasPdf, setHasPdf] = useState(false);

  useEffect(() => {
    fetch('/api/resume-status')
      .then((r) => r.json())
      .then((d) => setHasPdf(Boolean(d.hasPdf)))
      .catch(() => setHasPdf(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 py-8 text-slate-900 print:bg-white print:py-0">
      {/* Toolbar hidden on print */}
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4">
        <div className="flex flex-wrap gap-2">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to AAYUSHVERSE
          </a>
          <a
            href="https://new.aayushtyagi.live/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Quick Portfolio ↗
          </a>
        </div>
        <div className="flex flex-wrap gap-2">
          {hasPdf && (
            <a
              href="/resume/Aayush_Tyagi_Resume.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <FileDown className="h-3.5 w-3.5" /> Download Official PDF
            </a>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500"
          >
            <Printer className="h-3.5 w-3.5" /> Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Printable Sheet */}
      <article className="mx-auto max-w-4xl space-y-6 rounded-xl bg-white p-8 shadow-lg print:rounded-none print:p-6 print:shadow-none sm:p-12">
        <header className="border-b border-slate-200 pb-5">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">{PROFILE.name}</h1>
          <p className="mt-1 text-sm font-medium text-slate-600">
            {PROFILE.role} · {PROFILE.degree} · {PROFILE.university}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
            <span>{PROFILE.location}</span>
            <a href={`mailto:${PROFILE.email}`} className="text-sky-700 underline">
              {PROFILE.email}
            </a>
            {SOCIAL_LINKS.filter((l) => l.id === 'github' || l.id === 'linkedin').map((l) => (
              <a key={l.id} href={l.url} className="text-sky-700 underline">
                {l.url.replace('https://', '')}
              </a>
            ))}
          </div>
        </header>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Summary</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{PROFILE.biography[0]}</p>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Verified Projects
          </h2>
          <div className="mt-3 space-y-4">
            {VERIFIED_PROJECTS.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">
                    {proj.title}{' '}
                    <span className="font-normal text-slate-500">— {proj.subtitle}</span>
                  </h3>
                  <span className="font-mono text-[11px] text-slate-500">
                    {proj.techStack.join(', ')}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{proj.summary}</p>
                <div className="mt-1 flex flex-wrap gap-3 text-[11px] text-sky-700">
                  {proj.githubUrl && <span>GitHub: {proj.githubUrl}</span>}
                  {proj.liveDemoUrl && <span>Live: {proj.liveDemoUrl}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1 text-xs text-slate-700">
            <p>
              <span className="font-semibold text-slate-900">Languages: </span>
              TypeScript, JavaScript, Python
            </p>
            <p>
              <span className="font-semibold text-slate-900">Frontend and backend: </span>
              React, Node.js, Tailwind CSS, Cloudflare Workers
            </p>
            <p>
              <span className="font-semibold text-slate-900">Tools and platforms: </span>
              Git, Vite, Supabase, Firebase Authentication, Firestore
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Education &amp; Timeline
          </h2>
          <div className="mt-2 space-y-2.5">
            {EDUCATION_TIMELINE.map((e) => (
              <div key={e.id} className="flex flex-wrap justify-between gap-1 text-xs">
                <div>
                  <span className="font-semibold text-slate-900">{e.institution}</span> —{' '}
                  <span className="text-slate-700">{e.title}</span>
                </div>
                <span className="text-slate-500">{e.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Certifications &amp; Hackathons
          </h2>
          <ul className="mt-2 space-y-1 text-xs text-slate-700">
            {CERTIFICATIONS.map((c) => (
              <li key={c.id}>
                <span className="font-semibold text-slate-900">{c.title}</span> — {c.issuer} (
                {c.date})
              </li>
            ))}
            <li>
              <span className="font-semibold text-slate-900">
                Ethics in the Age of Generative AI
              </span>{' '}
              — LinkedIn Learning (Oct&apos; 2026)
            </li>
          </ul>
        </section>
      </article>
    </div>
  );
}
