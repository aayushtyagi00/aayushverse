# CENTRAL_HUB_VISUAL_REDESIGN.md — Theme-Locked Revision & Benchmark Plan

> **Status:** DESIGN LOCKED — awaiting review before building the next Blender benchmark upgrade.  
> **Note on Existing Blender Scene:** The current `blender/source/central_hub_v2_benchmark.blend` proved composition, valley scale, branching alpha-card foliage, and the circular Stargate turbine concept — **however**, it still needs a targeted theme-lock revision (shifting off pure beige/grey/blue onto the official **#101B2A / #263C50 / #DDE5E8 / #48D6CE / #F0B96A** palette, softening/curving the building geometry further, upgrading the terrain/riverbed realism, and enriching the Stargate portal housing & hero camera composition). Phase 1 gameplay systems remain 100% preserved.

---

## 1. Revised Central Hub Design Vision (Master Theme Applied)

### Palette Rebalance
- **Grand Esplanade & Towers:** Shift from flat warm sand-gray to crisp satin **Titanium Silver (`#DDE5E8`)** with recessed **Steel Blue (`#263C50`)** curtain walls, **Midnight Navy (`#101B2A`)** structural frames & shadow louvers, **Warm Gold (`#F0B96A`)** trim/uplights, and restrained **Technology Teal (`#48D6CE`)** pool lines & portal iris.
- **Water & River:** Deep **Midnight Navy → Steel Blue** reflective channel catching subtle `#48D6CE` specular glints and golden sky bounce.
- **Mountains & Valley:** Rugged stratified **Steel Blue granite** crags softened with sunlit alpine olive-emerald moss slopes & valley mist (zero uniform smooth green hills).

### Key Architectural Upgrades Over Current Blockout
1. **Twin-Tower Nexus Citadel → Curved Titanium-Silver Sanctuary:**
   - Add **swept curved shoulder facades** and **layered aerodynamic titanium fins** (less boxy slab towers).
   - Introduce **Warm Gold (`#F0B96A`)** recessed soffit lighting coves & stepped atrium louvers framing a crisp **Technology Teal (`#48D6CE`)** central beacon.
2. **Hero Stargate Turbine Portal → Precision `#F0B96A` Gold & `#48D6CE` Teal Gateway:**
   - Replace blocky cradle boxes with **sculpted curved arched titanium cradles** hugging the circular ring.
   - Deepen the **24 radial chevron blades**, bolted Midnight Navy inner collar, Warm Gold outer segmented housing, subtle plasma light curtains rising from the stepped circular dais, and detailed domed relay pylons with exterior cable conduits.
3. **Hero Building (Terraced River Pavilion) → Curved Glass & Titanium Research Wing:**
   - Smooth rounded **curved Titanium Silver balcony bullnoses**, deeper dark **Midnight Navy** window mullions, visible interior ceiling ribs & warm gold pendant coves, hanging alpha-cutout botanical greenery spilling into the river valley, and a clean curved skylight atrium grounded squarely on structural steel arches.
4. **Landscaped Environment Section:**
   - Break up rectangular lawn boundaries into **organic curved stone parterres**, tiered planted hedges, rocky shoreline ledges along the winding river, sleek curved pedestrian bridge with warm gold handrail strip lights, custom benches (curved timber + Midnight Navy steel ribs), and atmospheric valley fog separating foreground, midground, and distant fluted mountain spires.

---

## 2. The 4-Piece Blender Quality Benchmark (Required Before Mass Generation)

Do **not** generate all 5 portals or Worlds 02–06 yet. First produce and verify **exactly these 4 theme-locked pieces** inside Blender:

| # | Benchmark Piece | Quality Target | Key Materials Used | Acceptance Check |
| --- | --- | --- | --- | --- |
| **1** | **One Fully Detailed Futuristic Building** (*Terraced River Research Pavilion*) | Curved titanium cantilevered decks, visible interior ceiling lights & columns, recessed Midnight Navy mullions, seated parabolic skylight roof, cascading alpha-cutout greenery. | `#DDE5E8` Titanium, `#101B2A` Navy steel, Glass, Warm Wood, `#F0B96A` interior cove, Leaf Cards | Reads as a real hero building at 8 m close-up and 60 m wide view — zero flat untextured walls. |
| **2** | **One Fully Detailed Portal** (*Hero Developer City Stargate*) | Sculpted curved cradle buttresses, segmented Warm Gold turbine outer ring, 24 beveled Midnight Navy/Titanium chevrons, layered Technology Teal plasma iris, stepped dais with radial staircases & detailed relay domes. | `#F0B96A` Warm Gold, `#263C50` Steel Blue, `#DDE5E8` Titanium, `#48D6CE` Teal plasma | Matches Panel C silhouette & lighting drama; looks engineered, not primitive. |
| **3** | **One Landscaped Environment Section** (*Riverfront Garden Esplanade*) | Curved stone garden beds, winding rocky emerald-blue river bank, arched pedestrian bridge, branching broadleaf trees with dense layered alpha-cutout leaf sprigs, curved benches & Warm Gold architectural lamps. | Travertine-silver stone, stratified granite/moss rock, alpha-cutout foliage, animated water | Zero rectangular lawn cutoffs, zero cone trees, zero floating trunks/rocks. |
| **4** | **One Cinematic Camera Render** (*Full Composed Hero Shot*) | Golden-morning sunlight, crisp raking architectural shadows, controlled atmospheric valley haze, subtle distant skyline & alpine spires, AgX Medium-High Contrast color grade. | Full locked 5-color palette verified visually | Looks like a premium open-world sci-fi game key frame — Teal ≤ 10% of frame! |

---

## 3. First High-Quality Asset Production List (Post-Benchmark Approval)

Once the 4-piece benchmark above is visually approved, produce Central Hub assets in this disciplined order:

| Priority | Asset ID | File Target | Classification | Shared Reuse |
| --- | --- | --- | --- | --- |
| **P0** | `SM_Hub_Pavilion_Hero` | `buildings/hub_river_pavilion.glb` | Hero Building | Reference standard for Worlds 02–05 |
| **P0** | `SM_Portal_Stargate_Hero` | `buildings/stargate_portal_hero.glb` | Hero Portal | Base rig for all 5 Hub + 5 return portals |
| **P0** | `SM_Hub_Citadel_Core` | `environments/central-hub/hub_citadel.glb` | Hero Landmark | Central Hub North focal anchor |
| **P1** | `SM_Env_RiverGarden_Slice` | `environments/central-hub/hub_landscape.glb` | Terrain & River | Sets ground/bridge/mountain quality bar |
| **P1** | `SM_Tree_Broadleaf_A/B` | `props/tree_broadleaf_a.glb`, `_b.glb` | Instanced Foliage | Shared across Hubs, Dev City, HQ, Museum |
| **P1** | `SM_Shrub_Cluster_A/B` | `props/shrub_cluster_a.glb` | Instanced Foliage | Gardens, riverbanks, pavilion planters |
| **P2** | `SM_Rock_Stratified_A/B/C` | `props/rock_stratified_a.glb` | Instanced Prop | Riverbanks, cliffs, AI Island shoreline |
| **P2** | `SM_Prop_StreetLamp` | `props/street_lamp_gold.glb` | Modular Prop | Esplanade & Dev City walkways |
| **P2** | `SM_Prop_Bench_Curved` | `props/bench_curved.glb` | Modular Prop | All plazas & museum atrium |
| **P2** | `SM_Prop_Kiosk_Terminal` | `buildings/kiosk_terminal.glb` | Modular Interactive | All interactive `[ E ]` stations |

---

## 4. Next Action Gate

Confirm this **Master Visual Theme Lock** (`#101B2A`, `#263C50`, `#DDE5E8`, `#48D6CE`, `#F0B96A`), the **4-panel Reference Study**, and the **4-piece Central Hub Benchmark Scope**, and I will build and render the **theme-locked 4-piece benchmark** in Blender first — **without** touching Phase 1 gameplay systems or mass-generating the remaining districts.
