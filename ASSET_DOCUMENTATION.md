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

## Blender 5.3.1 Authored GLB Assets (Phase 3 Polished Central Hub World)

Source master file: `blender/source/central_hub_v2_benchmark.blend` (15 packed seamless PBR image textures + alpha-cutout botanical leaf-sprig cards, metric scale `1u = 1m`, `+Y Up` exported).

| Path | Format & Size | Tris / Scope | Usage |
| --- | --- | --- | --- |
| `public/assets/environments/central-hub/hub_v2_world.glb` | GLB (5.42 MB) | 92,238 tris / 872 objects (Twin-Tower Citadel, 5 Stargate turbine portals, Grand Travertine Esplanade, 3 concentric pools, Solarpunk River Pavilion + curved bridge, branching broadleaf trees with alpha-cutout leaf cards, distant skyline spires, alpine granite/moss mountains) | Live Central Hub (`WORLD 01`) sunlit valley environment |
| `public/assets/buildings/portal_gate_base.glb` | GLB (114 KB) | Modular portal frame backup | Optional starter reference |

## Drop-in Folders Prepared for Future GLB/GLTF Upgrades

- `public/assets/characters/` — Replace procedural avatars (`The Engineer`, `The Explorer`, `The Synth`) inside `src/game/player/CharacterModels.tsx` with rigged `.glb` models (Draco/KTX2 compressed) while keeping the shared Rapier capsule collider unchanged.
- `public/resume/Aayush_Tyagi_Resume.pdf` — Drop an official PDF here; `/api/resume-status` automatically detects it and enables direct PDF download buttons across the Communication Tower, Pause Menu, and `/resume`.

## Procedural PBR & Audio Assets (Zero External Fetches)

- **Canvas PBR textures** (`src/game/world/textures.ts`): Cached architectural tile grids, travertine stone slabs, portal signage, and project showcase screens (512×512 / 640×360, SRGB color space, anisotropic filtering).
- **GLSL Shaders** (`WaterPlane.tsx`, `SkyDome`): Lightweight animated ocean surface with foam/glint rings and atmospheric sky gradient domes (zero external HDRI downloads).
- **Procedural Web Audio Engine** (`src/game/audio/soundEngine.ts`): Real-time synthesized ambient music pad, filtered breeze/water ambience, footsteps, portal travel sweep, UI click, collectible sparkle, and mission completion chord. Zero copyrighted commercial audio files.
