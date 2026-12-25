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
}

/**
 * Reusable GLB loader wrapper for Blender-authored PBR assets.
 * Preserves glTF alpha-cutout botanical foliage, architectural glass,
 * emissive plasma shaders, and quality-preset shadow flags.
 */
export function GlbModel({
  url,
  castShadow = true,
  receiveShadow = true,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  lowQuality = false,
}: GlbModelProps) {
  const { scene } = useGLTF(url);

  const cloned = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const nameLow = mesh.name.toLowerCase();
        const isLeafCard = nameLow.includes('leafcard');
        const isGlass = nameLow.includes('glass') || nameLow.includes('canopyglass');
        const isWater = nameLow.includes('water');
        const isSky = nameLow.includes('planet') || nameLow.includes('skytower');

        mesh.castShadow = !lowQuality && castShadow && !isGlass && !isWater && !isSky;
        mesh.receiveShadow = !lowQuality && receiveShadow && !isSky;

        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => {
            const mat = m as THREE.MeshStandardMaterial;
            if (isLeafCard || mat.name?.includes('LeafSprig')) {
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
            } else if (nameLow.includes('gardenlawn') || mat.name?.includes('Garden_Grass')) {
              mat.color.set('#274a28');
              mat.roughness = 0.92;
              mat.metalness = 0.0;
              mat.needsUpdate = true;
            } else if (isGlass) {
              mat.transparent = true;
              mat.opacity = nameLow.includes('canopy') ? 0.34 : 0.62;
              mat.depthWrite = false;
              mat.needsUpdate = true;
            } else if (isWater) {
              mat.roughness = 0.08;
              mat.metalness = 0.16;
              mat.needsUpdate = true;
            }
            if (
              nameLow.includes('glow') ||
              nameLow.includes('plasma') ||
              nameLow.includes('vortex') ||
              nameLow.includes('blade') ||
              nameLow.includes('spoke') ||
              nameLow.includes('lamphead') ||
              nameLow.includes('portalcore') ||
              nameLow.includes('portalhalo') ||
              nameLow.includes('portalinner') ||
              mat.name?.includes('Portal_') ||
              mat.name?.includes('Accent_') ||
              mat.name?.includes('Lamp_')
            ) {
              mat.toneMapped = false;
            }
          });
        }
      }
    });
    return root;
  }, [scene, castShadow, receiveShadow, lowQuality]);

  return <primitive object={cloned} position={position} rotation={rotation} scale={scale} />;
}

export function preloadGlb(url: string) {
  useGLTF.preload(url);
}
