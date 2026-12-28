'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { InteractableTarget } from '@/types/game';
import { useGameStore } from '@/stores/gameStore';

const _worldPos = new THREE.Vector3();

interface RegistryContextValue {
  register: (target: InteractableTarget) => void;
  unregister: (id: string) => void;
}

const InteractionRegistryContext = createContext<RegistryContextValue | null>(null);

export function InteractionRegistryProvider({ children }: { children: React.ReactNode }) {
  const targetsRef = useRef<Map<string, InteractableTarget>>(new Map());
  const setNearbyInteractable = useGameStore((s) => s.setNearbyInteractable);
  const phase = useGameStore((s) => s.phase);
  const activePanel = useGameStore((s) => s.activePanel);
  const isTransitioning = useGameStore((s) => s.isTransitioning);

  const register = useCallback((target: InteractableTarget) => {
    targetsRef.current.set(target.id, target);
  }, []);

  const unregister = useCallback((id: string) => {
    targetsRef.current.delete(id);
  }, []);

  useFrame(() => {
    if (phase !== 'playing' || activePanel || isTransitioning) {
      if (useGameStore.getState().nearbyInteractable) {
        setNearbyInteractable(null);
      }
      return;
    }

    const [px, py, pz] = useGameStore.getState().playerPosition;
    let best: InteractableTarget | null = null;
    let bestDist = Infinity;

    targetsRef.current.forEach((target) => {
      let tx = target.position[0];
      let ty = target.position[1];
      let tz = target.position[2];
      if (target.anchorRef?.current) {
        target.anchorRef.current.getWorldPosition(_worldPos);
        tx = _worldPos.x;
        ty = _worldPos.y + (target.anchorOffsetY ?? 1.2);
        tz = _worldPos.z;
      }
      const dx = px - tx;
      const dy = py - ty;
      const dz = pz - tz;
      const dist = Math.sqrt(dx * dx + dy * dy * 0.35 + dz * dz);
      const radius = target.radius ?? 4.2;
      if (dist <= radius && dist < bestDist) {
        best = target;
        bestDist = dist;
      }
    });

    setNearbyInteractable(best);
  });

  // Trigger interaction on E key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.code !== 'KeyE' || e.repeat) return;
      const state = useGameStore.getState();
      if (state.phase !== 'playing' || state.activePanel || state.isTransitioning) return;
      if (state.nearbyInteractable) {
        e.preventDefault();
        state.nearbyInteractable.onInteract();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <InteractionRegistryContext.Provider value={{ register, unregister }}>
      {children}
    </InteractionRegistryContext.Provider>
  );
}

export function useInteractable(target: InteractableTarget, enabled = true) {
  const ctx = useContext(InteractionRegistryContext);
  const onInteractRef = useRef(target.onInteract);
  onInteractRef.current = target.onInteract;

  useEffect(() => {
    if (!ctx || !enabled) return;
    ctx.register({
      ...target,
      onInteract: () => onInteractRef.current(),
    });
    return () => ctx.unregister(target.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    ctx,
    enabled,
    target.id,
    target.label,
    target.subtitle,
    target.anchorRef,
    target.anchorOffsetY,
    target.radius,
    target.accentColor,
    target.actionType,
    target.position[0],
    target.position[1],
    target.position[2],
  ]);
}
