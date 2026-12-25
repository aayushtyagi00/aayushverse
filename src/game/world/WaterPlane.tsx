'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface WaterPlaneProps {
  y?: number;
  size?: number;
  deepColor?: string;
  shallowColor?: string;
  shimmerColor?: string;
  lowQuality?: boolean;
}

export function WaterPlane({
  y = -1.65,
  size = 380,
  deepColor = '#071426',
  shallowColor = '#123a5a',
  shimmerColor = '#38bdf8',
  lowQuality = false,
}: WaterPlaneProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(deepColor) },
      uShallow: { value: new THREE.Color(shallowColor) },
      uShimmer: { value: new THREE.Color(shimmerColor) },
    }),
    [deepColor, shallowColor, shimmerColor]
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    }
  });

  if (lowQuality) {
    return (
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow={false}>
        <planeGeometry args={[size, size, 1, 1]} />
        <meshStandardMaterial color={deepColor} roughness={0.22} metalness={0.55} />
      </mesh>
    );
  }

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
      <planeGeometry args={[size, size, 64, 64]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        transparent
        opacity={0.95}
        vertexShader={`
          uniform float uTime;
          varying vec2 vUv;
          varying float vWave;
          varying vec3 vWorldPos;
          void main() {
            vUv = uv;
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            float w = sin(worldPos.x * 0.08 + uTime * 1.1) * 0.14
                    + cos(worldPos.z * 0.09 - uTime * 0.9) * 0.12
                    + sin((worldPos.x + worldPos.z) * 0.045 + uTime * 0.65) * 0.09;
            worldPos.y += w;
            vWave = w;
            vWorldPos = worldPos.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uDeep;
          uniform vec3 uShallow;
          uniform vec3 uShimmer;
          varying vec2 vUv;
          varying float vWave;
          varying vec3 vWorldPos;
          void main() {
            float dist = length(vWorldPos.xz);
            float ring = smoothstep(26.0, 44.0, dist);
            float foam = smoothstep(0.18, 0.34, abs(vWave));
            float glint = sin(vWorldPos.x * 0.35 + uTime * 1.8) * cos(vWorldPos.z * 0.3 - uTime * 1.4);
            glint = smoothstep(0.75, 0.99, glint) * (1.0 - smoothstep(30.0, 150.0, dist));

            vec3 col = mix(uShallow, uDeep, ring);
            col = mix(col, uShimmer, foam * 0.28 + glint * 0.35);

            // Subtle horizon distance fade rings
            float horizonGlow = smoothstep(130.0, 190.0, dist);
            col = mix(col, uShallow * 0.9, horizonGlow * 0.5);

            gl_FragColor = vec4(col, 0.92);
          }
        `}
      />
    </mesh>
  );
}
