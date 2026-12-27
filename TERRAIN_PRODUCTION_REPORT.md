# TERRAIN_PRODUCTION_REPORT.md — Phase 5 Alpine Mountain Range

> **Asset:** `public/assets/environments/central-hub/hub_alpine_mountains.glb`  
> **Source:** `blender/source/phase5_mountains.blend` (Blender 5.3.1)  
> **Replaces:** Legacy `HUB_BATCH_MAT_Alpine_RockMoss` smooth ridge ring inside `hub_v3_world.glb` (hidden via `hidePrefixes`).

---

## 1. Technical Specifications
| Metric | Value |
| --- | ---: |
| **World Footprint** | `680 m × 680 m` |
| **Subdivision Grid** | `144 × 144` (center sanctuary basin cutout skipped to prevent Z-fighting) |
| **Triangles** | `39,680` |
| **Draw Calls** | **`1`** |
| **GLB File Size** | `2.03 MB` |
| **Peak Elevation** | `109.0 m` (soft `tanh` cap — broad glacial alpine peaks, zero needle spikes!) |
| **Basin Floor** | `-2.2 m` flat under playable `±58 × ±82 m` Central Hub |

---

## 2. Sculpting & Procedural Synthesis Method
1. **Ridged Multifractal Heightfield (6 Octaves):** Rotated multi-octave fBM value noise (`n^1.65`) weighted progressively for authentic craggy granite spurs, erosion gullies, and asymmetric flanking ridgelines.
2. **Hero Glacial Saddle Composition:** Carved a deliberate valley saddle behind the North Citadel center (`X ∈ [-74, +74]`) so sunlight, blue alpine sky, and distant peaks shine cleanly between the Twin Towers.
3. **Altitude & Slope-Blended Albedo (`p5_alpine_terrain_albedo.png`):**
   - Lower slopes (`< 18 m`): emerald pine-forest & meadow green (`#264a29` → `#456336`).
   - Mid/steep slopes (`> 18 m` or slope `> 0.30`): warm/cool slate granite (`#706d69` / `#40474f`).
   - Upper ridge caps (`> 62 m` upward-facing): sunlit alpine snow dust (`#e0eaf5`).
4. **Photoreal Detail Normal:** Tiled **Poly Haven CC0 `cliff_side` normal map** (`18×18`, strength `0.92`) layered cleanly over the macro terrain for crisp rock micro-shadows.
5. **Foreground Foothill Blending:** Paired with Phase 4 instanced **`rock_face_01`** stratified cliff scans (`10` instances) and **`rock_moss_set_01`** mossy boulders (`22` instances) plus **`36` tall alpine pines** climbing the lower slopes.

---

## 3. Verification Render
- **Blender Terrain Render:** `phase5/blender_p5_terrain.png` (inspected via `read_file` — confirmed crisp snow-dusted ridges, glacial saddle, emerald forested lower slopes, and zero clipped peaks).
