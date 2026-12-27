# CENTRAL_HUB_ENVIRONMENT_ART_DIRECTION.md — Phase 5 Art Direction

> **Theme:** Cinematic Futuristic Realism — *Not dark cyberpunk*. Bright sunlit alpine sanctuary meeting monumental glass, Titanium Silver, and Warm Gold civilization.  
> **Scope:** `WORLD 01 — Central Hub` only (`WORLD 02`–`WORLD 06` untouched in Phase 5).

---

## 1. Locked Master Palette
| Role | Hex | Usage in Phase 5 Central Hub |
| --- | --- | --- |
| **Midnight Navy** | `#101B2A` | Structural piers, observatory bases, skyscraper cores, terminal housings |
| **Steel Blue** | `#263C50` | Architectural mullions, glass shadows, skywalk underside framing |
| **Titanium Silver** | `#DDE5E8` | Swept skywalk decks, aero-spire exoskeleton ribs, Horizon Pavilion slabs, alpine snow crests |
| **Technology Teal** | `#48D6CE` | Controlled accent (≤8–10%): skywalk underside strips, spire crown collars, Stargate iris glow |
| **Warm Gold** | `#F0B96A` | Meridian Stargate bronze/gold ring, skywalk parapet rails, skyscraper crowns, ornamental flowering tree blossoms |

---

## 2. Three-Layer Depth Composition

| Layer | Distance | Elements | Purpose |
| --- | --- | --- | --- |
| **NEAR** | `0 – 40 m` | `granite_tile` esplanade paving, 3 animated GLSL turquoise reflecting pools, cedar `planter_box_01` filled with `fern_02`/`shrub_03`, `shrub_sorrel_01` lawn edges, `rock_moss_set_01` boulders, **18 photoreal `hero_broadleaf_tree.glb` trees** (`island_tree_02`), **12 ornamental flowering trees** | Tactile ground-level realism for 1st-person & 3rd-person exploration |
| **MIDDLE** | `40 – 105 m` | Twin-Tower Nexus Citadel, Horizon Research Pavilion, 5 Stargate portals (led by Meridian Stargate), botanical riverfront garden slice, **36 tall alpine pine/cedar trees**, **2 smooth curved elevated glass-titanium skywalks**, `rock_face_01` valley-flank cliffs | Architectural storytelling, navigation sightlines, cohesive civilization scale |
| **FAR** | `105 – 340 m` | **`hub_skyline_civilization.glb`** (14 skyscrapers: Twisted Aero-Spires, Eco-Towers, Twin Bridged Monoliths, Observatories), **`hub_alpine_mountains.glb`** (`680×680 m` snow-dusted glacial alpine amphitheater), sunlit valley saddle behind Citadel, `drakensberg_solitary_mountain_puresky_1k.hdr` IBL, atmospheric horizon fog (`135–610 m`) | Epic open-world horizon depth without harsh sky edges or claustrophobic walls |

---

## 3. Lighting & Atmosphere
- **Key Light:** Warm sunlit alpine sun (`#fff0d6`, intensity `3.1`, crisp shadow frustum `±78 m`, `2048×2048` on High).
- **IBL:** Real Poly Haven CC0 `drakensberg_solitary_mountain_puresky_1k.hdr` (`environmentIntensity: 0.86`) driving physical reflections on Titanium, Warm Gold, glass skywalks, and aero-spires.
- **Aerial Perspective:** Linear horizon fog `#b9d4e8` (`135 m → 610 m`) keeping Near/Middle razor crisp while softly separating Far skyline spires and snow-capped ridges.
- **Particles:** Subtle warm gold sunlit dust motes (`#F0B96A`) drifting across the valley (`55` low / `150` med-high).
