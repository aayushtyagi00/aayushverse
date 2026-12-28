'use client';

import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SkeletonUtils } from 'three-stdlib';
import type { CharacterId } from '@/types/game';

export type AnimState = 'Idle' | 'Walk' | 'Run' | 'Jump' | 'Land';

const RIG_URL = '/assets/characters/humanoid_rigged.glb';
useGLTF.preload(RIG_URL);

interface CharacterAvatarProps {
  character: CharacterId;
  animState?: AnimState;
  isMoving?: boolean;
  isSprinting?: boolean;
  isGrounded?: boolean;
  visible?: boolean;
  previewMode?: boolean;
}

const CHAR_VARIANTS: Record<
  CharacterId,
  { useNativePbr: boolean; helmet?: string; armor?: string; dark?: string; suit?: string; glow?: string }
> = {
  // Exact Blender-authored ORION VEX PBR textures (teal helmet, sage-silver armor, amber glow)
  engineer: {
    useNativePbr: true,
  },
  // Arctic Gold tactical livery
  explorer: {
    useNativePbr: false,
    helmet: '#c9d6d8',
    armor: '#d8e0e2',
    dark: '#2c3438',
    suit: '#1c242b',
    glow: '#ffb014',
  },
  // Stealth Cyan Synth livery
  synth: {
    useNativePbr: false,
    helmet: '#1f2b38',
    armor: '#486073',
    dark: '#141c24',
    suit: '#101822',
    glow: '#48d6ce',
  },
};

function RiggedHumanoid({
  character,
  animState,
  visible = true,
  previewMode = false,
}: {
  character: CharacterId;
  animState: AnimState;
  visible: boolean;
  previewMode: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(RIG_URL);
  const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { actions } = useAnimations(animations, groupRef);
  const currentClipRef = useRef<string>('');
  const variant = CHAR_VARIANTS[character];

  // Preserve exact Blender ORION VEX PBR maps for default operative; tint cleanly for alternates
  useEffect(() => {
    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material) {
          const orig = mesh.material as THREE.MeshStandardMaterial;
          const m = orig.clone();
          const n = orig.name || '';
          if (n.includes('ORION_Glow')) {
            const glowHex = variant.useNativePbr ? '#ff9d0d' : (variant.glow ?? '#ff9d0d');
            m.color.set(glowHex);
            m.emissive.set(glowHex);
            m.emissiveIntensity = 2.1;
            m.toneMapped = false;
          } else if (!variant.useNativePbr) {
            if (n.includes('ORION_Helmet') && variant.helmet) m.color.set(variant.helmet);
            else if (n.includes('ORION_Armor_Titanium') && variant.armor) m.color.set(variant.armor);
            else if (n.includes('ORION_Armor_Dark') && variant.dark) m.color.set(variant.dark);
            else if (n.includes('ORION_Undersuit') && variant.suit) m.color.set(variant.suit);
          }
          m.needsUpdate = true;
          mesh.material = m;
        }
      }
    });
  }, [cloned, character, variant]);

  // Smooth cross-fade animation state machine driven by real Rapier physics
  useEffect(() => {
    const desired = previewMode ? 'Idle' : animState;
    if (currentClipRef.current === desired) return;
    const nextAction = actions[desired] ?? actions['Idle'];
    if (!nextAction) return;

    const prevAction = currentClipRef.current ? actions[currentClipRef.current] : null;
    if (prevAction && prevAction !== nextAction) {
      prevAction.fadeOut(0.16);
    }

    nextAction.reset();
    if (desired === 'Jump' || desired === 'Land') {
      nextAction.setLoop(THREE.LoopOnce, 1);
      nextAction.clampWhenFinished = true;
    } else {
      nextAction.setLoop(THREE.LoopRepeat, Infinity);
      nextAction.clampWhenFinished = false;
    }
    nextAction.fadeIn(0.14).play();
    currentClipRef.current = desired;
  }, [actions, animState, previewMode]);

  useFrame((_, delta) => {
    if (groupRef.current && previewMode) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.0;
    }
  });

  if (!visible) return null;

  return (
    <group ref={groupRef}>
      <primitive object={cloned} />
    </group>
  );
}

/**
 * Shared humanoid avatar entry point.
 * Uses the Blender-rigged skeletal GLB with 5 real animations (Idle, Walk, Run, Jump, Land).
 */
export function CharacterAvatar({
  character,
  animState,
  isMoving = false,
  isSprinting = false,
  isGrounded = true,
  visible = true,
  previewMode = false,
}: CharacterAvatarProps) {
  const derivedState: AnimState =
    animState ??
    (!isGrounded ? 'Jump' : isMoving ? (isSprinting ? 'Run' : 'Walk') : 'Idle');

  if (!visible) return null;

  return (
    <Suspense fallback={null}>
      <RiggedHumanoid
        character={character}
        animState={derivedState}
        visible={visible}
        previewMode={previewMode}
      />
    </Suspense>
  );
}
