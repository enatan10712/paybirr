"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshWobbleMaterial } from "@react-three/drei";
import * as THREE from "three";

export default function WalletCard3D() {
  const cardRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (cardRef.current) {
      cardRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.1;
      cardRef.current.rotation.y = Math.cos(state.clock.getElapsedTime() * 0.2) * 0.2;
    }
  });

  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={2}>
      <group ref={cardRef}>
        {/* Main Card Body */}
        <mesh>
          <boxGeometry args={[3.3, 2.1, 0.05]} />
          <meshStandardMaterial
            color="#111111"
            metalness={0.8}
            roughness={0.2}
            envMapIntensity={1}
          />
        </mesh>

        {/* Metallic Border */}
        <mesh scale={[1.02, 1.02, 1.02]}>
          <boxGeometry args={[3.3, 2.1, 0.05]} />
          <meshStandardMaterial
            color="#E5E4E2"
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>

        {/* Neon Accent */}
        <mesh position={[1.2, 0.7, 0.03]}>
          <circleGeometry args={[0.2, 32]} />
          <meshBasicMaterial color="#00FF00" />
        </mesh>
      </group>
    </Float>
  );
}
