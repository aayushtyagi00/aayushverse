# AAYUSHVERSE — Master Visual Theme Lock

> **Status:** OFFICIAL VISUAL LOCK (v2.0)  
> **World Title:** AAYUSHVERSE — *The Developer Frontier*  
> **Style:** **Cinematic Futuristic Realism**  
> **Supersedes:** Earlier draft palettes in `AAYUSHVERSE_VISUAL_DESIGN_BIBLE.md` wherever colors or material ratios differ.  
> **Scope Rule:** All Phase 1 gameplay systems remain intact. No mass world generation starts until the theme-locked 4-piece benchmark is approved.

---

## 1. Core Creative Identity

AAYUSHVERSE must look and feel like a **premium open-world science-fiction exploration game** — grounded in real engineering materials, human-scale sightlines, believable natural landscapes, and monumental curved glass-and-metal architecture.

**What Every Frame Must Combine:**
- Realistic natural landscapes (layered mountains, coastal cliffs, winding rivers, sculpted rocks, lush botanical gardens).
- Monumental futuristic architecture with **intentional curved silhouettes**, cantilevered overhangs, deep structural fins, and recessed curtain-wall glazing.
- Detailed research facilities and interior volumes visible through glass thresholds.
- Large interconnected environments framed by atmospheric depth, clouds, and horizon haze.
- Cinematic lighting balancing crisp sunlight, cool sky bounce, and restrained warm architectural practicals.

**Explicitly Forbidden in Final Assets:**
- Cartoonish shading, flat cel colors, or toy-like proportions.
- Low-poly faceted rocks/mountains or cone-shaped placeholder trees.
- Repetitive box skyscrapers with flat untextured facades.
- Overwhelming neon strips covering every building edge (excessive cyberpunk glow).
- Raw grey untextured blockouts presented as finished scenes.

---

## 2. Official Master Color Palette (Global Lock)

| Token | Name | Hex | Role & Strict Surface Budget |
| --- | --- | --- | --- |
| `--av-navy` | **Midnight Navy** | `#101B2A` | **Primary dark foundation (20–30%)** — deep structural steel, shadow cores, UI HUD glass surfaces, recessed window frames, interior walls |
| `--av-steel` | **Steel Blue** | `#263C50` | **Secondary architectural body (20–25%)** — structural mullions, anodized cladding, distant skyline tone, slate roofs, bridge girders |
| `--av-titanium` | **Titanium Silver** | `#DDE5E8` | **Primary sunlit hero structure (35–45%)** — curved exterior shells, tower spines, travertine-silver plazas, sculptural roofs, canopy ribs |
| `--av-teal` | **Technology Teal** | `#48D6CE` | **Controlled technology accent (≤ 8–10%)** — portal irises, hologram cores, conduit seams, active terminal displays, HUD interactive focus |
| `--av-gold` | **Warm Gold** | `#F0B96A` | **Hero warmth & prestige accent (≤ 5–8%)** — Stargate bronze-gold rings, museum frames, architectural uplights, key typography markers, sunset rim highlights |

> **Golden Accent Rule:** If Technology Teal (`#48D6CE`) dominates more than ~10% of any camera frame, pull it back immediately and replace with **Titanium Silver (`#DDE5E8`)**, **Steel Blue (`#263C50`)**, or **natural stone/foliage**. Restraint makes the tech feel expensive.

---

## 3. Architectural Rules (Enforced Across All 6 Districts)

1. **Curved + Planar Contrast:** Pair sweeping curved shells/arches/fins (`Titanium Silver #DDE5E8`) against sharp dark structural recesses (`Midnight Navy #101B2A` / `Steel Blue #263C50`). Avoid pure rectangular boxes with zero bevel or curve.
2. **Deep Facade Relief (`≥ 0.4 m`):** Curtain-wall glazing must always sit recessed behind vertical louvers, cantilevered brow slabs (`1.2–2.8 m`), or structural diagrid mullions so real directional shadows carve every building.
3. **Rule of Thirds Massing:** Grounded stone/concrete **podium** (`0–6 m`), expressive glazed **mid-body** (`6–32 m`), sculpted tapered **crown/spire/canopy** (`32 m+`).
4. **Visible Interiors:** Hero pavilions, museum galleries, and labs must show floor slabs, structural columns, warm ceiling light coves, and display furniture behind low-iron glass.
5. **Human-Scale Anchors:** Player eye height `1.65 m`, handrails `1.05 m`, steps `0.18 m × 0.32 m`, benches `0.45 m` seat height, portal approach clearances `≥ 6 m`.
6. **Zero Floating Geometry:** Every tower, bridge abutment, tree trunk, bench, rock, and streetlight embeds cleanly into its terrain/plaza foundation (`-0.2 m` to `-25 m` on mountain slopes).

---

## 4. Material & PBR Standards (glTF / Three.js Parity)

All final Blender assets use **baked / packed image textures** wired directly to `Principled BSDF` Metallic-Roughness inputs so Blender EEVEE and browser WebGL render identically.

| Material Class | Albedo Anchor | Metallic | Roughness | Required Texture Maps |
| --- | --- | --- | --- | --- |
| **Brushed Titanium Cladding** | `#DDE5E8` (subtle panel variation) | `0.85–0.94` | `0.24–0.38` | Albedo, Roughness, Panel Seam Normal |
| **Architectural Light Concrete / Stone** | `#C8D0D4`–`#DDE5E8` | `0.0` | `0.56–0.76` | Albedo, Roughness, Normal (form ties/veins) |
| **Midnight Navy Anodized Steel** | `#101B2A`–`#263C50` | `0.86–0.94` | `0.28–0.44` | Albedo, Roughness, Subtle Normal |
| **Warm Gold / Brushed Brass-Bronze** | `#D6A054`–`#F0B96A` | `0.90–0.96` | `0.20–0.34` | Albedo, Roughness, Patina Normal |
| **Low-Iron Architectural Glass** | `#263C50` tint | `0.08–0.15` | `0.04–0.10` | Alpha/Transmission, Clearcoat `0.85` |
| **Granite & Moss Mountain Rock** | `#263C50` slate + `#2C4A32` moss | `0.0` | `0.84–0.96` | Stratified Albedo, Normal (macro + micro) |
| **Botanical Foliage (Alpha-Cutout)** | Sunlit olive/emerald leaf sprigs | `0.0` | `0.68–0.86` | `RGBA` Leaf-Sprig Card (`alphaTest: 0.42`, `DoubleSide`) |
| **Water (River & Reflecting Pools)** | `#184457` deep → `#48D6CE` glint | `0.10–0.18` | `0.03–0.09` | Animated GLSL ripples + Fresnel + Shoreline |
| **Technology Teal Emissive** | `#48D6CE` | `0.0` | `0.15` | Emissive strength `3.5–10` (portal core only) |
| **Warm Gold Practical Light** | `#F0B96A` | `0.0` | `0.15` | Emissive strength `4.5–7.5` (lamps, gallery uplights) |

---

## 5. Lighting & Atmospheric Composition Rules

- **Golden-Morning / Clear-Blue Cinematic Daylight (Default Hub Standard):** Crisp raking key sun (`20°–30°` elevation, warm `#FFEBD0` tint) sculpting long architectural shadows across `#DDE5E8` plazas and deep `#263C50` recesses.
- **Controlled Sky Fill:** Balanced blue-navy ambient bounce (`#101B2A` ground / `#6B94BA` sky) — **never** flat overexposed milk-white haze, and **never** pitch-black cyberpunk void.
- **Atmospheric Depth Layers:** 3-band aerial perspective:
  1. **Foreground (`0–45 m`):** High contrast, crisp PBR normals, warm gold practical accents.
  2. **Midground (`45–140 m`):** Hero citadel/pavilion silhouettes, emerald river, botanical trees.
  3. **Background (`140–500 m`):** Misty mountain ridges and distant `#263C50`–`#DDE5E8` skyline spires fading into pale atmospheric haze.
- **Color Management:** Blender `AgX` (`Medium High Contrast`) ↔ Three.js `ACESFilmicToneMapping` (`exposure ~1.04–1.08`).
