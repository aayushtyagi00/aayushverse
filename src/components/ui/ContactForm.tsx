'use client';

import React, { useState } from 'react';
import { Send, Copy, Check, Mail, AlertCircle, ExternalLink } from 'lucide-react';
import { PROFILE } from '@/data/profile';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkoayjdn';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    message: string;
    mailtoUrl?: string;
  } | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);

    if (name.trim().length < 2) {
      setResult({ ok: false, message: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setResult({ ok: false, message: 'Please enter a valid email address.' });
      return;
    }
    if (message.trim().length < 10) {
      setResult({ ok: false, message: 'Please enter a message of at least 10 characters.' });
      return;
    }

    const fallbackMailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim() || 'Hello from AAYUSHVERSE'
    )}&body=${encodeURIComponent(`Hi Aayush,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`)}`;

    setSubmitting(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || 'Inquiry from AAYUSHVERSE Communication Hub',
          message: message.trim(),
          _subject: `[AAYUSHVERSE] ${subject.trim() || `New message from ${name.trim()}`}`,
          _gotcha: gotcha,
          source: 'AAYUSHVERSE Communication Hub',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setResult({
          ok: true,
          message: 'Transmission received! Your message was sent directly to Aayush via Formspree.',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setGotcha('');
      } else {
        const errMsg =
          Array.isArray(data.errors) && data.errors.length > 0
            ? data.errors.map((err: { message?: string }) => err.message).filter(Boolean).join(' ')
            : `Delivery failed (${res.status}). You can email ${PROFILE.email} directly.`;
        setResult({
          ok: false,
          message: errMsg,
          mailtoUrl: fallbackMailto,
        });
      }
    } catch {
      setResult({
        ok: false,
        message: `Network error reaching Formspree. You can email ${PROFILE.email} directly.`,
        mailtoUrl: fallbackMailto,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-200">
          <Mail className="h-4 w-4 text-amber-400" />
          <a href={`mailto:${PROFILE.email}`} className="hover:text-amber-300">
            {PROFILE.email}
          </a>
        </div>
        <button
          type="button"
          onClick={copyEmail}
          className="flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1 font-mono text-[11px] text-slate-200 transition hover:border-amber-400/50 hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-aether-lime" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'COPIED' : 'COPY EMAIL'}
        </button>
      </div>

      <form action={FORMSPREE_ENDPOINT} method="POST" onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="_gotcha"
          value={gotcha}
          onChange={(e) => setGotcha(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Your Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="What should I call you?"
              className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-aether-cyan"
            />
          </div>
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-aether-cyan"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Subject (Optional)
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="A project, an opportunity, a hello..."
            className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-aether-cyan"
          />
        </div>

        <div>
          <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Message *
          </label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about your idea, role, or collaboration..."
            className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-aether-cyan"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'TRANSMITTING...' : 'TRANSMIT MESSAGE'}
        </button>
      </form>

      {result && (
        <div
          className={`rounded-xl border p-3.5 text-xs ${
            result.ok
              ? 'border-aether-lime/50 bg-aether-lime/10 text-aether-lime'
              : 'border-amber-400/50 bg-amber-400/10 text-amber-100'
          }`}
        >
          <div className="flex items-start gap-2">
            {result.ok ? (
              <Check className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            )}
            <div className="space-y-2">
              <p className="leading-relaxed">{result.message}</p>
              {result.mailtoUrl && (
                <a
                  href={result.mailtoUrl}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 font-mono text-[11px] font-bold text-slate-950 hover:bg-amber-300"
                >
                  Open Pre-Filled Email Draft
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
