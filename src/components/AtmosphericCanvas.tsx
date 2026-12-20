"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AtmosphericCanvasProps {
  paused: boolean;
  intensity: "intro" | "home";
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onContextLost: () => void;
}

/** Deterministic pseudo-random helper for repeatable cinema particle distribution */
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function EmberParticles({
  count = 135,
  intensity,
  pointerRef,
}: {
  count?: number;
  intensity: "intro" | "home";
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    const ember = new THREE.Color("#FF4500");
    const amber = new THREE.Color("#FF7A18");
    const paleGold = new THREE.Color("#FFD1A6");

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (seededRandom(i * 3 + 1) - 0.5) * 15;
      pos[i * 3 + 1] = (seededRandom(i * 3 + 2) - 0.5) * 8.5;
      pos[i * 3 + 2] = (seededRandom(i * 3 + 3) - 0.5) * 6 - 1.5;

      const mix = seededRandom(i * 7 + 5);
      const color =
        mix > 0.78 ? paleGold : mix > 0.36 ? amber : ember;
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;

      spd[i] = 0.08 + seededRandom(i * 11 + 2) * 0.22;
    }

    return { positions: pos, colors: col, speeds: spd };
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [positions, colors]);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const dt = Math.min(delta, 0.05);
    const posAttr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const elapsed = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt * 0.42;
      arr[i * 3] += Math.sin(elapsed * 0.35 + i) * dt * 0.03;
      if (arr[i * 3 + 1] > 4.4) {
        arr[i * 3 + 1] = -4.4;
      }
    }
    posAttr.needsUpdate = true;

    const targetX = pointerRef.current.x * 0.28;
    const targetY = -pointerRef.current.y * 0.16;
    pts.rotation.y += (targetX * 0.18 - pts.rotation.y) * 0.04;
    pts.rotation.x += (targetY * 0.12 - pts.rotation.x) * 0.04;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={intensity === "intro" ? 0.045 : 0.036}
        vertexColors
        transparent
        opacity={intensity === "intro" ? 0.72 : 0.52}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function HorizonWaveField({
  intensity,
  pointerRef,
}: {
  intensity: "intro" | "home";
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const meshRef = useRef<THREE.Points>(null);

  const cols = 48;
  const rows = 14;
  const total = cols * rows;

  const { basePositions, geometry } = useMemo(() => {
    const pos = new Float32Array(total * 3);
    const col = new Float32Array(total * 3);

    const ember = new THREE.Color("#FF4500");
    const warm = new THREE.Color("#FF7A18");

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1) - 0.5;
        const v = r / (rows - 1) - 0.5;

        pos[idx * 3] = u * 16.5;
        pos[idx * 3 + 1] = -2.35 + v * 1.4;
        pos[idx * 3 + 2] = -2.6 + v * 2.2;

        const fade = 1 - Math.abs(u) * 1.15;
        const color = r % 2 === 0 ? ember : warm;
        col[idx * 3] = color.r * Math.max(0.18, fade);
        col[idx * 3 + 1] = color.g * Math.max(0.18, fade);
        col[idx * 3 + 2] = color.b * Math.max(0.18, fade);
        idx++;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));

    return { basePositions: new Float32Array(pos), geometry: geo };
  }, [cols, rows, total]);

  useFrame((state) => {
    const field = meshRef.current;
    if (!field) return;

    const t = state.clock.elapsedTime * 0.45;
    const posAttr = field.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < total; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];
      arr[i * 3 + 1] =
        by +
        Math.sin(bx * 0.48 + t) * 0.16 +
        Math.cos(bz * 0.85 - t * 0.8) * 0.08;
    }
    posAttr.needsUpdate = true;

    const targetRotZ = pointerRef.current.x * -0.025;
    field.rotation.z += (targetRotZ - field.rotation.z) * 0.04;
  });

  return (
    <points ref={meshRef} geometry={geometry} rotation={[0.22, 0, 0]}>
      <pointsMaterial
        size={intensity === "intro" ? 0.032 : 0.024}
        vertexColors
        transparent
        opacity={intensity === "intro" ? 0.46 : 0.24}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function AtmosphericCanvas({
  paused,
  intensity,
  pointerRef,
  onContextLost,
}: AtmosphericCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 0, 5.2], fov: 46, near: 0.1, far: 30 }}
      gl={{
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
        stencil: false,
        depth: false,
      }}
      onCreated={({ gl }) => {
        const handleLost = (e: Event) => {
          e.preventDefault();
          onContextLost();
        };
        gl.domElement.addEventListener("webglcontextlost", handleLost, false);
      }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <EmberParticles intensity={intensity} pointerRef={pointerRef} />
      <HorizonWaveField intensity={intensity} pointerRef={pointerRef} />
    </Canvas>
  );
}
