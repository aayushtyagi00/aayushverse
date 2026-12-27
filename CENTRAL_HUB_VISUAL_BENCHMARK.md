# CENTRAL_HUB_VISUAL_BENCHMARK.md — Phase 3 Vertical Slice Report

> **Status:** LIVE & VERIFIED (`0` console errors, `40/40` HTTP `200 OK` across all 10 GLBs + 4 certificate JPGs on production commit `0014631`).  
> **Scope Notes:** Central Hub vertical slice (3 modular 1K-PBR hero GLBs) + batch-merged `hub_v3_world.glb` are live on `https://aayushverse-beta.vercel.app/`. Quick Portfolio now opens `https://new.aayushtyagi.live/` in a new tab (internal `/portfolio` route removed + redirected in `next.config.mjs`). Printable Resume (`/resume`), HUD, minimap, missions, and Character Selection are all preserved.

---

## 1. Visual Renders — Modular Blender Assets & Live Localhost

| Asset / View | Source File | Draw Calls | Triangles | Preview Status |
| --- | --- | ---: | ---: | --- |
| **A. Horizon Research Pavilion** (`hub_aero_pavilion.glb`) | `blender/source/hub_vertical_slice.blend` | **9** | `6,708` | Rendered (`slice_A_building.png`) & live in app |
| **B. Meridian Stargate Portal** (`hub_stargate_portal.glb`) | `blender/source/hub_vertical_slice.blend` | **7** | `21,036` | Rendered (`slice_B_portal.png`) & live in app |
| **C. Botanical Riverfront Slice** (`hub_landscape_slice.glb`) | `blender/source/hub_vertical_slice.blend` | **10** | `8,968` | Rendered (`slice_C_landscape.png`) & live in app |
| **D. Base Valley + Citadel** (`hub_v3_world.glb`, *batch-merged*) | `blender/source/central_hub_v3_master.blend` | **26** *(down from 870)* | `62,830` | Legacy Pav/Gate removed & batch-merged (`3.95 MB`) |
| **E. Rigged Humanoid** (`humanoid_rigged.glb`) | `blender/source/aayush_humanoid_rig.blend` | `28` | `5,180` | Retained intact (`13` bones, `5` baked animation clips) |

---

## 2. Exact Asset Metrics (`node scripts/audit-glb.mjs`)

- **Total for all 3 new 1K-textured modular vertical-slice GLBs:** **`26` draw calls** & **`36,712` triangles** (`9.51 MB` combined, zero external CDN dependencies).
- **Texture Upgrade:** Hero slices use seamless **`1024×1024`** PBR PNG maps (`Albedo`, `Roughness`, `Normal`) + `1024×1024` alpha-cutout botanical leaf-sprig cards on **cambered curved 3×3 frond meshes** (eliminating flat intersecting X-planes and cone trees).
- **Palette Lock Verified:** Midnight Navy `#101B2A` · Steel Blue `#263C50` · Titanium Silver `#DDE5E8` · Technology Teal `#48D6CE` (controlled accents) · Warm Gold `#F0B96A`.

---

## 3. Physics & Gameplay Verification Results (`http://localhost:3000`)

| Test Case | Observed Live Result | Status |
| --- | --- | --- |
| **Character Selection (`1280×800`)** | Full rigged humanoid head-to-boots & pedestal ring clear above bottom cards; 0 errors | **PASS** |
| **GLB Network Loading** | All 4 GLBs (`hub_v3_world`, `hub_aero_pavilion`, `hub_stargate_portal`, `hub_landscape_slice`) returned `200 OK` | **PASS** |
| **Walk (`W` 1.5s) + Release (`0.5s`)** | Smooth forward motion along Grand Esplanade; **clean stop with zero drift** (slope-hold fix verified) | **PASS** |
| **Sprint (`Shift + W` 0.9s)** | Clear speed increase onto first circular plaza ring | **PASS** |
| **Jump (`Space`) & Landing** | Clean airborne jump pose, natural landing back on Esplanade with no sinking or bounce | **PASS** |
| **Camera Toggle (`V`)** | Toggled `THIRD-PERSON [V]` ↔ `FIRST-PERSON [V]` cleanly with avatar visibility synced | **PASS** |
| **Console / Network Hygiene** | `0` console errors, `0` failed requests (`29/29`) | **PASS** |

*(Detailed root-cause friction/damping analysis documented in `PHYSICS_AUDIT.md`.)*

---

## 4. Performance Notes (RTX 5050 8 GB / i7-14700HX / 16 GB RAM)
- Automated browser sandbox restricts direct `window` JS evaluation, so live `window.__AAYUSHVERSE_PERF` values (`fps`, `calls`, `triangles`, `geometries`, `textures`) could not be read automatically. Run **`window.__AAYUSHVERSE_PERF`** inside Chrome DevTools Console on `http://localhost:3000` to capture exact hardware FPS.
- **Completed Optimization:** Batch-merged `hub_v3_world.glb` (`870` primitives → **`26` draw calls**, `5.30 MB` → **`3.95 MB`**) and rolled out material-batched 1K-PBR GLBs across `WORLD 02`–`WORLD 06`. Remaining optional upgrade: convert PNG textures to KTX2/WebP for even faster cold-load bandwidth.

---

## 5. Honest Minor Visual Polish Notes
- At narrow viewports (`862×722`), the 3 Character Selection cards wrap onto 2 rows and touch the avatar's lower calves (clean at desktop `1280×800`).
- Spawn toast briefly hovers near the avatar's head for ~3 s after `START JOURNEY` before auto-dismissing.
- Ready for your **visual approval** before scaling this exact 1K-PBR, material-batched modular pipeline to **the rest of the Central Hub terrain and Worlds 02–06**.
