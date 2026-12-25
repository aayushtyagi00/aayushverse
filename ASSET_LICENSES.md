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

## 5. External Open-Source Assets Policy
- No third-party CC0/Sketchfab/Mixamo meshes are bundled right now. If adding any external character or botanical scan in future phases, log the exact creator name, URL, license (`CC0` / `CC-BY`), and attribution here before committing.
