"use client";

import * as React from "react";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

function Orb() {
  return (
    <Float speed={1.3} rotationIntensity={0.9} floatIntensity={1.1}>
      <mesh scale={1.35}>
        <icosahedronGeometry args={[1, 12]} />
        <MeshDistortMaterial
          color="#2bd49a"
          emissive="#0b7a63"
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.65}
          distort={0.34}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

/** Subtle floating distorted orb in the brand color. Lazy + client-only. */
export default function HeroOrb() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 3, 3]} intensity={1.4} />
      <pointLight position={[-3, -2, -2]} color="#19C2C2" intensity={6} />
      <pointLight position={[2, 2, 2]} color="#34E5B0" intensity={4} />
      <Orb />
    </Canvas>
  );
}
