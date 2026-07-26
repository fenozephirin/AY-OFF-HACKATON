import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, MeshWobbleMaterial } from '@react-three/drei';

function Rotating3DShape({ type = "Coffee" }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 1.2;
      meshRef.current.rotation.x += delta * 0.4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.2}>
      <mesh ref={meshRef}>
        {type === "Coffee" && (
          <cylinderGeometry args={[0.7, 0.5, 1.1, 32]} />
        )}
        {type === "Server" && (
          <boxGeometry args={[1.2, 0.9, 0.9]} />
        )}
        {type === "Container" && (
          <torusGeometry args={[0.7, 0.3, 16, 32]} />
        )}
        {type === "Code2" && (
          <octahedronGeometry args={[0.85]} />
        )}
        {type === "Database" && (
          <cylinderGeometry args={[0.8, 0.8, 1, 32]} />
        )}
        
        <MeshWobbleMaterial
          color="#2563eb"
          factor={0.2}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

export default function CourseIcon3D({ iconName = "Coffee" }) {
  return (
    <div className="w-16 h-16 relative">
      <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 3, 3]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-3, -3, -2]} color="#1d4ed8" intensity={1} />
        <Rotating3DShape type={iconName} />
      </Canvas>
    </div>
  );
}
