# CENTRAL_HUB_PRODUCTION_PLAN.md — WORLD 01 First Production Sprint

> **Target:** Central Hub (`WORLD 01 — The Nexus Plaza`)  
> **Status:** Ready for review — **Blender modeling starts only after sign-off & live Blender connection.**  
> **Scope Rule:** Build ONLY Central Hub + shared reusable modular props in this sprint. Do not start modeling Worlds 02–06 yet.

---

## 1. Visual Direction Summary for Central Hub

- **Mood:** Golden-blue dusk coastal sanctuary overlooking a ring of alpine mountain ridges (`#0b172a` zenith → `#3a6287` horizon, warm `#ffdfb0` low sun).
- **Material Feel:** Poured dark-slate concrete terraces, pale architectural concrete bridge ribs, brushed gunmetal trims, clear low-iron glass balustrades, dark basalt cliff skirt, deep evergreen conifer pines, restrained `#38bdf8` cyan & `#d5f76a` lime conduit inlays.
- **Hero Focal Composition (Spawn View):** Standing on the **South Arrival Terrace `(0, 0, +32)`**, the player looks straight North down an illuminated stone boulevard across the **Reflecting Water Ring** into the **Central Nexus Landmark (`18 m` sculptural glass-and-steel pavilion enclosing the Holographic World Map)**, framed behind by the **Project HQ North Portal** and layered coastal peaks.

---

## 2. First Blender Asset Production List (Ordered Sprint Backlog)

### Batch A — Terrain & Framing (Blocks out scale & horizon first)
| # | Asset Filename (`public/assets/...`) | Type | Est. Tris (LOD0) | Dimensions | Priority |
| --- | --- | --- | --- | --- | --- |
| 1 | `environments/central-hub/hub_terrain.glb` | Hero Static + `COL_` | 18k–32k | `r = 52 m` terraced plaza + cliff skirt | P0 |
| 2 | `environments/central-hub/hub_mountains_ring.glb` | Scenic Static (no col) | 18k–28k | `r = 135–285 m`, peaks `48–92 m` | P0 |
| 3 | `props/rock_coastal_a.glb`, `rock_coastal_b.glb` | Instanced Prop | 1.4k–2.5k ea | `2.5–6 m` boulders | P1 |

### Batch B — Hero Architecture & Shared Modular Kit
| # | Asset Filename (`public/assets/...`) | Type | Est. Tris (LOD0) | Reuse Across Game | Priority |
| --- | --- | --- | --- | --- | --- |
| 4 | `environments/central-hub/hub_landmark_core.glb` | Hero Static + `COL_` | 32k–58k | Central Hub centerpiece (`18 m` tall) | P0 |
| 5 | `buildings/portal_gate_base.glb` | Modular Kit + `COL_` | 10k–16k | Used 5× in Hub + 5× return gates | P0 |
| 6 | `buildings/kiosk_terminal.glb` | Modular Kit + `COL_` | 2.5k–4k | Used across all 6 districts | P0 |
| 7 | `props/bridge_span_12m.glb` | Modular Kit + `COL_` | 4k–7k | 4 cardinal Nexus bridges + Dev City | P1 |
| 8 | `props/balustrade_4m.glb` | Modular Kit + `COL_` | 450–800 | Perimeter glass railings everywhere | P1 |

### Batch C — Grounding Props & Vegetation (Sells realism & scale)
| # | Asset Filename (`public/assets/...`) | Type | Est. Tris (LOD0) | Reuse Across Game | Priority |
| --- | --- | --- | --- | --- | --- |
| 9 | `props/tree_pine_a.glb`, `tree_pine_b.glb` | Instanced Foliage | 1.8k–3.2k ea | Hub, Dev City, Project HQ, cliffs | P1 |
| 10 | `props/planter_curved.glb` | Modular Prop | 1.2k–2k | Plaza garden beds | P2 |
| 11 | `props/bench_modern.glb` | Modular Prop | 900–1.6k | Plazas & museum atrium | P2 |
| 12 | `props/bollard_light.glb` | Instanced Prop | 350–600 | All walkways in all 6 districts | P2 |

*(Estimated total Central Hub scene load: **~190k–260k visible tris** even with instanced foliage, well inside our 650k RTX 5050 budget!)*

---

## 3. Step-by-Step Build Sequence (Once Approved)

1. **Pre-Flight Check:** Confirm Blender is open with the official Blender Lab MCP add-on connected. Save `blender/source/central_hub_kit.blend`.
2. **Graybox & Scale Verification:** Place terrain disc, spawn camera at `1.65 m` eye height `(0, 1.65, +32)`, block out Nexus Core + 5 Portal Bastions at exact coordinates from `AAYUSHVERSE_WORLD_LAYOUT.md`, and inspect viewport renders via `read_file`.
3. **Detail Hero Assets:** Sculpt chamfers, structural fins, roof skylights, and `COL_` proxy meshes for `hub_terrain`, `hub_landmark_core`, and `portal_gate_base`.
4. **Author Shared PBR Materials & Trees:** Create tiling 2K concrete/basalt/anodized-metal Principled BSDF materials (ORM packed) and 2 alpha-card conifer pine variants.
5. **Render & Review Check:** Render 4 camera angles inside Blender (Spawn Hero View, Top-Down Overview, Portal Close-Up, Overlook Sunset View) and review before exporting GLBs.
6. **Export & Wire Into Next.js / R3F:**
   - Export GLBs to `public/assets/` using `BLENDER_ASSET_PIPELINE.md` preset.
   - Add `src/game/world/AssetLoader.tsx` (`useGLTF` with `Suspense` fallback).
   - Update `DISTRICTS['central-hub']` spawn & portal coordinates in `src/data/districts.ts`.
   - Swap `CentralHubScene.tsx` primitives cleanly while preserving `CentralHoloMap`, `PortalGate` interactions, `InteractiveTerminal`, `DistrictCollectibles`, and Rapier physics.
7. **In-Browser Verification:** Test spawn sightline, walking/jumping over all 4 bridges, collisions against Nexus plinth & portal pillars, all 5 portal transitions, FPS, and `LOW`/`MEDIUM`/`HIGH` presets.

---

## 4. Open Decisions Before Modeling Begins

1. **Reference Images:** Please upload your visual reference images if you'd like specific architectural silhouettes, foliage density, or dusk vs. crisp daylight mood locked before grayboxing.
2. **Time of Day Preference for Central Hub:** Confirm **golden-blue dusk** (current plan) vs. **bright coastal daylight** (softer shadows, airier solarpunk mood).
3. **Blender Connection:** Open Blender with the official Blender Lab MCP add-on started so we can run the live graybox pass.
