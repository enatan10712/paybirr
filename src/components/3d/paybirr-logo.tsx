"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Text } from "@react-three/drei";
import * as THREE from "three";

export default function PayBirrLogo3D() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <boxGeometry args={[2, 2, 0.2]} />
        <meshStandardMaterial color="#0A0A0A" metalness={0.9} roughness={0.1} />

        {/* Neon Green Edge Glow effect simulated with a slightly larger wireframe mesh */}
        <mesh scale={[1.02, 1.02, 1.1]}>
          <boxGeometry args={[2, 2, 0.2]} />
          <meshBasicMaterial color="#00FF00" wireframe transparent opacity={0.3} />
        </mesh>

        <Text
          position={[0, 0, 0.15]}
          fontSize={0.4}
          color="#00FF00"
          font="/fonts/Inter-Bold.ttf" // Note: need to ensure font exists or use default
          anchorX="center"
          anchorY="middle"
        >
          PayBirr
        </Text>
      </mesh>
    </Float>
  );
}
