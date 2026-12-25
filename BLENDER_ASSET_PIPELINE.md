# BLENDER_ASSET_PIPELINE.md — Modular Real-Asset Production Pipeline (v2)

> **Blender Version:** `5.3.1` (connected via official Blender Lab MCP add-on)  
> **Target Hardware:** RTX 5050 (8 GB VRAM) / 16 GB RAM / Intel i7-14700HX  
> **Runtime Stack:** Next.js 15.5.31 + React Three Fiber + Three.js (`ACESFilmicToneMapping`) + `@react-three/rapier`

---

## 1. Asset Directory & Category Separation

```text
blender/
  source/                         # Editable master .blend files (never served publicly)
    central_hub_v3_master.blend
    aayush_humanoid_rig.blend
    hub_vertical_slice.blend
  textures/                       # Seamless 1024x1024 PBR PNGs & alpha-cutout sprigs

public/assets/                    # Optimized runtime GLBs (lazy-loaded per district)
  architecture/                   # Modular arches, structural trusses, bridges, balustrades
  buildings/                      # Hero buildings & project exhibition pavilions
    hub_aero_pavilion.glb         # [Phase 3 Slice A]
  portals/                        # Stargate gateway variants
    hub_stargate_portal.glb       # [Phase 3 Slice B]
  environments/central-hub/       # Terrain, mountains, landscaped slices
    hub_v3_world.glb              # Valley base, Citadel, skyline, pools
    hub_landscape_slice.glb       # [Phase 3 Slice C]
  trees/                          # Reusable branching tree GLBs (future instancing)
  vegetation/                     # Shrubs, hedges, grass tufts
  rocks/                          # Stratified boulders & cliff clusters
  roads/                          # Curbed esplanade slabs, stairs, path bends
  water/                          # Basin/canal reference planes (driven by GLSL shaders)
  lighting/                       # Architectural lamp posts & bollards
  props/                          # Curved benches, planters, kiosks, cable conduits
  characters/
    humanoid_rigged.glb           # 13-bone rig, 5 baked clips (Idle/Walk/Run/Jump/Land)
```

---

## 2. Production Standards (RTX 5050 8 GB Desktop Target)

- **Scale & Axes:** `1 Blender Unit = 1 meter`, `export_yup=True`, bottom-center origin (`Z = 0` at ground contact), transforms applied before export.
- **Material-Batch Merging (Critical Lesson From Audit!):**
  - Old `hub_v3_world.glb` emitted **870 draw calls** because identical-material sub-objects stayed separate.
  - **New Rule:** Join static sub-meshes sharing the same material inside every modular GLB (cutting typical hero asset draw calls from `70–100` down to **`6–12`**!).
- **Texture Resolution & glTF Parity:**
  - Hero architectural PBR maps: **`1024×1024`** seamless PNG (`Albedo`, `Roughness`, `Normal`) packed cleanly inside `.blend` & `.glb`.
  - Botanical alpha-cutout foliage sprigs: **`1024×1024` RGBA PNG** (`alphaTest: 0.42`, `DoubleSide`, `transparent: false` in Three.js for clean depth sorting and crisp cast shadows).
  - **Never** leave Blender procedural-only `Noise -> ColorRamp` nodes unbaked; every visible material must use either an `Image Texture` or a calibrated glTF-native `Principled BSDF` metallic-roughness value.
- **Color Palette Lock:** Midnight Navy `#101B2A` · Steel Blue `#263C50` · Titanium Silver `#DDE5E8` · Technology Teal `#48D6CE` (≤8–10%) · Warm Gold `#F0B96A`.
- **LOD & Instancing Strategy:**
  - Keep active scene draw calls **≤ 180** and total visible triangles **≤ 650,000**.
  - Reuse `hub_aero_pavilion`, `hub_stargate_portal`, trees, rocks, lamps, and benches across Worlds 02–06 via Drei/Three.js cloning or `THREE.InstancedMesh`.
- **Physics Pairing:** Export clean dimensions / keep explicit Rapier static colliders (`CuboidCollider`, `CylinderCollider`, bridge slope segments) matching exact visual world coordinates — never run full high-poly trimesh colliders on foliage or curved decorative fins.

---

## 3. Standard Export Checklist (`bpy.ops.export_scene.gltf`)
1. `export_format='GLB'`, `use_selection=True`, `export_yup=True`, `export_apply=True`.
2. Verify `export_texcoords=True`, `export_normals=True`, `export_materials='EXPORT'`.
3. Run `node scripts/audit-glb.mjs` after every export to confirm triangle count, material count, embedded image count, and draw-call batching.
4. Render Blender studio check views **AND** inspect live `http://localhost:3000` screenshots with Three.js IBL (`<Environment>` + `<Lightformer>`) before signing off any asset.
