# BLENDER_ASSET_PIPELINE.md — Technical Art & MCP Production Pipeline

> **Phase:** 2 (Technical Art Standards)  
> **Target GPU / RAM:** RTX 5050 (8 GB VRAM) / 16 GB System RAM  
> **Runtime Target:** Smooth 60 FPS on `HIGH`, graceful scaling on `MEDIUM` and `LOW`.

---

## 1. Live Blender Integration Inspection Report

**Connection Status (verified 2026-12-25):**
- **Live Blender connection:** *Not currently reachable.* Before Phase 3 modeling starts, open **Blender** (or install from https://www.blender.org/download/) and ensure the official **Blender Lab MCP** add-on (https://www.blender.org/lab/mcp-server/) is enabled and started.
- **Available Capabilities (confirmed from installed MCP server tool schemas):**
  - **Scene & Datablock Inspection:** `get_objects_summary`, `get_object_detail_summary`, `get_blendfile_summary_path_info`, `get_blendfile_summary_datablocks`, `get_blendfile_summary_missing_files`, `get_blendfile_summary_of_linked_libraries`, `get_blendfile_summary_usage_guess` (+ headless `*_for_cli` variants).
  - **Full `bpy` Authoring & Export:** `execute_blender_code` (live scene) and `execute_blender_code_for_cli` (headless batch files) — supports procedural/bmesh modeling, modifiers, UV unwrapping, Principled BSDF materials, image texture packing/baking, Cycles/EEVEE lighting setups, collision mesh tagging, and glTF/GLB export via `bpy.ops.export_scene.gltf`.
  - **Viewport & Render Verification:** `render_viewport_to_path`, `render_thumbnail_to_path`, `get_screenshot_of_area_as_image`, `get_screenshot_of_window_as_image`, `jump_to_view3d_object_by_name`, `jump_to_tab_by_name`.
  - **Reference Docs:** `get_python_api_docs`, `search_api_docs`, `search_manual_docs`.
- **Safety Rule:** Never call `read_factory_settings()` in live sessions (unloads the MCP add-on). Always save incremental `.blend` source files under `blender/source/` (outside `public/`) and export optimized `.glb` files into `public/assets/`.

---

## 2. Reusable Modular Asset Workflow

```text
blender/source/          (Working .blend master files — keep out of public/)
  central_hub_kit.blend
  modular_arch_kit.blend
  vegetation_kit.blend
  central_hub_assembly.blend
          │
          ▼  (Apply Transforms → Bake/Pack PBR → Generate _COL & LOD → glTF Export)
public/assets/           (Runtime WebGL assets loaded lazily per district)
  environments/central-hub/
    hub_terrain.glb
    hub_mountains_ring.glb
    hub_landmark_core.glb
  buildings/
    portal_gate_base.glb
    kiosk_terminal.glb
    pavilion_canopy.glb
  props/
    balustrade_4m.glb
    bench_modern.glb
    bollard_light.glb
    planter_curved.glb
    rock_coastal_a.glb / b.glb
    tree_pine_a.glb / b.glb
  characters/
    char_engineer.glb / char_explorer.glb / char_synth.glb (future upgrade)
```

### Asset Classification Policy
- **Hero Unique Assets (1-off per district):** Nexus Central Landmark, Mountain Caldera Ring, District Signature Sculptures (Neural Atrium, Gold Orbital Beacon).
- **Modular Kit Pieces (shared across all 6 districts):** `4 m` structural slab, `4 m` glass balustrade, portal gate pylon/arch, terminal kiosk, bench, light bollard, curb/stairs module, solar roof louver.
- **Instanced Scatter Assets (`THREE.InstancedMesh`):** Conifer trees (2 variants), ornamental shrubs, coastal boulders (3 variants), distant low-poly skyline spires.

---

## 3. Technical Art Standards

### A. Scale, Pivot & Naming Conventions
- **Scale:** `1.0 Blender Unit = 1.0 meter`. Apply all Scale & Rotation (`Ctrl+A` → `Scale & Rotation`) before export.
- **Axes:** Model facing `-Y` forward / `+Z` up in Blender; export with `export_yup=True` (`+Y` up in Three.js).
- **Origin / Pivot:** Bottom-center (`Z = 0` at ground contact) for all buildings, props, trees, and terminals so runtime placement is effortless.
- **Object Naming Prefix:**
  - `SM_` — Static visual mesh (e.g. `SM_Hub_PortalArch_01`)
  - `COL_` — Simplified convex/box collision proxy (e.g. `COL_Hub_PortalPillar_L`)
  - `LOD0_` / `LOD1_` / `LOD2_` — Level of Detail tiers when mesh exceeds 8k tris
  - `MAT_` — Material datablock (e.g. `MAT_Concrete_Plaza`)
  - `TEX_` — Texture image (`TEX_Concrete_Plaza_Albedo.png`, `_ORM.png`, `_Normal.png`)

### B. Mesh Topology & Polygon Budgets (RTX 5050 8 GB Desktop Target)
| Category | `LOD0` Tri Budget | `LOD1` Tri Budget | Notes |
| --- | --- | --- | --- |
| Entire Active District (Visible) | `≤ 650,000 tris` | `≤ 250,000 tris` | Keeps draw calls low & frametimes `< 8 ms` |
| Hero Landmark (Nexus Core) | `25k – 65k tris` | `8k – 15k tris` | Weighted normals + chamfered structural ribs |
| Portal Gate Arch | `8k – 18k tris` | `3k – 5k tris` | Reused 5× in Hub + 5× return gates |
| District Building / Pavilion | `12k – 35k tris` | `4k – 10k tris` | Share modular glass/mullion materials |
| Prop (Bench / Bollard / Terminal) | `600 – 4,500 tris` | `200 – 1,200 tris` | Zero tiny unseen interior faces |
| Tree (Instanced Pine Variant) | `1,800 – 3,500 tris` | `600 – 900 tris` | Alpha-cutout needle cards, never individual needles |
| Coastal Rock / Boulder | `1,200 – 3,000 tris` | `400 – 800 tris` | Smooth shaded + strong normal map |
| Outer Mountain Ring | `15k – 35k tris` | N/A | Single low-cost background shell |

### C. Draw Call & Texture Memory Budgets (Per Active District)
- **Active Draw Calls:** Target `≤ 180` (hard ceiling `300`) — merge static matching-material parts; use `InstancedMesh` for trees, bollards, rocks, and railings.
- **Texture Resolution:**
  - Seamless architectural tiling PBR sets: **2K (`2048×2048`)** max (downscaled cleanly on `LOW` preset).
  - Hero props & signage: **1K (`1024×1024`)**.
  - Small props / foliage cards: **512–1K**.
- **Channel Packing (ORM):** Pack `Occlusion (R) + Roughness (G) + Metallic (B)` into one RGB image instead of 3 separate textures (cuts GPU texture binds and VRAM by 2×!).
- **VRAM Ceiling:** Keep active district GPU memory **under 1.2 GB** (well below RTX 5050's 8 GB ceiling, ensuring headroom for OS, browser tabs, and smooth 60–120 FPS).
- **Compression:** Enable **Draco mesh compression** (or `meshopt`) and WebP/KTX2 Basis Universal textures during final optimization passes (Phase 8).

### D. UV Mapping
- Primary UV (`UVMap`): Texel density standardized at **~256 px/m** for ground/walls, **~512 px/m** for hero terminals/portals.
- No stretched seams on prominent curved bridges or chamfered edges.
- Non-overlapping islands required only for baked AO/unique prop atlases; tiling architecture may cleanly overlap/tile.

### E. Collision Meshes (`COL_*` → Rapier)
- **Never** run full `trimesh` physics colliders on 40k-tri hero architecture or trees!
- Export simple box/cylinder/convex proxy shapes prefixed `COL_` inside each GLB (or mirror exact dimensions in R3F `<CuboidCollider>` / `<CylinderCollider>`).
- Keep `COL_` meshes hidden at render time (`visible={false}` / stripped from visual mesh render) and assign exact floor elevation (`Y = 0`).

### F. Standard GLB Export Preset (`bpy.ops.export_scene.gltf`)
- Format: **`GLB` (Binary)** — single self-contained request per asset.
- `export_apply=True` (apply modifiers safely on export).
- `export_yup=True` (Three.js right-handed Y-up).
- `export_texcoords=True`, `export_normals=True`, `export_tangents=True`.
- `export_materials='EXPORT'` (Principled BSDF → glTF PBR metallic-roughness).
- `export_draco_mesh_compression_enable=True` (level `6`, only after confirming `DRACOLoader` decoder setup in R3F/Drei; otherwise start uncompressed during Phase 3 authoring and compress in Phase 8!).

---

## 4. Importing Blender GLBs Into the Existing Phase 1 Game

1. Create a lightweight loader helper `src/game/world/AssetLoader.tsx` using Drei's `useGLTF` with `Suspense` fallback so Phase 1 procedural geometry stays intact until each Blender GLB is verified.
2. Preload **only** the active district's GLBs (`useGLTF.preload(...)` triggered per district, never all 6 districts at initial boot).
3. Dispose unused textures/geometries on district unmount when VRAM optimization runs.
4. Visually inspect every exported `.glb` both inside Blender renders (`render_viewport_to_path` → `read_file`) AND inside the live browser viewport before marking complete.
