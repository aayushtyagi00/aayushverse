import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600', '700'],
});

export const viewport: Viewport = {
  themeColor: '#070b12',
};

export const metadata: Metadata = {
  title: 'AAYUSHVERSE — Interactive 3D Game Portfolio | Aayush Tyagi',
  description:
    'Your World. Your Journey. Your Code. Explore Aayush Tyagi’s projects, AI/ML explorations, technical labs, and verified certifications inside an interactive 3D browser world.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-obsidian-950 font-sans text-slate-100 antialiased selection:bg-aether-cyan/30 selection:text-white">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
