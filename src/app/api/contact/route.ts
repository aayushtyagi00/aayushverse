import { NextRequest, NextResponse } from 'next/server';
import { PROFILE } from '@/data/profile';

interface ContactBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(req: NextRequest) {
  let body: ContactBody;
  try {
    body = (await req.json()) as ContactBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const subject = (body.subject || 'Inquiry from AAYUSHVERSE').trim();
  const message = (body.message || '').trim();

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: 'Please enter your name.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: 'Message should be at least 10 characters.' },
      { status: 400 }
    );
  }

  // Real delivery via Resend when RESEND_API_KEY is configured in environment
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const fromAddr = process.env.CONTACT_FROM_EMAIL || 'AAYUSHVERSE <onboarding@resend.dev>';
    const toAddr = process.env.CONTACT_TO_EMAIL || PROFILE.email;
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [toAddr],
          reply_to: email,
          subject: `[AAYUSHVERSE] ${subject}`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
      });
      if (!res.ok) {
        const text = await res.text();
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            error: `Email relay returned ${res.status}. You can still email ${PROFILE.email} directly.`,
            details: text.slice(0, 160),
          },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        configured: true,
        delivered: true,
        message: 'Transmission delivered via email relay.',
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: `Network error reaching email relay. Please email ${PROFILE.email} directly.`,
        },
        { status: 502 }
      );
    }
  }

  // Optional webhook delivery (e.g., Web3Forms / Formspree / custom endpoint)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message, source: 'AAYUSHVERSE' }),
      });
      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            error: `Webhook returned ${res.status}. Please email ${PROFILE.email} directly.`,
          },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        configured: true,
        delivered: true,
        message: 'Transmission delivered via configured webhook.',
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: `Failed reaching configured webhook. Please email ${PROFILE.email} directly.`,
        },
        { status: 502 }
      );
    }
  }

  // Never fake a successful submission when no backend email provider is configured
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(`Hi Aayush,\n\n${message}\n\n— ${name} (${email})`)}`;

  return NextResponse.json(
    {
      ok: false,
      configured: false,
      delivered: false,
      error:
        'Live email relay is not configured on this deployment (set RESEND_API_KEY or CONTACT_WEBHOOK_URL). Use the pre-filled email draft below to send directly.',
      mailtoUrl,
    },
    { status: 503 }
  );
}
