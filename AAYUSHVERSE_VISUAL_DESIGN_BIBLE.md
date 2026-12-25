# AAYUSHVERSE — Visual Design Bible

> **Phase:** 2 (Pre-Production Blueprint)  
> **Version:** 1.0  
> **Last Updated:** 2026-12-25  
> **Target Hardware:** Desktop-first (baseline RTX 5050 8 GB VRAM / 16 GB RAM, scalable `LOW` / `MEDIUM` / `HIGH`)  
> **Engine Preservation:** Next.js 15 + React Three Fiber + Three.js (`ACESFilmicToneMapping`) + Rapier physics  
> **Reference Status:** *No uploaded reference images were attached to the Phase 2 prompt.* This bible establishes our concrete baseline from the written creative direction plus verified AAYUSHVERSE V2 (`new.aayushtyagi.live`) and V1 (`www.aayushtyagi.live`) visual DNA. Upload reference moodboards before Phase 3 modeling if you want specific architectural silhouettes, foliage, or lighting ratios tuned further.

---

## 1. Overall Art Direction

**Genre Identity:** *Architectural Solarpunk-Sci-Fi Frontier* — grounded, believable engineering architecture set inside dramatic coastal mountain basins and elevated islands, infused sparingly with precision holographic optics.

**Guiding Pillars:**
1. **Monumental Realism First, Sci-Fi Second** — Concrete, travertine, anodized aluminum, structural steel, and tinted architectural glass carry 85% of the frame. Luminous emissive accents stay under 10–15% of any surface area so emissives *read* like precision instrumentation rather than cyberpunk noise.
2. **Every District Looks Like a Different Biome & Era of Engineering** — Visitors should know which district they are in from silhouette, sky color, rock/ground material, and vegetation alone — before reading a single sign.
3. **Human Scale Anchors Grand Landmarks** — Player eye height (`~1.65 m`), handrail heights (`1.05 m`), doorway clearances (`2.8–4.2 m`), stairs (`0.18 m` rise / `0.32 m` run), and bollards (`0.9 m`) stay rigorously real-world so towering landmarks feel awe-inspiring instead of toy-like.
4. **Clear Navigation via Sightlines & Leading Lines** — Glowing floor inlay conduits, bridge balustrades, framed portal arches, and distant beacon silhouettes guide the eye organically without flooding the world with floating UI clutter.

**Explicitly Avoid:**
- Flat low-poly primitive buildings or untextured monochrome boxes.
- Excessive neon bloom covering every edge.
- Repetitive copy-pasted skyscrapers with identical facades.
- Cartoonish saturated greens/blues or plastic-shiny materials (`roughness < 0.2` on concrete/stone).
- Heavy post-processing chains that crush frame rate on 8 GB VRAM.

---

## 2. World Color Palette

### Global Structural Base (Shared DNA Across All 6 Districts)
| Role | Hex | sRGB Feel | Usage |
| --- | --- | --- | --- |
| Deep Slate Concrete | `#202938` | Cool architectural charcoal | Primary slabs, plinths, retaining walls |
| Light Cast Concrete | `#8e97a3` | Warm-cool poured concrete | Facade ribs, canopy soffits, bridge piers |
| Brushed Gunmetal | `#2d3748` | Anodized steel / titanium | Mullions, structural trusses, terminal frames |
| Architectural Glass | `#94b8d0` | Tinted low-iron glazing | Curtain walls, skywalk balustrades |
| Natural Basalt Rock | `#262b33` | Weathered coastal cliff | Island undersides, mountain ridges |
| Conifer Foliage | `#214a3e` | Desaturated alpine pine | Trees, perimeter planters, distant forests |

### District Accent & Atmosphere Matrix
| District | Code | Primary Accent | Secondary | Sky Zenith → Horizon | Signature Atmosphere |
| --- | --- | --- | --- | --- | --- |
| **Central Hub** | `WORLD 01` | `#38bdf8` (Frontier Cyan) | `#d5f76a` (V2 Spark Lime) | `#0b172a` → `#3a6287` | Golden-blue dusk coastal basin, mist drifting around distant peaks |
| **Developer City** | `WORLD 02` | `#22d3ee` (Precision Aqua) | `#60a5fa` (Blueprint Blue) | `#0e1c2f` → `#3d6c8f` | Crisp high-altitude overcast-daylight engineering campus |
| **Project HQ** | `WORLD 03` | `#d5f76a` (V2 Acid Lime) | `#e2e8f0` (Gallery Alabaster) | `#121b20` → `#44594c` | Warm sunlit museum-expo campus with architectural limestone + glass |
| **AI Research Island** | `WORLD 04` | `#a78bfa` (Neural Violet) | `#22d3ee` (Synapse Cyan) | `#0a0d22` → `#2f2664` | Twilight bioluminescent obsidian glass observatory |
| **Achievement Museum** | `WORLD 05` | `#d4b072` (V1 Champagne Gold) | `#f5e6c8` (Warm Travertine) | `#16141a` → `#4f3f30` | Warm gallery golden-hour stone hall with focused track lighting |
| **Communication Tower** | `WORLD 06` | `#f59e0b` (Signal Amber) | `#38bdf8` (Horizon Cyan) | `#0d1526` → `#593e50` | High-altitude sunset-to-dusk sky-deck above coastal clouds |

---

## 3. Architecture & Building Design Language

- **Massing:** Chamfered brutalist-futuristic podiums supporting cantilevered glass-and-steel pavilions (strong horizontal roof planes, deep soffit overhangs `1.5–2.8 m`, recessed glazing).
- **Structural Rhythm:** 4 m modular structural bays (`4 m × 4 m` facade grid, `4 m` or `6 m` floor-to-floor height) with vertical anodized fins (`0.18 m × 0.45 m`) to catch directional sunlight.
- **Chamfers & Bevels:** Every hero architectural edge uses a subtle bevel (`0.03–0.08 m`, 1–2 segments + weighted normals) so specular highlights trace real silhouettes instead of razor-sharp CG corners.
- **Roof Details:** Never flat empty slabs — populate with recessed skylights, solar louver banks, subtle HVAC/cooling manifolds, lightning spires, and perimeter parapet lips (`0.45 m` high).
- **Interiors & Thresholds:** Every building intended to be entered or inspected uses wide glazed curtain walls (`opacity`/`transmission` balanced for real-time WebGL) with visible interior lighting planes, structural columns, and floor-level display desks so interiors read coherently from outside.

---

## 4. Material Standards (PBR Metallic-Roughness)

All Blender assets export using **Principled BSDF** strictly wired to Three.js glTF-compatible Metallic/Roughness channels (no procedural Blender-only shader nodes left unbaked!).

| Material ID | Surface | Base Color Range | Metallic | Roughness | Notes |
| --- | --- | --- | --- | --- | --- |
| `MAT_Concrete_Plaza` | Poured plaza slabs | `#263040`–`#3a4658` | `0.0` | `0.62–0.84` | Tiled 2K ORM + normal seam map |
| `MAT_Concrete_Arch` | Architectural white/gray facade | `#7f8a96`–`#b4bcc4` | `0.0` | `0.58–0.78` | Form-tie dimples + subtle weathering |
| `MAT_Travertine_Gallery` | Museum stone | `#4c4338`–`#c6b9a5` | `0.0` | `0.48–0.68` | Subtle porous vein normal map |
| `MAT_Metal_Anodized` | Mullions, trims, trusses | `#1f2836`–`#374151` | `0.85–0.95` | `0.28–0.44` | Brushed anisotropic-style roughness |
| `MAT_Metal_Champagne` | Museum frames, orbital beacon | `#c9a96e` | `0.92` | `0.22–0.32` | Preserves V1 portfolio accent |
| `MAT_Glass_Arch` | Curtain walls, skywalks | `#7ea8c4` | `0.05` | `0.06–0.12` | Alpha blend (`0.22–0.42`) or thin glass shader in R3F |
| `MAT_Rock_Basalt` | Cliffs & mountains | `#232931`–`#3b444f` | `0.0` | `0.85–0.96` | World-aligned triplanar/macro rock texture |
| `MAT_Foliage_Pine` | Conifer needles | `#1c4034`–`#2c5a46` | `0.0` | `0.78–0.92` | Alpha-cutout needle cards on layered branches |
| `MAT_Emissive_<District>` | Floor conduits, portal cores | District Accent | `0.0` | `0.15` | Emissive strength `1.2–1.8` in Three.js (`toneMapped: false` sparingly) |

---

## 5. Lighting Direction & Atmospheric Depth

- **Primary Key Light (Sun):** Single crisp directional shadow-casting light per district at `22°–38°` elevation so long architectural shadows sculpt plazas, colonnades, and mountain ridges.
- **Sky / Ground Fill:** `hemisphereLight` paired to each district's sky dome zenith and horizon color so shadowed concrete stays rich blue-slate / warm-umber instead of pure black.
- **Practical Accent Lights:** Strictly budgeted `pointLight` pools **only** at hero portals, central landmark hologram, and interior exhibition walls (keep active shadow-less `pointLight` count ≤ 8 per district to stay silky smooth on RTX 5050).
- **Atmospheric Depth:** Distance fog (`fogNear: 44–55 m`, `fogFar: 165–240 m` expanding with larger Blender terrain!) matching the sky dome horizon seamlessly hides outer ocean edges and layers distant mountain ridges into foreground / midground / background bands.
- **Color Management:** `ACESFilmicToneMapping`, exposure `1.04–1.12`. Avoid heavy full-screen bloom passes; use soft emissive geometry + transparent light-cone meshes for volumetric shafts.

---

## 6. Landscape, Water & Vegetation Style

- **Terrain Framing:** Every island sits inside a natural coastal basin or caldera framed by 360° layered mountain silhouettes (`120 m – 320 m` distant ring) so the player never stares into an empty void.
- **Island Edges:** Replace flat vertical cylinder sides with stepped basalt retaining walls, terraced cliff overhangs, coastal rock boulders, and cantilevered steel viewing balconies.
- **Water:** Custom animated GLSL coastal ocean shader (`WaterPlane.tsx`, enhanced later with Fresnel horizon reflection + shoreline foam mask around island radius) plus shallow reflecting pools inlaid directly into plaza terraces.
- **Vegetation:** Real-world silhouette *layered architectural pines / cypress / ornamental broadleaf shrubs* placed naturally in recessed concrete planters, coastal cliff ledges, and background mountain treelines — instanced heavily (`InstancedMesh`) with subtle vertex wind sway.

---

## 7. Portal & Interactive Terminal Design Language

- **Portals (`7.8 m` wide × `8.2 m` tall monumental arches):** Identical recognizable engineering frame across all six worlds (paired chamfered monolith pylons, deep upper lintel with district sign, inner rotating gyro-ring, subtle ground energy strip), **differentiated visually by district accent color, inlay material, and floating crest icon**.
- **Interactive Terminals:** Waist-to-eye-height cantilevered monolith kiosks (`1.8 m` tall) with angled dark glass screen, soft floor halo ring (`r = 1.35 m`), and restrained rotating beacon diamond. Always placed with a `≥ 2.5 m` unobstructed approach cone.
- **Signage:** High-contrast architectural typography matching Space Grotesk + JetBrains Mono — dark charcoal panels, thin accent rule, zero cluttered paragraphs inside 3D world space.

---

## 8. Interior Design Language

- **Developer City Labs:** Clean exposed-truss labs with dark epoxy floors, glazed viewing galleries, backlit tech wall panels, and central display holo-tables.
- **Project HQ Pavilions:** Open-air sunlit/spotlit exhibition galleries framed around a hero `5.6 m × 3.2 m` display screen (real project photography where verified, clean UI mockups elsewhere) and low pedestal benches.
- **Achievement Museum:** Quiet gallery modernism — warm travertine slabs, deep recessed track-lighting coves, champagne-gold frames (`4.75 m × 3.5 m`), velvet-matte center runner, and physical milestone plinths.
- **Communication Tower:** Open panoramic sky-deck ringed by low glass windscreens, central rotating gold polyhedron monument (V1 portfolio homage), and angled transmission consoles facing outward over the mountain horizon.

---

## 9. UI & Environmental Visual Consistency

- All 2D HUD panels (`hud-panel`, glassmorphic obsidian `#0a101c` at `78–84%` opacity, `1 px` slate border) echo the **exact same color palette** as the active district's 3D accent color.
- Font pairing remains uniform from 3D portal signage to HTML HUD: **Space Grotesk** (headings/landmarks) + **JetBrains Mono** (codes, coordinates, specs, prompts).
- All interactive world prompts stay minimal (`[ E ] INTERACT · <Label>`). Detailed case studies, live simulators, and forms open inside clean HUD overlays so the 3D world remains calm and cinematic.
