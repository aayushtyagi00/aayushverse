'use client';

import React, { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export interface Cc0TextureOverride {
  /** Folder name under /assets/external/textures/<folder>/ */
  folder: string;
  repeat: [number, number];
  colorTint?: string;
  roughness?: number;
  metalness?: number;
  normalScale?: number;
  useDiffuse?: boolean;
}

interface GlbModelProps {
  url: string;
  castShadow?: boolean;
  receiveShadow?: boolean;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  lowQuality?: boolean;
  hidePrefixes?: string[];
  /** Optional map of material name substring -> Poly Haven 1K CC0 PBR set */
  cc0Overrides?: Record<string, Cc0TextureOverride>;
}

const pbrTextureCache = new Map<
  string,
  { map?: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture }
>();
const textureLoader = new THREE.TextureLoader();

function loadCc0PbrTextures(folder: string, repeat: [number, number], useDiffuse = true) {
  const key = `${folder}:${repeat[0]}x${repeat[1]}:${useDiffuse ? 1 : 0}`;
  const cached = pbrTextureCache.get(key);
  if (cached) return cached;

  const base = `/assets/external/textures/${folder}`;
  const configure = (tex: THREE.Texture, isColor: boolean) => {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
    tex.anisotropy = 4;
    tex.flipY = false; // matches glTF UV convention
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  const entry = {
    map: useDiffuse ? configure(textureLoader.load(`${base}/diffuse.jpg`), true) : undefined,
    normalMap: configure(textureLoader.load(`${base}/normal.jpg`), false),
    roughnessMap: configure(textureLoader.load(`${base}/roughness.jpg`), false),
  };
  pbrTextureCache.set(key, entry);
  return entry;
}

/**
 * Reusable GLB loader wrapper for Blender-authored PBR assets.
 * Supports selective prefix hiding and live Poly Haven 1K CC0 PBR texture upgrades.
 */
export function GlbModel({
  url,
  castShadow = true,
  receiveShadow = true,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  lowQuality = false,
  hidePrefixes,
  cc0Overrides,
}: GlbModelProps) {
  const { scene } = useGLTF(url);

  const cloned = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((obj) => {
      if (hidePrefixes && hidePrefixes.length > 0 && obj.name) {
        if (hidePrefixes.some((p) => obj.name.startsWith(p))) {
          obj.visible = false;
          return;
        }
      }

      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const nameLow = mesh.name.toLowerCase();
        const isLeafCard = nameLow.includes('leafcard') || nameLow.includes('leafsprig');
        const isGlass = nameLow.includes('glass') || nameLow.includes('skylight');
        const isGlassClear =
          nameLow.includes('glassclr') ||
          nameLow.includes('canopy') ||
          nameLow.includes('skylight');
        const isWater = nameLow.includes('water');
        const isSky = nameLow.includes('planet') || nameLow.includes('skytower');
        const isEmissiveNode =
          nameLow.includes('glow') ||
          nameLow.includes('plasma') ||
          nameLow.includes('vortex') ||
          nameLow.includes('lamphead') ||
          nameLow.includes('goldlight') ||
          nameLow.includes('tealglow');

        mesh.castShadow =
          !lowQuality && castShadow && !isGlass && !isWater && !isSky && !isEmissiveNode;
        mesh.receiveShadow = !lowQuality && receiveShadow && !isSky && !isEmissiveNode;

        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => {
            const mat = m as THREE.MeshStandardMaterial;
            const matName = mat.name || '';

            // Apply optional Poly Haven CC0 1K PBR upgrade maps
            if (cc0Overrides && !isLeafCard && !isGlass && !isWater && !isEmissiveNode && !matName.includes('Rock_Granite')) {
              for (const [matchKey, ov] of Object.entries(cc0Overrides)) {
                if (matName.includes(matchKey) || mesh.name.includes(matchKey)) {
                  const set = loadCc0PbrTextures(ov.folder, ov.repeat, ov.useDiffuse ?? true);
                  if (set.map) mat.map = set.map;
                  mat.normalMap = set.normalMap;
                  mat.roughnessMap = set.roughnessMap;
                  const ns = ov.normalScale ?? 0.65;
                  mat.normalScale.set(ns, ns);
                  if (ov.colorTint) mat.color.set(ov.colorTint);
                  else if (set.map) mat.color.set('#ffffff');
                  if (ov.roughness !== undefined) mat.roughness = ov.roughness;
                  if (ov.metalness !== undefined) mat.metalness = ov.metalness;
                  mat.needsUpdate = true;
                  break;
                }
              }
            }

            if (isLeafCard || matName.includes('LeafSprig')) {
              mat.alphaTest = 0.42;
              mat.transparent = false;
              mat.depthWrite = true;
              mat.side = THREE.DoubleSide;
              mat.needsUpdate = true;
            } else if (
              nameLow.includes('hedge') ||
              nameLow.includes('shrub') ||
              nameLow.includes('broadleaf') ||
              nameLow.includes('pav_foliage') ||
              matName.includes('Foliage_')
            ) {
              mat.color.set(matName.includes('Broadleaf') ? '#2d5730' : '#2b522c');
              mat.roughness = 0.86;
              mat.metalness = 0.0;
              mat.needsUpdate = true;
            } else if (nameLow.includes('gardenlawn') || matName.includes('Garden_Grass')) {
              if (!cc0Overrides?.['Garden_Grass']) {
                mat.color.set('#274a28');
              }
              mat.roughness = 0.92;
              mat.metalness = 0.0;
              mat.needsUpdate = true;
            } else if (matName.includes('Rock_Granite')) {
              // hub_v3_world MAT_Rock_Granite lacks valid UVs (texCoord: -1); drop maps & tint rich mossy granite
              mat.map = null;
              mat.normalMap = null;
              mat.roughnessMap = null;
              mat.color.set('#485450');
              mat.roughness = 0.92;
              mat.metalness = 0.0;
              mat.needsUpdate = true;
            } else if (
              isGlass ||
              matName.includes('Glass_') ||
              matName.includes('D_Glass')
            ) {
              const clear =
                isGlassClear ||
                matName.includes('Skylight') ||
                matName.includes('D_GlassClr');
              if (matName.includes('D_GlassClr')) {
                mat.color.set('#b8e2f5');
                mat.emissive.set('#2a556e');
                mat.emissiveIntensity = 0.18;
              } else if (matName.includes('D_Glass')) {
                mat.color.set('#5e9bc0');
                mat.emissive.set('#1f4b66');
                mat.emissiveIntensity = 0.25;
              }
              mat.transparent = true;
              mat.opacity = clear ? 0.36 : 0.58;
              mat.roughness = clear ? 0.08 : 0.1;
              mat.metalness = clear ? 0.55 : 0.68;
              mat.depthWrite = false;
              mat.side = THREE.DoubleSide;
              mat.needsUpdate = true;
            } else if (matName === 'D_Navy') {
              mat.color.set('#1f344d');
              mat.roughness = 0.46;
              mat.metalness = 0.42;
              mat.needsUpdate = true;
            } else if (matName === 'D_Steel') {
              mat.color.set('#35536e');
              mat.roughness = 0.36;
              mat.metalness = 0.58;
              mat.needsUpdate = true;
            } else if (matName === 'D_Titanium' || matName === 'D_TitaniumArch') {
              mat.roughness = Math.max(mat.roughness || 0.35, 0.36);
              mat.metalness = Math.min(mat.metalness || 0.65, 0.58);
              if (mat.normalMap && mat.normalScale) {
                mat.normalScale.set(0.24, 0.24);
              }
              mat.needsUpdate = true;
            } else if (isWater || matName.includes('Water_') || matName.includes('D_Water')) {
              const phys = mat as THREE.MeshPhysicalMaterial;
              if (matName.includes('Water_Turquoise') || matName.includes('Water_River')) {
                phys.map = null;
                phys.color.set('#0c5468');
                phys.emissive.set('#062c38');
                phys.emissiveIntensity = 0.28;
                phys.roughness = 0.22;
                phys.metalness = 0.16;
                phys.envMapIntensity = 0.38;
                if ('clearcoat' in phys) {
                  phys.clearcoat = 0;
                }
              } else {
                mat.roughness = 0.08;
                mat.metalness = 0.24;
              }
              mat.needsUpdate = true;
            }
            if (
              isEmissiveNode ||
              nameLow.includes('blade') ||
              nameLow.includes('spoke') ||
              nameLow.includes('portalcore') ||
              nameLow.includes('portalhalo') ||
              nameLow.includes('portalinner') ||
              matName.includes('Portal_') ||
              matName.includes('Accent_') ||
              matName.includes('Lamp_') ||
              matName.includes('Teal_Glow') ||
              matName.includes('Gold_Light') ||
              matName.includes('D_TealGlow') ||
              matName.includes('D_GoldLight') ||
              matName.includes('SK_TealGlow')
            ) {
              mat.toneMapped = false;
            }
          });
        }
      }
    });
    return root;
  }, [scene, castShadow, receiveShadow, lowQuality, hidePrefixes, cc0Overrides]);

  return <primitive object={cloned} position={position} rotation={rotation} scale={scale} />;
}

export function preloadGlb(url: string) {
  useGLTF.preload(url);
}
