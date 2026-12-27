# ASSET_LICENSES.md — Provenance & Licensing Inventory

> All runtime assets in **AAYUSHVERSE** are stored locally under `public/assets/` with zero fragile external CDN links or unverified third-party rips.

---

## 1. Original Blender-Authored 3D Assets (100% Project-Owned)

| File | Author / Tool | Source `.blend` | License | Notes |
| --- | --- | --- | --- | --- |
| `public/assets/environments/central-hub/hub_v3_world.glb` | Original (Blender 5.3.1) | `blender/source/central_hub_v3_master.blend` | Project-owned / Original | Batch-merged (26 meshes / 3.95 MB): Citadel, esplanade, pools, mountains, skyline |
| `public/assets/buildings/hub_aero_pavilion.glb` | Original (Blender 5.3.1) | `blender/source/hub_vertical_slice.blend` | Project-owned / Original | Phase 3 Slice A (9 meshes): curved cantilevered pavilion with interior |
| `public/assets/portals/hub_stargate_portal.glb` | Original (Blender 5.3.1) | `blender/source/hub_vertical_slice.blend` | Project-owned / Original | Phase 3 Slice B (7 meshes): detailed Meridian Stargate turbine portal |
| `public/assets/environments/central-hub/hub_landscape_slice.glb` | Original (Blender 5.3.1) | `blender/source/hub_vertical_slice.blend` | Project-owned / Original | Phase 3 Slice C (10 meshes): riverfront garden terrace, bridge, branching trees |
| `public/assets/environments/developer-city/dev_city_campus.glb` | Original (Blender 5.3.1) | `blender/source/districts_02_06.blend` | Project-owned / Original | `WORLD 02` (10 meshes): 4 curved glass labs, skywalks, canal, skyline |
| `public/assets/environments/project-headquarters/project_hq_campus.glb` | Original (Blender 5.3.1) | `blender/source/districts_02_06.blend` | Project-owned / Original | `WORLD 03` (7 meshes): Titanium boulevard, arched canopies, North Archive Hall |
| `public/assets/environments/ai-research/ai_island_observatory.glb` | Original (Blender 5.3.1) | `blender/source/districts_02_06.blend` | Project-owned / Original | `WORLD 04` (5 meshes): basalt island, halo canopy, swept ribs, cliff spires |
| `public/assets/environments/achievement-museum/museum_hall.glb` | Original (Blender 5.3.1) | `blender/source/districts_02_06.blend` | Project-owned / Original | `WORLD 05` (6 meshes): vaulted skylight ribs, Warm Gold runner, North wall |
| `public/assets/environments/communication-tower/comm_tower_deck.glb` | Original (Blender 5.3.1) | `blender/source/districts_02_06.blend` | Project-owned / Original | `WORLD 06` (7 meshes): sky-deck, spire shaft, curved windscreen, antenna masts |
| `public/assets/characters/humanoid_rigged.glb` | Original (Blender 5.3.1) | `blender/source/aayush_humanoid_rig.blend` | Project-owned / Original | 13-bone armature, 5 baked clips (`Idle`, `Walk`, `Run`, `Jump`, `Land`) |

## 2. Procedurally Generated PBR Textures (`blender/textures/`)
All PNG textures (`v3_esplanade_*`, `v3_titanium_*`, `v3_gold_*`, `v3_mountain_*`, `travertine_*`, `concrete_ivory_*`, `grass_albedo.png`, `bark_*`, `leaf_cluster_rgba.png`, `slice_*`) were synthesized mathematically inside Blender/NumPy specifically for AAYUSHVERSE. **License:** Project-owned / Original — zero external copyrighted photos or watermarked textures.

## 3. Owner's Verified Portfolio Assets (Migrated From V2 `new.aayushtyagi.live`)

| File | Original Source | Purpose | Status |
| --- | --- | --- | --- |
| `public/assets/projects/aurel-main.webp` | `https://new.aayushtyagi.live/projects/aurel-main.webp` | Aurel Hotels showcase screen | Owner's verified asset |
| `public/assets/projects/aurel-room.webp` | `https://new.aayushtyagi.live/projects/aurel-room.webp` | Aurel Hotels modal gallery | Owner's verified asset |
| `public/assets/certificates/google-ai-essentials.jpg` | Coursera (`I57DFFTOMANL`) | Achievement Museum exhibit #1 | Verified personal credential |
| `public/assets/certificates/google-prompting-essentials.jpg` | Coursera (`FKH2I02GBC3C`) | Achievement Museum exhibit #2 | Verified personal credential |
| `public/assets/certificates/generative-ai-career-essentials.jpg` | Microsoft / LinkedIn Learning | Achievement Museum exhibit #3 | Verified personal credential |
| `public/assets/certificates/code-heist.jpg` | THRYVE · LPU | Achievement Museum exhibit #4 | Verified participation certificate |

## 4. Audio & Fonts
- **Audio (`src/game/audio/soundEngine.ts`):** 100% real-time procedural Web Audio API synthesis (ambient pad, filtered breeze, footsteps, chimes) — zero copyrighted commercial music or external MP3s.
- **Typography (`next/font/google`):** `Space Grotesk` and `JetBrains Mono` (SIL Open Font License 1.1).

## 5. External CC0 Public-Domain Assets (Poly Haven — `public/assets/external/`)

All external assets below were sourced directly from [Poly Haven](https://polyhaven.com/) under the **CC0 1.0 Universal (Public Domain)** license (`https://polyhaven.com/license`) — free for personal and commercial use with zero copyright restrictions. Attribution is provided below voluntarily for full transparency. Full technical metadata and rejected high-poly candidates live in [ASSET_CATALOG.md](ASSET_CATALOG.md).

| Asset ID | Type | Author(s) | Source URL | License |
| --- | --- | --- | --- | --- |
| `drakensberg_solitary_mountain_puresky` | 1K HDRI | Dimitrios Savva, Jarod Guest | https://polyhaven.com/a/drakensberg_solitary_mountain_puresky | CC0 1.0 |
| `rock_moss_set_01` | 1K glTF model | Kless Gyzen | https://polyhaven.com/a/rock_moss_set_01 | CC0 1.0 |
| `rock_face_01` | 1K glTF model | Dario Barresi | https://polyhaven.com/a/rock_face_01 | CC0 1.0 |
| `fern_02` | 1K glTF model | Rob Tuytel, Rico Cilliers | https://polyhaven.com/a/fern_02 | CC0 1.0 |
| `shrub_03` | 1K glTF model | Rico Cilliers | https://polyhaven.com/a/shrub_03 | CC0 1.0 |
| `shrub_sorrel_01` | 1K glTF model | Rico Cilliers | https://polyhaven.com/a/shrub_sorrel_01 | CC0 1.0 |
| `planter_box_01` | 1K glTF model | James Ray Cock | https://polyhaven.com/a/planter_box_01 | CC0 1.0 |
| `hero_broadleaf_tree.glb` *(decimated `island_tree_02`)* | Blender 5.3.1 GLB (`43,522` tris) | Rob Tuytel, Rico Cilliers | https://polyhaven.com/a/island_tree_02 | CC0 1.0 |
| `chinese_cedar_bark` | 1K PBR JPG | Charlotte Baglioni | https://polyhaven.com/a/chinese_cedar_bark | CC0 1.0 |
| `hero_pine_tree.glb` | Original Blender 5.3.1 GLB (`4,416` tris) | Project-owned + CC0 bark | `blender/source/phase5_trees.blend` | CC0 / Original |
| `hero_flowering_tree.glb` | Original Blender 5.3.1 GLB (`1,532` tris) | Project-owned + CC0 bark | `blender/source/phase5_trees.blend` | CC0 / Original |
| `hub_alpine_mountains.glb` | Original Blender 5.3.1 GLB (`39,680` tris) | Project-owned + CC0 `cliff_side` normal | `blender/source/phase5_mountains.blend` | CC0 / Original |
| `hub_skyline_civilization.glb` | Original Blender 5.3.1 GLB (`18,096` tris) | Project-owned | `blender/source/phase5_skyline.blend` | Project-owned / Original |
| `granite_tile` | 1K PBR JPG | Charlotte Baglioni | https://polyhaven.com/a/granite_tile | CC0 1.0 |
| `brushed_concrete_03` | 1K PBR JPG | Amal Kumar | https://polyhaven.com/a/brushed_concrete_03 | CC0 1.0 |
| `cliff_side` | 1K PBR JPG | James Ray Cock, Jenelle van Heerden, Dario Barresi | https://polyhaven.com/a/cliff_side | CC0 1.0 |
| `mossy_rock` | 1K PBR JPG | Rob Tuytel | https://polyhaven.com/a/mossy_rock | CC0 1.0 |
| `leafy_grass` | 1K PBR JPG | Charlotte Baglioni | https://polyhaven.com/a/leafy_grass | CC0 1.0 |
| `metal_plate` | 1K PBR JPG | Rob Tuytel | https://polyhaven.com/a/metal_plate | CC0 1.0 |

*(No Sketchfab, editorial-only, or unlicensed commercial game assets are used.)*
