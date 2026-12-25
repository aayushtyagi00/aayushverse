# AAYUSHVERSE — Master Production Roadmap

> **Phase:** 2 Complete upon review of these 5 blueprint documents.  
> **Rule:** Build one vertical-slice environment at a time; visually verify every asset before moving to the next district.

---

## Roadmap Overview

```mermaid
flowchart LR
  P1["Phase 1\nFoundation\n(DONE)"] --> P2["Phase 2\nVisual Bible & Blueprints\n(CURRENT)"]
  P2 --> P3["Phase 3\nCentral Hub\nVertical Slice"]
  P3 --> P4["Phase 4\nDeveloper City &\nProject HQ"]
  P4 --> P5["Phase 5\nAI Island, Museum\n& Comm Tower"]
  P5 --> P6["Phase 6\nCharacters, Audio\n& Polish"]
  P6 --> P7["Phase 7\nOptimization, QA\n& Launch"]
```

---

## Phase 1 — Foundation & Core Systems *(Completed & Pushed to Private Repo)*
- **Delivered:** Portfolio audit (`PORTFOLIO_CONTENT_AUDIT.md`), verified local images, Next.js 15 / R3F / Rapier / Zustand architecture, intro cinematic, 3 cosmetic character avatars, third/first-person controller, 6 functional placeholder districts, missions, collectibles, map/fast travel, Quick Portfolio (`/portfolio`), printable Resume (`/resume`), honest Contact API (`/api/contact`), and WebGL fallback.

---

## Phase 2 — Visual Direction & World Design *(Current Turn — Review Gate)*
- **Objective:** Lock art direction, real-world dimensions, district silhouettes, Blender technical standards, and Central Hub plan before modeling.
- **Deliverables:**
  1. `AAYUSHVERSE_VISUAL_DESIGN_BIBLE.md`
  2. `AAYUSHVERSE_WORLD_LAYOUT.md`
  3. `BLENDER_ASSET_PIPELINE.md`
  4. `AAYUSHVERSE_MASTER_ROADMAP.md`
  5. `CENTRAL_HUB_PRODUCTION_PLAN.md`
- **Review Gate:** User reviews blueprint, optionally uploads reference moodboards, and starts Blender with the official Blender Lab MCP add-on.

---

## Phase 3 — Central Hub Vertical Slice (`WORLD 01`)
- **Objective:** Turn the Central Hub into a flagship AAA-indie showcase setting the visual bar for the entire game.
- **Blender Assets:** Island terraced terrain + cliff skirt, mountain caldera ring, Central Nexus Landmark & holo map plinth, 5 Portal Gate modular arches (reusable kit), glass bridge module, balustrade/planter/bench/bollard kit, 2 instanced conifer pine variants, 3 coastal rock variants.
- **Game Integration:** Upgrade `src/data/districts.ts` Hub coordinates to `r = 40 m` portal layout; integrate GLB kit via `AssetLoader.tsx`; enhance `WaterPlane.tsx` with shoreline foam + Fresnel reflection; add subtle tree wind shader & distant horizon district silhouettes.
- **Dependencies:** Connected Blender session + approved Phase 2 review + optional reference images.
- **Testing & Completion Criteria:** Player walks/sprints/jumps cleanly across all bridges & overlooks with zero clipping or falling through; 5 portals route cleanly; `≥ 60 FPS` on RTX 5050 `HIGH`; verified fresh Blender renders + live browser screenshots.

---

## Phase 4 — Developer City (`WORLD 02`) & Project Headquarters (`WORLD 03`)
- **Objective:** Upgrade the two most content-dense engineering districts using the modular kit from Phase 3.
- **Blender Assets:**
  - *Developer City:* 4 distinct lab shells (Frontend Curtain-Wall Lab, Programming Monolith Lab, AI Tensor Glass Atrium, Engineering Steel Hub), central skywalk fountain, overhead trusses, lab interior desks.
  - *Project HQ:* Data-driven open-air exhibition pavilion GLB (reused + color-tinted dynamically per entry in `src/data/projects.ts`), grand boulevard canopy arches, recessed Legacy V1 Archive gallery facade.
- **Game Integration:** Keep dynamic project spawning strictly coupled to `VERIFIED_PROJECTS`; wire real Aurel Hotels textures & interactive demos (CampusBite, ResQRoute, Memory AI) onto high-res architectural screens.
- **Testing & Completion Criteria:** Every lab/project terminal reachable without collision blocks; adding a dummy project in `projects.ts` spawns a working pavilion automatically; no fabricated stats/Java.

---

## Phase 5 — AI Research Island (`WORLD 04`), Achievement Museum (`WORLD 05`) & Communication Tower (`WORLD 06`)
- **Objective:** Complete bespoke architectural upgrades across the remaining three districts.
- **Blender Assets:**
  - *AI Research Island:* Circular observatory terrace, crystalline obsidian sea-stacks, holographic neural gantry ring, multi-agent amphitheater platform.
  - *Achievement Museum:* Travertine colonnade gallery hall, recessed skylight ceiling coffers, champagne-gold museum picture frames (`4×`), sculpted Education timeline rotunda.
  - *Communication Tower:* `60 m` tapered spire tower base, panoramic glass sky-deck, rotating champagne-gold orbital monument (V1 homage), exterior antenna arrays.
- **Game Integration:** High-res certificate textures cleanly framed with zero UV distortion; client-side interactive demos verified; Resume PDF auto-detection & real email relay env var documentation tested.
- **Testing & Completion Criteria:** All 6 districts pass visual consistency check against `AAYUSHVERSE_VISUAL_DESIGN_BIBLE.md`; smooth transitions & zero orphaned WebGL memory between portals.

---

## Phase 6 — Character Upgrades, Animation Polish & Spatial Audio
- **Objective:** Elevate avatar craft, camera feel, and environmental storytelling.
- **Blender Assets:** Upgraded multi-material sculpted/rigged GLBs for *The Engineer*, *The Explorer*, and *The Synth* (idle, walk, run, jump clips) exported into `public/assets/characters/` keeping identical capsule collider sizing.
- **Game Integration:** Three.js `PositionalAudio` emitters for water fountains, wind gusts, and portal hums layered onto the procedural Web Audio engine; smooth camera spring damping & obstacle ray-pullback; polished GSAP intro camera fly-through across the new Central Hub.
- **Testing & Completion Criteria:** All 3 avatars share identical speed/jump physics; audio unlocks only on user gesture and respects independent Music/Env/SFX sliders.

---

## Phase 7 — Optimization, Security Hardening, QA & Deployment
- **Objective:** Production-ready public release on Vercel.
- **Work Items:**
  - Enable Draco geometry compression & KTX2/WebP texture optimization across all GLBs.
  - Implement automatic LOD switching & `LOW`/`MEDIUM`/`HIGH` shadow/DPR tuning profiled on RTX 5050 + integrated laptop GPU emulation.
  - Upgrade `next@15.3.3` → latest patched Next.js 15.x release (`CVE-2025-66478`).
  - Full automated Playwright/browser QA pass covering intro → character select → all 6 districts → fast travel → missions → collectibles → `/portfolio` → `/resume` → WebGL fallback.
  - Deploy verified private repo branch to Vercel & confirm `RESEND_API_KEY` / official PDF resume drop-in if supplied by user.
- **Completion Criteria:** 0 TypeScript/lint/build errors, 0 console/404 errors, `≤ 180` draw calls & `≤ 1.2 GB` VRAM per district, verified live 60 FPS target.
