# CENTRAL_HUB_ASSET_AUDIT.md — Binary GLB & Scene Telemetry Audit

> **Audited via:** `node scripts/audit-glb.mjs` (direct glTF 2.0 JSON chunk parser on actual files on disk).  
> **Target Environment:** `https://verse.aayushtyagi.live/` / `https://aayushverse-beta.vercel.app/` / `http://localhost:3000` (`WORLD 01 — Central Hub`).  
> **Status Update:** The original `hub_v3_world.glb` baseline audit below caught **870 unbatched draw calls** (`5.30 MB`, `92,270` tris). That remediation is now **complete**: legacy `SM_Pav_*`, `HERO_STARGATE_PORTAL`, and `SM_Gate_*` meshes were stripped and replaced by the 3 modular 1K-PBR vertical-slice GLBs, and `hub_v3_world.glb` was material-batch merged down to **`26` draw calls / `3.95 MB` / `62,830` tris**. Legacy `portal_gate_base.glb` has also been deleted.

---

## 1. Current Verified On-Disk Telemetry (Post-Batching)

| File | Size | Meshes / Draw Calls | Triangles | Materials | Embedded Images |
| --- | ---: | ---: | ---: | ---: | ---: |
| `hub_v3_world.glb` *(batch-merged)* | `3.95 MB` | **`26`** *(down from 870)* | `62,830` | `26` | `14` |
| `hub_aero_pavilion.glb` *(Slice A)* | `3.42 MB` | **`9`** | `6,708` | `9` | `9` |
| `hub_stargate_portal.glb` *(Slice B)* | `2.54 MB` | **`7`** | `21,036` | `7` | `7` |
| `hub_landscape_slice.glb` *(Slice C)* | `3.55 MB` | **`10`** | `8,968` | `10` | `11` |
| `humanoid_rigged.glb` | `0.21 MB` | `28` | `5,180` | `7` | `0` |

### Original Pre-Batch Baseline (Historical Diagnosis)

| Metric | `hub_v3_world.glb` *(before)* | `humanoid_rigged.glb` | `portal_gate_base.glb` *(deleted)* |
| --- | ---: | ---: | ---: |
| **File Size** | `5.30 MB` | `0.21 MB` | `0.11 MB` |
| **Nodes** | `874` | `42` | `12` |
| **Meshes / Primitives** | **`870` (UNBATCHED!)** | `28` | `11` |
| **Total Triangles** | `92,270` | `5,180` | `1,656` |
| **Materials** | `27` | `7` | `3` |
| **Textures / Embedded Images** | `19` / `14` PNGs | `0` / `0` | `0` / `0` |
| **Skins / Joints** | `0` / `0` | `1` / `13` bones | `0` / `0` |
| **Animation Clips** | `0` | `5` (`Idle`, `Walk`, `Run`, `Jump`, `Land`) | `0` |

### Embedded Image Inventory (`hub_v3_world.glb`)
- `v3_titanium_albedo.png` (155 KB), `v3_titanium_normal.png` (55 KB), `v3_titanium_rough.png` (59 KB) — **512×512**
- `v3_gold_albedo.png` (163 KB), `v3_gold_rough.png` (63 KB) — **512×512**
- `v3_esplanade_albedo.png` (142 KB), `v3_esplanade_normal.png` (57 KB), `v3_esplanade_rough.png` (63 KB) — **512×512**
- `grass_albedo.png` (158 KB) — **512×512**
- `leaf_cluster_rgba.png` (64 KB) — **512×512 RGBA alpha-cutout**
- `v3_mountain_albedo.png` (158 KB), `v3_mountain_normal.png` (252 KB) — **512×512**
- `bark_albedo.png` (130 KB), `bark_normal.png` (302 KB) — **512×512**

### Object Prefix Breakdown (`hub_v3_world.glb`)
- `SM_LeafCard_*`: `267` meshes (separate flat quad draw calls!)
- `SM_Gate_*`: `90` meshes
- `SM_Tree_*`: `90` meshes
- `SM_Pav_*`: `71` meshes
- `SM_Citadel_*`: `65` meshes
- `SM_Shrub_*`: `45` meshes
- `SM_RiverRock_*`: `28` meshes
- `SM_RiverBridge*`: `65` meshes (`Cap`: 26, `Rail`: 26, `Seg`: 13)
- `SM_SkyBlade_*` / `SM_SkySpire_*`: `22` meshes

---

## 2. Why the Current Scene Looks Basic — Root Causes

1. **870 Unbatched Draw Calls:** Every leaf card, mullion, bridge rail segment, and stair tread exports as its own separate Three.js mesh and draw call. That hurts CPU overhead and frustum efficiency with zero visual gain. Joining static meshes sharing the same material cuts draw calls dramatically (target `≤ 30–60` per hero module).
2. **512×512 Textures Stretched Too Far:** Stretching 512 px repeating stone/mountain textures over a `440 m` terrain basin creates visible tiling and soft close-up detail. Upgrading hero surfaces to **`1024×1024`** packed PBR sets (with macro color break-up) drastically increases realism.
3. **13 Untextured Materials:** `MAT_Foliage_Hedge`, `MAT_Foliage_Broadleaf`, `MAT_Foliage_CanopyDark`, `MAT_Stone_Border`, `MAT_Timber_Deck`, `MAT_Water_*`, `MAT_Distant_Planet`, and emissives ship with flat constant colors (which even caused hedges/shrubs to wash white until patched in `AssetLoader.tsx`).
4. **Simplified Boxy Building Architecture:** `SM_Pav` and `SM_Citadel` rely on stacked straight boxes with small bevels rather than curved floor decks, deep interior lobbies, visible columns/ceiling coves, angled diagrid exoskeletons, and detailed entry sequences.
5. **Flat Intersecting Leaf Cards:** Flat X-plane quads betray edges close-up. Curving/cambering leaf-sprig meshes and enriching the `1024×1024` botanical sprig texture with twigs and multi-tone shaded blades gives organic depth.
6. **Collider Mismatches (`CentralHubScene.tsx`):** A single flat ground slab covers the entire valley (making the East river channel invisibly solid), and portal cradle colliders did not rotate/scale cleanly across all 5 gateway variants.
7. **Legacy Unused File:** `public/assets/buildings/portal_gate_base.glb` (`117 KB`, 1,656 tris) is an obsolete rectangular Phase 1 arch and should be deprecated once the modular Stargate portal (`hub_stargate_portal.glb`) ships.

---

## 3. Existing Humanoid Rig Assessment (`humanoid_rigged.glb`)

- **Skeleton:** `1` skin, `13` joints (`Hips`, `Spine`, `Chest`, `Neck`, `Head`, `UpperArm.L/R`, `ForeArm.L/R`, `Thigh.L/R`, `Shin.L/R`).
- **Mesh:** `28` primitives, `5,180` triangles, `7` cleanly named PBR material slots (`CHAR_*`) supporting dynamic tinting across *The Engineer*, *The Explorer*, and *The Synth*.
- **Animation Clips (verified present with 39 channels each):**
  - `Idle`: `2.542 s`
  - `Walk`: `1.042 s`
  - `Run`: `0.708 s`
  - `Jump`: `0.667 s`
  - `Land`: `0.542 s`
- **Verdict:** **Suitable & kept intact** per Section 8 (*"Do not create a replacement character if the existing rig is suitable"*). Visually stylized rather than photoreal, noted honestly as an optional future high-poly swap.

---

## 4. Phase 3 Vertical Slice Remediation Plan
Build and integrate **3 separate, material-batched, 1024px-textured modular GLBs** replacing the weakest areas of Central Hub:
1. `public/assets/buildings/hub_aero_pavilion.glb` — Curved Research Pavilion with real visible interior, diagrid mullions, warm-gold ceiling coves, solar roof louvers, and entry stair terrace.
2. `public/assets/portals/hub_stargate_portal.glb` — Detailed Meridian Stargate Turbine Gateway with curved arched cradles, bolted outer flanges, 24 beveled chevrons, relay domes with ground power conduits, and stepped radial dais.
3. `public/assets/environments/central-hub/hub_landscape_slice.glb` — Organic Riverbank Botanical Garden Slice with curved stone parterre edging, stratified rock cliffs, arched glass-titanium pedestrian bridge, **cambered 1024px leaf-sprig broadleaf trees**, benches, and warm-gold curved lamps.
