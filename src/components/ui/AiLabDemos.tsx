'use client';

import React, { useState } from 'react';
import { Sparkles, Network, Play, Cpu, Bot } from 'lucide-react';

export function AiLabDemoView({
  demo,
}: {
  demo: 'neural' | 'knowledge-graph' | 'attention' | 'agents';
}) {
  const [pulseStep, setPulseStep] = useState(0);
  const [activeNode, setActiveNode] = useState<string>('Gemini API');
  const [selectedToken, setSelectedToken] = useState<number>(1);
  const [debateRound, setDebateRound] = useState<number>(0);

  const disclaimer = (
    <div className="mb-4 flex items-center gap-2 rounded-lg border border-aether-violet/30 bg-aether-violet/10 px-3 py-2 font-mono text-[10px] text-violet-200">
      <Sparkles className="h-3.5 w-3.5 shrink-0" />
      Client-side educational visualization — no live external LLM inference is executed here.
    </div>
  );

  if (demo === 'neural') {
    const layers = ['Input (3)', 'Hidden 1 (4)', 'Hidden 2 (4)', 'Output (2)'];
    const counts = [3, 4, 4, 2];
    return (
      <div>
        {disclaimer}
        <h3 className="text-xl font-bold text-white">Neural Network Forward-Pass Visualizer</h3>
        <p className="mt-1 text-xs text-slate-400">
          Step through a simplified multi-layer signal propagation wave.
        </p>
        <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/80 p-5">
          {layers.map((label, li) => (
            <div key={label} className="flex flex-1 flex-col items-center gap-3">
              <div className="flex flex-col items-center gap-2.5">
                {Array.from({ length: counts[li] }).map((_, ni) => {
                  const active = pulseStep >= li;
                  const exact = pulseStep === li;
                  return (
                    <div
                      key={ni}
                      className={`h-7 w-7 rounded-full border transition-all duration-300 ${
                        exact
                          ? 'scale-110 border-aether-cyan bg-aether-cyan shadow-[0_0_16px_#38bdf8]'
                          : active
                          ? 'border-aether-violet bg-aether-violet/50'
                          : 'border-slate-700 bg-slate-900'
                      }`}
                    />
                  );
                })}
              </div>
              <span className="font-mono text-[10px] text-slate-400">{label}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPulseStep((s) => (s + 1) % 4)}
            className="flex items-center gap-2 rounded-lg bg-aether-violet px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-400"
          >
            <Play className="h-3.5 w-3.5" />
            Advance Layer ({pulseStep + 1}/4)
          </button>
          <button
            type="button"
            onClick={() => setPulseStep(0)}
            className="rounded-lg border border-slate-700 px-3 py-2 font-mono text-xs text-slate-300 hover:text-white"
          >
            Reset
          </button>
        </div>
      </div>
    );
  }

  if (demo === 'knowledge-graph') {
    const graph: Record<string, { role: string; links: string[]; color: string }> = {
      'Gemini API': {
        role: 'Multimodal reasoning, text extraction & planning',
        links: ['Memory AI', 'ResQRoute'],
        color: '#38bdf8',
      },
      'Memory AI': {
        role: 'Searchable second brain with grounded source citations',
        links: ['Gemini API', 'Supabase', 'React'],
        color: '#d5f76a',
      },
      ResQRoute: {
        role: 'Weighted emergency evacuation planning prototype',
        links: ['Gemini API', 'React'],
        color: '#22d3ee',
      },
      CampusBite: {
        role: 'Scheduled food ordering & pickup platform for LPU',
        links: ['Next.js', 'Supabase'],
        color: '#d5f76a',
      },
      'Aurel Hotels': {
        role: 'Hotel booking & staff operations across 12 cities',
        links: ['React', 'Firebase'],
        color: '#d4b072',
      },
      Supabase: {
        role: 'Postgres persistence & real-time storage',
        links: ['Memory AI', 'CampusBite'],
        color: '#34d399',
      },
      Firebase: {
        role: 'Auth & Firestore backing transactional hotel bookings',
        links: ['Aurel Hotels'],
        color: '#f59e0b',
      },
      'Next.js': {
        role: 'Full-stack React framework powering CampusBite',
        links: ['CampusBite', 'React'],
        color: '#e2e8f0',
      },
      React: {
        role: 'Interactive UI layer powering web projects',
        links: ['Memory AI', 'ResQRoute', 'Aurel Hotels', 'Next.js'],
        color: '#60a5fa',
      },
    };
    const active = graph[activeNode];

    return (
      <div>
        {disclaimer}
        <h3 className="flex items-center gap-2 text-xl font-bold text-white">
          <Network className="h-5 w-5 text-aether-cyan" /> Interactive AI Knowledge Graph
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          Select any node to explore real connections between Aayush’s verified AI tools and projects.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {Object.entries(graph).map(([name, meta]) => {
            const isActive = name === activeNode;
            const isLinked = active.links.includes(name);
            return (
              <button
                key={name}
                type="button"
                onClick={() => setActiveNode(name)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                  isActive
                    ? 'scale-105 text-slate-950 font-bold'
                    : isLinked
                    ? 'border-aether-cyan/70 bg-aether-cyan/15 text-white'
                    : 'border-slate-700 bg-slate-900/70 text-slate-400 hover:text-white'
                }`}
                style={
                  isActive
                    ? { backgroundColor: meta.color, borderColor: meta.color }
                    : undefined
                }
              >
                {name}
              </button>
            );
          })}
        </div>
        <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/80 p-4">
          <p className="font-mono text-xs uppercase tracking-wider" style={{ color: active.color }}>
            SELECTED NODE · {activeNode}
          </p>
          <p className="mt-1 text-sm text-slate-200">{active.role}</p>
          <p className="mt-3 font-mono text-[11px] text-slate-400">
            Connected to:{' '}
            <span className="text-white">{active.links.join(' · ')}</span>
          </p>
        </div>
      </div>
    );
  }

  if (demo === 'attention') {
    const tokens = ['Grounded', 'answers', 'cite', 'source', 'notes'];
    const weights = [
      [0.42, 0.25, 0.14, 0.12, 0.07],
      [0.31, 0.34, 0.16, 0.11, 0.08],
      [0.12, 0.18, 0.25, 0.24, 0.21],
      [0.19, 0.09, 0.23, 0.31, 0.18],
      [0.11, 0.14, 0.22, 0.26, 0.27],
    ];
    const row = weights[selectedToken];

    return (
      <div>
        {disclaimer}
        <h3 className="flex items-center gap-2 text-xl font-bold text-white">
          <Cpu className="h-5 w-5 text-aether-lime" /> Token Self-Attention Concept
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          Illustrative weights showing how a token attends to surrounding context tokens.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tokens.map((tok, i) => (
            <button
              key={tok}
              type="button"
              onClick={() => setSelectedToken(i)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                selectedToken === i
                  ? 'border-aether-lime bg-aether-lime/20 text-aether-lime font-bold'
                  : 'border-slate-700 text-slate-300'
              }`}
            >
              “{tok}”
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-slate-950/80 p-4">
          {tokens.map((tok, i) => (
            <div key={tok} className="flex items-center gap-3">
              <span className="w-20 font-mono text-xs text-slate-300">{tok}</span>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-aether-cyan to-aether-lime transition-all duration-300"
                  style={{ width: `${Math.round(row[i] * 100 * 2.1)}%` }}
                />
              </div>
              <span className="w-10 text-right font-mono text-[11px] text-slate-400">
                {row[i].toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Multi-Agent Debate Ring
  const rounds = [
    {
      role: 'Planner Agent',
      accent: '#38bdf8',
      msg: 'Decompose the user goal into verified constraints, data sources, and evaluation checks.',
    },
    {
      role: 'Research Agent',
      accent: '#a78bfa',
      msg: 'Gather relevant context, cite primary artifacts, and flag missing information explicitly.',
    },
    {
      role: 'Critic / Risk Agent',
      accent: '#f59e0b',
      msg: 'Challenge assumptions, surface edge cases, and reject unsupported statistics.',
    },
    {
      role: 'Synthesizer Agent',
      accent: '#d5f76a',
      msg: 'Combine validated viewpoints into a concise, transparent recommendation.',
    },
  ];

  return (
    <div>
      {disclaimer}
      <h3 className="flex items-center gap-2 text-xl font-bold text-white">
        <Bot className="h-5 w-5 text-amber-400" /> Multi-Agent Debate Ring
      </h3>
      <p className="mt-1 text-xs text-slate-400">
        Conceptual illustration inspired by Aayush’s interest in autonomous multi-agent orchestration.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {rounds.map((r, i) => {
          const active = i === debateRound;
          return (
            <button
              key={r.role}
              type="button"
              onClick={() => setDebateRound(i)}
              className={`rounded-xl border p-3.5 text-left transition ${
                active ? 'bg-white/10' : 'border-white/10 bg-slate-950/60 opacity-75 hover:opacity-100'
              }`}
              style={{ borderColor: active ? r.accent : undefined }}
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: r.accent }}>
                STEP 0{i + 1} · {r.role}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{r.msg}</p>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => setDebateRound((d) => (d + 1) % rounds.length)}
        className="mt-4 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
      >
        Next Agent Turn →
      </button>
    </div>
  );
}
