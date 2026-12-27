'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export interface PropInstance {
  pos: [number, number, number];
  rotY?: number;
  rotX?: number;
  rotZ?: number;
  scale?: number | [number, number, number];
}

interface InstancedExternalPropProps {
  url: string;
  meshName?: string;
  instances: PropInstance[];
  castShadow?: boolean;
  receiveShadow?: boolean;
  lowQuality?: boolean;
  tintHex?: string;
  isFoliage?: boolean;
}

/**
 * Renders repeated photoreal CC0 glTF models (Poly Haven rocks, cliffs, ferns,
 * shrubs, planters) in a SINGLE GPU InstancedMesh draw call per sub-mesh.
 */
export function InstancedExternalProp({
  url,
  meshName,
  instances,
  castShadow = true,
  receiveShadow = true,
  lowQuality = false,
  tintHex,
  isFoliage = false,
}: InstancedExternalPropProps) {
  const { scene } = useGLTF(url);
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const { geometry, material } = useMemo(() => {
    let found: THREE.Mesh | null = null;
    scene.traverse((obj) => {
      if (found) return;
      if ((obj as THREE.Mesh).isMesh) {
        if (!meshName || obj.name === meshName || obj.parent?.name === meshName) {
          found = obj as THREE.Mesh;
        }
      }
    });
    if (!found) {
      scene.traverse((obj) => {
        if (!found && (obj as THREE.Mesh).isMesh) found = obj as THREE.Mesh;
      });
    }
    const mesh = found as THREE.Mesh | null;
    if (!mesh) return { geometry: null, material: null };

    const rawMat = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as THREE.MeshStandardMaterial;
    const mat = rawMat.clone();
    if (isFoliage) {
      mat.alphaTest = 0.4;
      mat.transparent = false;
      mat.depthWrite = true;
      mat.side = THREE.DoubleSide;
      mat.roughness = 0.78;
      mat.metalness = 0.0;
    } else {
      mat.roughness = Math.max(mat.roughness ?? 0.72, 0.52);
    }
    if (tintHex) mat.color.multiply(new THREE.Color(tintHex));
    mat.needsUpdate = true;

    return { geometry: mesh.geometry, material: mat };
  }, [scene, meshName, isFoliage, tintHex]);

  const effectiveInstances = useMemo(() => {
    if (!lowQuality || instances.length <= 6) return instances;
    return instances.filter((_, idx) => idx % 2 === 0);
  }, [instances, lowQuality]);

  useEffect(() => {
    const inst = meshRef.current;
    if (!inst || !geometry) return;
    const dummy = new THREE.Object3D();
    effectiveInstances.forEach((item, i) => {
      dummy.position.set(item.pos[0], item.pos[1], item.pos[2]);
      dummy.rotation.set(item.rotX ?? 0, item.rotY ?? 0, item.rotZ ?? 0);
      if (Array.isArray(item.scale)) {
        dummy.scale.set(item.scale[0], item.scale[1], item.scale[2]);
      } else {
        const s = item.scale ?? 1;
        dummy.scale.set(s, s, s);
      }
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
  }, [effectiveInstances, geometry]);

  if (!geometry || !material || effectiveInstances.length === 0) return null;

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, effectiveInstances.length]}
      castShadow={!lowQuality && castShadow}
      receiveShadow={!lowQuality && receiveShadow}
      frustumCulled={false}
    />
  );
}

export function preloadExternalProp(url: string) {
  useGLTF.preload(url);
}
