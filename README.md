<div align="center">

# 🌐 AAYUSHVERSE — Interactive 3D Game Portfolio

**Explore Aayush Tyagi's developer world in real time — built with Next.js 15, Three.js, React Three Fiber, Rapier Physics, and original Blender 5.3.1 assets.**

[![Live Demo](https://img.shields.io/badge/Live%20World-verse.aayushtyagi.live-48D6CE?style=for-the-badge&logo=vercel&logoColor=white)](https://verse.aayushtyagi.live)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Rapier](https://img.shields.io/badge/Physics-Rapier-F0B96A?style=for-the-badge)](https://rapier.rs/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

[Launch World](https://verse.aayushtyagi.live) • [World Districts](#-world-districts) • [Controls](#-controls--gameplay) • [Asset Pipeline](#-3d-asset--audio-pipeline) • [Local Setup](#-local-development)

</div>

---

## ✨ Overview

**AAYUSHVERSE** turns a traditional developer portfolio into a playable, multi-district 3D world. Walk, sprint, jump, and travel through Stargate portals between six curated districts showcasing engineering skills, shipped projects, interactive AI/ML visualizers, verified certificates, and a direct contact console.

Built around a unified five-color architectural palette (`#101B2A`, `#263C50`, `#DDE5E8`, `#48D6CE`, `#F0B96A`), every runtime 3D asset, texture, HDRI, and certificate lives locally under `public/assets/` with zero fragile runtime CDN dependencies.

---

## 🗺️ World Districts

| Code | District | Short Name | Highlights |
| :--- | :--- | :--- | :--- |
| **WORLD 01** | **Central Hub** | *Nexus Citadel* | Sunlit futuristic valley with the Twin-Tower Nexus Citadel, five Stargate portals, river pavilion, reflecting pools, alpine mountains, skyline, and CC0 botanical foliage |
| **WORLD 02** | **Developer City** | *Dev City* | Four interactive labs cataloging frontend, programming, AI/ML, and infrastructure skills |
| **WORLD 03** | **Project Headquarters** | *Project HQ* | Exhibition campus featuring verified projects (Memory AI, ResQRoute, Aurel Hotels, CampusBite) and a Legacy V1 Archive wing |
| **WORLD 04** | **AI Research Island** | *AI Island* | Client-side visualizations of neural networks, knowledge graphs, attention flows, and multi-agent architectures |
| **WORLD 05** | **Achievement Museum** | *Museum* | Modern gallery displaying verified certificates (Google, Microsoft, THRYVE) and the education timeline |
| **WORLD 06** | **Communication Tower** | *Comm Tower* | Orbital sky-deck with resume access (`/resume`), verified social beacons, and a live contact console (`/api/contact`) |

---

## 🎮 Controls & Gameplay

| Action | Control |
| :--- | :--- |
| Move / Sprint / Jump | `WASD` · `Shift` · `Space` |
| Interact with terminals & portals | `E` (or click) |
| Toggle Third-Person / First-Person camera | `V` |
| Open World Map & Fast Travel | `M` |
| Missions & Discovery Codex | `Tab` |
| Pause / Graphics (`LOW`, `MEDIUM`, `HIGH`) & Audio | `Esc` |

- **3 Selectable Characters:** `The Engineer`, `The Explorer`, and `The Synth` using a rigged humanoid GLB (`humanoid_rigged.glb`, 13 bones, 5 baked animations: `Idle`, `Walk`, `Run`, `Jump`, `Land`).
- **Missions & Collectibles:** 5 optional exploration missions and 10 Digital Data Fragments tracked in the Discovery Codex.
- **Additional Routes:** `/experience` and printable `/resume` (with drop-in PDF detection via `/api/resume-status`).

---

## 🎨 3D Asset & Audio Pipeline

- **Original Blender 5.3.1 GLBs:** Source `.blend` files are archived in `blender/source/`, with material-batched exports under `public/assets/` (`hub_v3_world.glb`, `hub_aero_pavilion.glb`, `hub_stargate_portal.glb`, `hub_landscape_slice.glb`, `hub_alpine_mountains.glb`, `hub_skyline_civilization.glb`, and all five district campuses).
- **CC0 Public-Domain Environment Assets:** 1K HDRI (`drakensberg_solitary_mountain_puresky_1k.hdr`), seamless PBR texture sets, and instanced foliage/rocks from Poly Haven — cataloged via `scripts/fetch-polyhaven-cc0.mjs` and documented in [ASSET_CATALOG.md](ASSET_CATALOG.md).
- **Real-Time Procedural Audio:** Web Audio API synthesizer in `src/game/audio/soundEngine.ts` (music, environment, and SFX channels) — no copyrighted external audio files.
- **Full Provenance:** See [ASSET_LICENSES.md](ASSET_LICENSES.md) for the complete asset ownership and CC0 attribution inventory.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 15 (`App Router`), React 19, TypeScript 5.8 |
| **3D Engine & Physics** | Three.js 0.176, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier` |
| **State & Animation** | Zustand 5, GSAP 3.13 |
| **Styling & Icons** | Tailwind CSS 3.4, Lucide React |
| **Asset Pipeline** | Blender 5.3.1, glTF 2.0 / GLB, Poly Haven CC0 1.0, Web Audio API |

---

## 📁 Project Structure

```plaintext
aayushverse/
├── blender/
│   ├── source/                 # Original .blend master scenes & rigs
│   └── textures/               # Procedurally generated PBR texture maps
├── public/assets/
│   ├── buildings/              # Modular Hub pavilion GLB
│   ├── certificates/           # Verified credential exhibit images
│   ├── characters/             # Rigged humanoid GLB with baked clips
│   ├── environments/           # Central Hub & Districts 02–06 GLBs
│   ├── external/               # Local Poly Haven CC0 HDRI, models & PBR sets
│   ├── portals/                # Stargate portal GLB
│   └── projects/               # Verified project showcase media
├── scripts/
│   ├── audit-glb.mjs           # Binary glTF 2.0 draw-call & tri-count auditor
│   ├── fetch-polyhaven-cc0.mjs # Reproducible CC0 asset fetcher
│   └── verify-data.mjs         # Data & asset integrity checker
└── src/
    ├── app/                    # Next.js routes (/, /experience, /resume, /api/*)
    ├── components/             # HUD, character select, modals, demos & forms
    ├── data/                   # Typed central portfolio & district data layer
    ├── game/                   # Canvas, player controller, worlds, audio & districts
    ├── stores/                 # Zustand game & settings stores
    └── types/                  # Shared TypeScript definitions
```

---

## 🚀 Local Development

```bash
git clone https://github.com/aayushtyagi00/aayushverse.git
cd aayushverse
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Scripts

```bash
npm run typecheck    # TypeScript check (tsc --noEmit)
npm run lint         # Next.js ESLint check
npm run test:data    # Data & asset integrity verification
npm run build        # Production Next.js build
```

---

## 📚 Key Documentation

- [AAYUSHVERSE_MASTER_ROADMAP.md](AAYUSHVERSE_MASTER_ROADMAP.md) — Production roadmap
- [BUILD_PROGRESS.md](BUILD_PROGRESS.md) — Phase-by-phase build log
- [ASSET_CATALOG.md](ASSET_CATALOG.md) & [ASSET_LICENSES.md](ASSET_LICENSES.md) — Asset catalog & CC0 provenance
- [BLENDER_ASSET_PIPELINE.md](BLENDER_ASSET_PIPELINE.md) — Blender export & batching guide
- [PHYSICS_AUDIT.md](PHYSICS_AUDIT.md) — Rapier controller & collider audit

---

<div align="center">
  <sub>Built by <a href="https://github.com/aayushtyagi00">Aayush Tyagi</a> · <a href="https://verse.aayushtyagi.live">verse.aayushtyagi.live</a></sub>
</div>
