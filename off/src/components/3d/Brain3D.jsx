import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Icosahedron } from '@react-three/drei';

function PulsingBrainCore() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <Float speed={3} rotationIntensity={1.5} floatIntensity={1.8}>
      <mesh ref={meshRef} scale={1.4}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color="#2563eb"
          distort={0.45}
          speed={4}
          roughness={0.1}
          metalness={0.8}
          clearcoat={1}
        />
      </mesh>
    </Float>
  );
}

export default function Brain3D() {
  return (
    <div className="w-full h-[280px] sm:h-[340px] relative flex items-center justify-center">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-5, -5, -2]} color="#1d4ed8" intensity={1.2} />
        <PulsingBrainCore />
      </Canvas>
      <div className="absolute inset-0 bg-[#2563eb]/20 blur-3xl rounded-full pointer-events-none -z-10 animate-pulse-glow" />
    </div>
  );
}
