# ASSET_CATALOG.md — Phase 4 Professional Environment Asset Catalog

> **Primary Library:** [Poly Haven](https://polyhaven.com/) — 100% **CC0 1.0 Universal (Public Domain)** verified via live Poly Haven API (`api.polyhaven.com`).  
> **Zero Unverified Rips:** Every asset below is verified CC0, stored locally under `public/assets/external/` via [`scripts/fetch-polyhaven-cc0.mjs`](scripts/fetch-polyhaven-cc0.mjs) (zero fragile runtime CDN fetches), and attributed transparently to its original author(s).  
> **Blender MCP Status:** Blender Lab MCP (`127.0.0.1:9876`) was offline after restart during Phase 4 download; custom Blender-authored hero architecture (`hub_v3_world.glb`, `hub_aero_pavilion.glb`, `hub_stargate_portal.glb`, `hub_landscape_slice.glb`) is preserved intact and upgraded live inside React Three Fiber with these CC0 PBR texture sets, real CC0 HDRI reflections, and `THREE.InstancedMesh` photoreal 3D props/foliage.

---

## 1. Asset Requirement Matrix (Central Hub — `WORLD 01`)

| Category | Requirement | Strategy |
| --- | --- | --- |
| **Sky & IBL** | Crisp sunlit alpine daylight sky + real physical reflections on Titanium, Gold & Glass | Poly Haven 1K `.hdr` equirectangular sky (`<Environment>`) |
| **Environment — Rocks & Cliffs** | Realistic alpine boulders & stratified valley cliffs | Poly Haven CC0 1K glTF scans instanced via `THREE.InstancedMesh` |
| **Environment — Vegetation** | Organic photoreal ferns, flowering shrubs & groundcover tufts | Poly Haven CC0 1K glTF botanicals instanced via `THREE.InstancedMesh` |
| **Environment — Props** | Architectural stone/timber plaza planters | Poly Haven CC0 1K glTF props lining the Grand Esplanade |
| **Terrain & Architecture PBR** | Real 1K Diffuse / OpenGL Normal / Roughness maps for esplanade paving, alpine mountain cliffs, grassy lawns & brushed titanium/metal | Poly Haven CC0 1K JPG sets applied cleanly onto `CentralHubScene` GLB materials |
| **Hero Architecture** | Monumental Twin-Tower Citadel, Horizon Research Pavilion, Meridian Stargate Portal | Existing original Blender 5.3.1 hero GLBs retained & enhanced with CC0 PBR maps + real HDRI |

---

## 2. Selected & Downloaded CC0 Assets

### A. HDRI Environment Lighting (`public/assets/external/hdri/`)

| Asset ID | Name | Source URL | Author(s) | License | Format & Res | Size | Intended Use |
| --- | --- | --- | --- | --- | --- | ---: | --- |
| `drakensberg_solitary_mountain_puresky` | Drakensberg Solitary Mountain (Pure Sky) | https://polyhaven.com/a/drakensberg_solitary_mountain_puresky | Dimitrios Savva, Jarod Guest | CC0 1.0 | `.hdr` (1K equirectangular) | `1.03 MB` | Central Hub daylight IBL reflections on Titanium, Gold, Glass & Water |

### B. Photoreal 3D Models (`public/assets/external/models/`, Instanced via `THREE.InstancedMesh`)

| Asset ID | Name | Source URL | Author(s) | License | Format | Ref Polycount* | 1K Bundle Size | Intended Use |
| --- | --- | --- | --- | --- | --- | ---: | ---: | --- |
| `rock_moss_set_01` | Rock Moss Set 01 | https://polyhaven.com/a/rock_moss_set_01 | Kless Gyzen | CC0 1.0 | glTF 2.0 (1K) | 63,127 | `1.85 MB` | Mossy boulders lining riverbank, pools & garden beds |
| `rock_face_01` | Rock Face 01 | https://polyhaven.com/a/rock_face_01 | Dario Barresi | CC0 1.0 | glTF 2.0 (1K) | 20,174 | `2.91 MB` | Stratified rock cliff accents anchoring valley foothills |
| `fern_02` | Fern 02 | https://polyhaven.com/a/fern_02 | Rob Tuytel, Rico Cilliers | CC0 1.0 | glTF 2.0 (1K) | 6,232 | `1.09 MB` | Photoreal riverbank & shaded garden ferns |
| `shrub_03` | Shrub 03 | https://polyhaven.com/a/shrub_03 | Rico Cilliers | CC0 1.0 | glTF 2.0 (1K) | 16,955 | `1.55 MB` | Organic landscaped shrubs replacing flat hedge primitives |
| `shrub_sorrel_01` | Shrub Sorrel 01 | https://polyhaven.com/a/shrub_sorrel_01 | Rico Cilliers | CC0 1.0 | glTF 2.0 (1K) | 3,319 | `1.13 MB` | Lush grass/lawn edge groundcover tufts |
| `planter_box_01` | Planter Box 01 | https://polyhaven.com/a/planter_box_01 | James Ray Cock | CC0 1.0 | glTF 2.0 (1K) | 8,094 | `2.23 MB` | Architectural esplanade & pavilion entry planter boxes |
| `hero_broadleaf_tree` *(derived from `island_tree_02`)* | Island Tree 02 (Decimated in Blender 5.3.1) | https://polyhaven.com/a/island_tree_02 | Rob Tuytel, Rico Cilliers | CC0 1.0 | GLB (1K, 3 draw calls) | 1,072,212 → **`43,522`** | `8.28 MB` | 18 instanced photoreal broadleaf trees replacing all stylized Central Hub trees |

*\*Polycount reflects Poly Haven catalog reference count; actual 1K exported `.gltf` triangle counts are audited locally via `node scripts/audit-glb.mjs` / glTF JSON inspection.*

### C. Seamless 1K PBR Texture Sets (`public/assets/external/textures/`)

| Asset ID | Name | Source URL | Author(s) | License | Maps (1K JPG) | Bundle Size | Intended Use |
| --- | --- | --- | --- | --- | --- | ---: | --- |
| `granite_tile` | Granite Tile | https://polyhaven.com/a/granite_tile | Charlotte Baglioni | CC0 1.0 | Diffuse + NorGL + Rough | `1.85 MB` | Grand Esplanade & circular plaza ashlar paving upgrade |
| `brushed_concrete_03` | Brushed Concrete 03 | https://polyhaven.com/a/brushed_concrete_03 | Amal Kumar | CC0 1.0 | Diffuse + NorGL + Rough | `2.45 MB` | Citadel podium & Horizon Pavilion structural concrete |
| `cliff_side` | Cliff Side | https://polyhaven.com/a/cliff_side | James Ray Cock, Jenelle van Heerden, Dario Barresi | CC0 1.0 | Diffuse + NorGL + Rough | `2.19 MB` | Alpine mountain basin walls & distant ridges |
| `mossy_rock` | Mossy Rock | https://polyhaven.com/a/mossy_rock | Rob Tuytel | CC0 1.0 | Diffuse + NorGL + Rough | `2.77 MB` | Riverbank granite boulders & lower rocky slopes |
| `leafy_grass` | Leafy Grass | https://polyhaven.com/a/leafy_grass | Charlotte Baglioni | CC0 1.0 | Diffuse + NorGL + Rough | `3.03 MB` | Valley lawns & landscaped garden beds |
| `metal_plate` | Metal Plate | https://polyhaven.com/a/metal_plate | Rob Tuytel | CC0 1.0 | Diffuse + NorGL + Rough | `2.13 MB` | Brushed futuristic titanium/steel architectural trim |

---

## 3. Intentionally Rejected Candidates (Performance / License Discipline)

| Asset ID | Library | Reason Rejected |
| --- | --- | --- |
| `pine_tree_01` | Poly Haven | `17,427,094` polygons — far too dense for browser WebGL without offline Blender decimation + baking |
| `fir_tree_01` | Poly Haven | `7,853,731` polygons — exceeds real-time browser triangle budget |
| `tree_small_02` | Poly Haven | `4,652,585` polygons — exceeds real-time browser triangle budget |
| `island_tree_01/03` | Poly Haven | `3.73M – 4.76M` polygons — deferred (`island_tree_02` was decimated 96% in Blender 5.3.1 into `hero_broadleaf_tree.glb`) |
| Unverified Sketchfab / commercial rips | Sketchfab / Web | Excluded per strict licensing rule (zero editorial-only or unlicensed game assets) |
| `modular_street_seating` | Poly Haven | `7.27 MB` (14 files) — deferred in favor of leaner `planter_box_01` (`2.23 MB`) for faster first-load on live web |

---

## 4. Planned Next Upgrade (When Blender MCP Is Reconnected)
- Import Poly Haven `island_tree_01` / `jacaranda_tree` into Blender 5.3.1, decimate trunk & bake alpha-cutout branch cards down to `~8k–15k` tris, and export as an instanced `public/assets/external/models/hero_broadleaf_tree.glb`.
- Sculpt richer multi-tiered mountain silhouettes & distant futuristic skyline towers using `cliff_side` + `metal_plate` UVs baked directly inside `central_hub_v3_master.blend`.
