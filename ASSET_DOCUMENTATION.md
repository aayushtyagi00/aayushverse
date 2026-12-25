# ASSET_DOCUMENTATION.md — AAYUSHVERSE

> Organized local asset pipeline under `public/assets/`. Zero fragile external runtime URLs.

## Local Downloaded Portfolio Assets

| Path | Source | Format | Purpose | License / Notes |
| --- | --- | --- | --- | --- |
| `public/assets/projects/aurel-main.webp` | `https://new.aayushtyagi.live/projects/aurel-main.webp` | WebP (90 KB) | Aurel Hotels pavilion 3D display screen & Quick Portfolio gallery | Owner's verified V2 portfolio asset |
| `public/assets/projects/aurel-room.webp` | `https://new.aayushtyagi.live/projects/aurel-room.webp` | WebP (56 KB) | Aurel Hotels detail modal & Quick Portfolio gallery | Owner's verified V2 portfolio asset |
| `public/assets/certificates/google-ai-essentials.jpg` | `https://new.aayushtyagi.live/certificates/google-ai-essentials.jpg` | JPEG (73 KB) | Achievement Museum 3D exhibit #1 & zoom lightbox | Verified Coursera certificate (Aayush Tyagi) |
| `public/assets/certificates/google-prompting-essentials.jpg` | `https://new.aayushtyagi.live/certificates/google-prompting-essentials.jpg` | JPEG (78 KB) | Achievement Museum 3D exhibit #2 & zoom lightbox | Verified Coursera certificate (Aayush Tyagi) |
| `public/assets/certificates/generative-ai-career-essentials.jpg` | `https://new.aayushtyagi.live/certificates/generative-ai-career-essentials.jpg` | JPEG (46 KB) | Achievement Museum 3D exhibit #3 & zoom lightbox | Verified Microsoft · LinkedIn Learning certificate |
| `public/assets/certificates/code-heist.jpg` | `https://new.aayushtyagi.live/certificates/code-heist.jpg` | JPEG (71 KB) | Achievement Museum 3D exhibit #4 & zoom lightbox | Verified THRYVE · LPU participation certificate |

## Blender 5.3.1 Authored GLB Assets (All 6 Districts + Rigged Avatar)

All environment GLBs are material-batched (`1 mesh per material`), exported metric scale (`1u = 1m`, `+Y Up`), with locked 5-color palette (`#101B2A`, `#263C50`, `#DDE5E8`, `#48D6CE`, `#F0B96A`) and embedded PBR textures. Audited via `node scripts/audit-glb.mjs`:

| Path | Source `.blend` | Size | Meshes / Draw Calls | Tris | Embedded Images | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `public/assets/environments/central-hub/hub_v3_world.glb` | `central_hub_v3_master.blend` | 3.95 MB | 26 | 62,830 | 14 | `WORLD 01` base valley, Twin-Tower Citadel, esplanade, pools, mountains, skyline |
| `public/assets/buildings/hub_aero_pavilion.glb` | `hub_vertical_slice.blend` | 3.42 MB | 9 | 6,708 | 9 | `WORLD 01` Slice A: Horizon Research Pavilion (1K PBR) |
| `public/assets/portals/hub_stargate_portal.glb` | `hub_vertical_slice.blend` | 2.54 MB | 7 | 21,036 | 7 | `WORLD 01` Slice B: Meridian Stargate Portal (1K PBR) |
| `public/assets/environments/central-hub/hub_landscape_slice.glb` | `hub_vertical_slice.blend` | 3.55 MB | 10 | 8,968 | 11 | `WORLD 01` Slice C: Botanical Riverfront Garden Slice (1K PBR + leaf cards) |
| `public/assets/environments/developer-city/dev_city_campus.glb` | `districts_02_06.blend` | 1.47 MB | 10 | 4,368 | 5 | `WORLD 02` Developer City (4 curved glass labs, skywalks, canal, skyline) |
| `public/assets/environments/project-headquarters/project_hq_campus.glb` | `districts_02_06.blend` | 1.30 MB | 7 | 1,100 | 5 | `WORLD 03` Project HQ (Titanium boulevard, arched canopies, North Archive Hall) |
| `public/assets/environments/ai-research/ai_island_observatory.glb` | `districts_02_06.blend` | 1.24 MB | 5 | 5,796 | 5 | `WORLD 04` AI Research Island (basalt island, halo canopy, swept ribs, spires) |
| `public/assets/environments/achievement-museum/museum_hall.glb` | `districts_02_06.blend` | 1.94 MB | 6 | 960 | 7 | `WORLD 05` Achievement Museum (vaulted skylight ribs, Gold runner, North wall) |
| `public/assets/environments/communication-tower/comm_tower_deck.glb` | `districts_02_06.blend` | 2.03 MB | 7 | 3,788 | 7 | `WORLD 06` Communication Tower (sky-deck, spire shaft, curved windscreen, masts) |
| `public/assets/characters/humanoid_rigged.glb` | `aayush_humanoid_rig.blend` | 0.21 MB | 28 | 5,180 | 0 | Rigged playable avatar (13 joints, 5 clips: `Idle`, `Walk`, `Run`, `Jump`, `Land`) |

## Drop-in Folders Prepared for Future Upgrades

- `public/assets/characters/` — Optional higher-poly sculpted/licensed `.glb` humanoid drop-in inside `src/game/player/CharacterModels.tsx` while keeping the shared Rapier capsule collider unchanged.
- `public/resume/Aayush_Tyagi_Resume.pdf` — Drop an official PDF here; `/api/resume-status` automatically detects it and enables direct PDF download buttons across the Communication Tower, Pause Menu, and `/resume`.

## Procedural PBR & Audio Assets (Zero External Fetches)

- **Canvas PBR textures** (`src/game/world/textures.ts`): Cached signage and project showcase screens (SRGB color space, anisotropic filtering).
- **GLSL Shaders** (`WaterPlane.tsx`, `SkyDome`, `AnimatedPlasmaIris`): Lightweight animated ocean surface, atmospheric sky gradient domes, and swirling Stargate energy irises (zero external HDRI downloads).
- **Procedural Web Audio Engine** (`src/game/audio/soundEngine.ts`): Real-time synthesized ambient music pad, filtered breeze/water ambience, footsteps, portal travel sweep, UI click, collectible sparkle, and mission completion chord. Zero copyrighted commercial audio files.
