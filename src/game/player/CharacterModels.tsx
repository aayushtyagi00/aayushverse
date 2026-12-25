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

const CHAR_PALETTES: Record<
  CharacterId,
  { suit: string; jacket: string; trim: string; accent: string; boot: string; skin: string }
> = {
  engineer: {
    suit: '#101B2A',   // Midnight Navy
    jacket: '#263C50', // Steel Blue
    trim: '#DDE5E8',   // Titanium Silver
    accent: '#48D6CE', // Technology Teal
    boot: '#0b121c',
    skin: '#cfa17d',
  },
  explorer: {
    suit: '#1a2733',
    jacket: '#c8d2d6', // Titanium Silver expedition jacket
    trim: '#F0B96A',   // Warm Gold hardware
    accent: '#F0B96A',
    boot: '#241c15',
    skin: '#cfa17d',
  },
  synth: {
    suit: '#101B2A',
    jacket: '#1b2b3d',
    trim: '#9fb2c2',
    accent: '#48D6CE',
    boot: '#0a1019',
    skin: '#b8c8d4',   // Synthetic chassis faceplate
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
  const palette = CHAR_PALETTES[character];

  // Apply locked palette tinting per cosmetic character class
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
          if (n.includes('CHAR_Suit')) {
            m.color.set(palette.suit);
            m.roughness = 0.56;
            m.metalness = 0.16;
          } else if (n.includes('CHAR_Jacket')) {
            m.color.set(palette.jacket);
            m.roughness = character === 'synth' ? 0.28 : 0.44;
            m.metalness = character === 'synth' ? 0.78 : 0.28;
          } else if (n.includes('CHAR_Trim')) {
            m.color.set(palette.trim);
            m.roughness = 0.26;
            m.metalness = 0.86;
          } else if (n.includes('CHAR_Accent')) {
            m.color.set(palette.accent);
            m.emissive.set(palette.accent);
            m.emissiveIntensity = 1.65;
            m.toneMapped = false;
          } else if (n.includes('CHAR_Boot')) {
            m.color.set(palette.boot);
            m.roughness = 0.42;
            m.metalness = 0.35;
          } else if (n.includes('CHAR_Skin')) {
            m.color.set(palette.skin);
            m.roughness = character === 'synth' ? 0.22 : 0.62;
            m.metalness = character === 'synth' ? 0.82 : 0.04;
          }
          mesh.material = m;
        }
      }
    });
  }, [cloned, character, palette]);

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
