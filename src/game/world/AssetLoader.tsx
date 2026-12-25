'use client';

import React, { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface GlbModelProps {
  url: string;
  castShadow?: boolean;
  receiveShadow?: boolean;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  lowQuality?: boolean;
  hidePrefixes?: string[];
}

/**
 * Reusable GLB loader wrapper for Blender-authored PBR assets.
 * Supports selective prefix hiding so modular hero GLBs cleanly replace
 * legacy sub-objects without duplicating geometry or draw calls.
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

        mesh.castShadow = !lowQuality && castShadow && !isGlass && !isWater && !isSky && !isEmissiveNode;
        mesh.receiveShadow = !lowQuality && receiveShadow && !isSky && !isEmissiveNode;

        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => {
            const mat = m as THREE.MeshStandardMaterial;
            const matName = mat.name || '';
            if (isLeafCard || matName.includes('LeafSprig')) {
              mat.alphaTest = 0.42;
              mat.transparent = false;
              mat.depthWrite = true;
              mat.side = THREE.DoubleSide;
              mat.needsUpdate = true;
            } else if (
              nameLow.includes('hedge') ||
              nameLow.includes('shrub') ||
              nameLow.includes('pav_foliage')
            ) {
              mat.color.set('#2b522c');
              mat.roughness = 0.86;
              mat.metalness = 0.0;
              mat.needsUpdate = true;
            } else if (nameLow.includes('gardenlawn') || matName.includes('Garden_Grass')) {
              mat.color.set('#274a28');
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
              // Tame grazing-angle metallic moire shimmer on curved trims
              mat.roughness = Math.max(mat.roughness || 0.35, 0.36);
              mat.metalness = Math.min(mat.metalness || 0.65, 0.58);
              if (mat.normalMap && mat.normalScale) {
                mat.normalScale.set(0.24, 0.24);
              }
              mat.needsUpdate = true;
            } else if (isWater || matName.includes('Water_') || matName.includes('D_Water')) {
              mat.roughness = 0.05;
              mat.metalness = 0.22;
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
              matName.includes('D_GoldLight')
            ) {
              mat.toneMapped = false;
            }
          });
        }
      }
    });
    return root;
  }, [scene, castShadow, receiveShadow, lowQuality, hidePrefixes]);

  return <primitive object={cloned} position={position} rotation={rotation} scale={scale} />;
}

export function preloadGlb(url: string) {
  useGLTF.preload(url);
}
