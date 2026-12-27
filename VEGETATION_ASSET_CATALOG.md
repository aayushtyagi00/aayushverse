# VEGETATION_ASSET_CATALOG.md — Phase 5 Botanical Inventory

> All stylized low-poly faceted tree canopies in `WORLD 01 — Central Hub` have been replaced via `hidePrefixes` with **3 distinct, instanced, Blender 5.3.1–prepared species** plus **4 Poly Haven CC0 groundcover/shrub scans**.

---

## 1. Tree Species (GPU `InstancedMesh` — `7` draw calls for `66` trees!)

| Asset | Source / Provenance | License | Draw Calls | Tris / Tree | File Size | Height | Instances in Hub | Role |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| `public/assets/external/models/hero_broadleaf_tree.glb` | Poly Haven `island_tree_02` (Rob Tuytel & Rico Cilliers), decimated **96%** in Blender 5.3.1 (`1,072,212` → `43,522` tris; `7,446` intact scanned leaves) | CC0 1.0 | **3** (`Bark`, `Branches`, `Leaves`) | `43,522` | `8.28 MB` | `8.2 m` | `18` | Hero foreground & midground park canopy trees |
| `public/assets/external/models/hero_pine_tree.glb` | Original Blender 5.3.1 tree + Poly Haven CC0 `chinese_cedar_bark` 1K PBR + `p5_pine_sprig_1k.png` alpha-cutout cambered needle sprays (NOT stacked cones!) | CC0 1.0 / Project-owned | **2** (`Bark`, `Needles`) | `4,416` | `2.57 MB` | `13.6 m` | `36` | Mid/Far alpine conifer forest belt covering valley flanks & foothills |
| `public/assets/external/models/hero_flowering_tree.glb` | Original Blender 5.3.1 forked tree + Poly Haven CC0 `chinese_cedar_bark` 1K PBR + `p5_blossom_sprig_1k.png` (ivory/Warm-Gold blossoms + sage leaves) | CC0 1.0 / Project-owned | **2** (`Bark`, `Canopy`) | `1,532` | `2.62 MB` | `6.8 m` | `12` | Decorative ornamental accents flanking gardens & portals |

**Combined Forest Render Cost:** **`66` lush multi-species trees** in only **`7` GPU draw calls** (automatically halved on `LOW` graphics preset via `InstancedExternalProp`).

---

## 2. Understory, Shrubs, Ferns & Planters (Phase 4 CC0 Retained)

| Asset | Author | License | Draw Calls Used | Instances in Hub | Role |
| --- | --- | --- | ---: | ---: | --- |
| `fern_02_1k.gltf` (`fern_02_b`) | Rob Tuytel, Rico Cilliers | CC0 1.0 | `1` | `52` *(incl. 30 inside cedar planters)* | Shaded riverbank & planter ferns |
| `shrub_03_1k.gltf` (`shrub_03_a`) | Rico Cilliers | CC0 1.0 | `1` | `26` *(incl. 10 inside cedar planters)* | Organic esplanade shrubs |
| `shrub_sorrel_01_1k.gltf` (`shrub_sorrel_01_b`) | Rico Cilliers | CC0 1.0 | `1` | `12` | Groundcover tufts breaking lawn edges |
| `planter_box_01_1k.gltf` | James Ray Cock | CC0 1.0 | `1` | `10` | Architectural cedar planters lining walkway |

---

## 3. Optimization & LOD Strategy
- **Alpha-Cutout Foliage:** All leaf/needle/blossom meshes enforce `alphaTest: 0.4`, `transparent: false`, `depthWrite: true`, `side: DoubleSide` in `InstancedExternalProp` — eliminating alpha-sorting shimmer and producing crisp dappled shadows.
- **Scale & Quality Scaling:** `LOW` graphics preset skips every second instance (`50%` density) and disables shadow casting on understory foliage.
- **Future LOD1 Note:** `hero_broadleaf_tree.glb` is currently `8.28 MB` / `43.5k` tris per instance; adding a Draco/meshopt compressed LOD1 (~`6k` tris) for far distances is recommended as an optional Phase 6 optimization if targeting mobile/integrated GPUs.
