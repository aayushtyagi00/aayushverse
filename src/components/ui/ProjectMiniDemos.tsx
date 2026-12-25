'use client';

import React, { useState } from 'react';
import { Clock, CheckCircle2, MapPin, ShieldAlert, FileText } from 'lucide-react';

export function CampusBiteSlotSimulator() {
  const [selected, setSelected] = useState('12:45 PM');
  const [ticket, setTicket] = useState<string | null>(null);

  const slots = [
    { time: '12:30 PM', spots: 0, label: 'Full' },
    { time: '12:45 PM', spots: 2, label: '2 spots' },
    { time: '1:00 PM', spots: 5, label: '5 spots' },
  ];

  const handleCreate = () => {
    const slot = slots.find((s) => s.time === selected);
    if (!slot || slot.spots === 0) return;
    setTicket(`CB-${Math.floor(1000 + Math.random() * 9000)} · ${slot.time} pickup window`);
  };

  return (
    <div className="rounded-xl border border-aether-lime/30 bg-slate-950/80 p-4">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-aether-lime">
          Interactive Simulation · Pickup Windows
        </p>
        <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[9px] text-slate-400">
          CLIENT DEMO
        </span>
      </div>
      <p className="mt-2 text-xs text-slate-300">
        Try choosing a campus stall pickup slot inspired by CampusBite’s scheduled capacity flow:
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {slots.map((s) => {
          const disabled = s.spots === 0;
          const active = selected === s.time;
          return (
            <button
              key={s.time}
              type="button"
              disabled={disabled}
              onClick={() => {
                setSelected(s.time);
                setTicket(null);
              }}
              className={`rounded-lg border p-2.5 text-left transition ${
                disabled
                  ? 'cursor-not-allowed border-slate-800 bg-slate-900/50 text-slate-600'
                  : active
                  ? 'border-aether-lime bg-aether-lime/15 text-white'
                  : 'border-slate-700 bg-slate-900/80 text-slate-300 hover:border-slate-500'
              }`}
            >
              <div className="flex items-center gap-1 font-mono text-xs font-semibold">
                <Clock className="h-3 w-3" /> {s.time}
              </div>
              <p className="mt-1 font-mono text-[10px] opacity-80">{s.label}</p>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={handleCreate}
        className="mt-3 w-full rounded-lg bg-aether-lime px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-lime-300"
      >
        Create sample ticket
      </button>
      {ticket && (
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-aether-lime/40 bg-aether-lime/10 px-3 py-2 font-mono text-xs text-aether-lime">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Sample Ticket Issued: {ticket}
        </div>
      )}
    </div>
  );
}

export function ResQRouteWeightSimulator() {
  const [hazard, setHazard] = useState(true);
  const [accessible, setAccessible] = useState(true);

  const routes = [
    {
      name: 'Route A · Main Boulevard',
      baseDist: 1.2,
      score: 100 - (hazard ? 58 : 0) - (accessible ? 6 : 0),
      note: hazard ? 'Blocked by simulated hazard zone' : 'Shortest direct corridor',
    },
    {
      name: 'Route B · Elevated Footbridge',
      baseDist: 1.6,
      score: 92 - (accessible ? 48 : 0),
      note: accessible ? 'Stairs penalty for accessibility need' : 'Clear elevated path',
    },
    {
      name: 'Route C · Parkland Greenbelt',
      baseDist: 1.9,
      score: 88,
      note: 'Step-free shelter access away from hazard',
    },
  ].sort((a, b) => b.score - a.score);

  return (
    <div className="rounded-xl border border-aether-cyan/30 bg-slate-950/80 p-4">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-aether-cyan">
          Interactive Simulation · Weighted Evacuation Ranking
        </p>
        <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[9px] text-slate-400">
          CLIENT DEMO
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setHazard((v) => !v)}
          className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] transition ${
            hazard
              ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
              : 'border-slate-700 text-slate-400'
          }`}
        >
          <ShieldAlert className="h-3.5 w-3.5" />
          Simulated Hazard: {hazard ? 'ON' : 'OFF'}
        </button>
        <button
          type="button"
          onClick={() => setAccessible((v) => !v)}
          className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] transition ${
            accessible
              ? 'border-aether-cyan/60 bg-aether-cyan/15 text-aether-cyan'
              : 'border-slate-700 text-slate-400'
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          Step-Free Need: {accessible ? 'ON' : 'OFF'}
        </button>
      </div>
      <div className="mt-3 space-y-2">
        {routes.map((r, i) => (
          <div
            key={r.name}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2"
          >
            <div>
              <p className="text-xs font-semibold text-white">
                #{i + 1} · {r.name}
              </p>
              <p className="text-[11px] text-slate-400">{r.note}</p>
            </div>
            <div className="text-right font-mono">
              <p className="text-xs font-bold text-aether-cyan">{r.score} pts</p>
              <p className="text-[10px] text-slate-500">{r.baseDist} km</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MemoryCitationDemo() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const queries = [
    {
      q: 'What did I save about grounded answers?',
      answer:
        'Memory AI links generated answers back to the original notes, documents, and screenshots they draw from so information stays verifiable.',
      source: 'Lecture notes · [DOCUMENT]',
    },
    {
      q: 'How are screenshots organized?',
      answer:
        'Vision extraction pulls text from screenshots and applies automatic tagging so scattered captures become searchable knowledge.',
      source: 'A moment worth keeping · [SCREENSHOT]',
    },
  ];
  const cur = queries[selectedIdx];

  return (
    <div className="rounded-xl border border-aether-violet/30 bg-slate-950/80 p-4">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-aether-violet">
          Interactive Concept · Grounded Citation Flow
        </p>
        <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[9px] text-slate-400">
          CLIENT DEMO
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {queries.map((item, i) => (
          <button
            key={item.q}
            type="button"
            onClick={() => setSelectedIdx(i)}
            className={`rounded-lg border px-3 py-1.5 text-left text-[11px] transition ${
              selectedIdx === i
                ? 'border-aether-violet bg-aether-violet/20 text-white'
                : 'border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            {item.q}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-white/10 bg-slate-900/75 p-3">
        <p className="text-xs leading-relaxed text-slate-200">{cur.answer}</p>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded bg-aether-violet/15 px-2 py-1 font-mono text-[10px] text-aether-violet">
          <FileText className="h-3 w-3" /> Source: {cur.source}
        </div>
      </div>
    </div>
  );
}
