import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, OrbitControls, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// 🤖 Petit Robot Assistant Mignon avec Suiveur de Curseur (Mouse Tracker 3D)
function RobotBuddy() {
  const groupRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const px = state.pointer.x; // -1 (gauche) à +1 (droite)
    const py = state.pointer.y; // -1 (bas) à +1 (haut)

    // 1. Suivi fluide du curseur par la TÊTE du robot
    if (headRef.current) {
      const targetRotY = px * 0.75;
      const targetRotX = -py * 0.45;
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetRotY, 0.1);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRotX, 0.1);
    }

    // 2. Déplacement subtil des YEUX dans la direction du regard
    if (leftEyeRef.current && rightEyeRef.current) {
      const targetEyeX = px * 0.08;
      const targetEyeY = py * 0.06;
      leftEyeRef.current.position.x = THREE.MathUtils.lerp(leftEyeRef.current.position.x, -0.32 + targetEyeX, 0.12);
      leftEyeRef.current.position.y = THREE.MathUtils.lerp(leftEyeRef.current.position.y, 0.08 + targetEyeY, 0.12);

      rightEyeRef.current.position.x = THREE.MathUtils.lerp(rightEyeRef.current.position.x, 0.32 + targetEyeX, 0.12);
      rightEyeRef.current.position.y = THREE.MathUtils.lerp(rightEyeRef.current.position.y, 0.08 + targetEyeY, 0.12);
    }

    // 3. Inclinaison globale douce du corps vers le curseur
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, px * 0.2, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -py * 0.1, 0.05);
    }

    // 4. Salut amical du bras gauche
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = 0.5 + Math.sin(t * 3.5) * 0.15;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.3} floatIntensity={1.2}>
      <group ref={groupRef} scale={1.1} position={[0, -0.1, 0]}>
        
        {/* TÊTE du Robot */}
        <group ref={headRef} position={[0, 0.5, 0]}>
          
          {/* Casque extérieur blanc/bleu très doux */}
          <RoundedBox args={[1.5, 1.3, 1.2]} radius={0.3} smoothness={4}>
            <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.4} />
          </RoundedBox>

          {/* Oreilles / Écouteurs néons Bleu Royal */}
          <mesh position={[-0.82, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.15, 24]} />
            <meshStandardMaterial color="#2563eb" emissive="#3b82f6" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0.82, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.15, 24]} />
            <meshStandardMaterial color="#2563eb" emissive="#3b82f6" emissiveIntensity={0.6} />
          </mesh>

          {/* Visière sombre glossy (Écran du visage) */}
          <mesh position={[0, 0.05, 0.61]}>
            <planeGeometry args={[1.22, 0.82]} />
            <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.9} />
          </mesh>

          {/* Œil Gauche Lumineux (Néon Cyan/Bleu) */}
          <mesh ref={leftEyeRef} position={[-0.32, 0.08, 0.63]}>
            <sphereGeometry args={[0.15, 24, 24]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={1.4} />
          </mesh>

          {/* Œil Droit Lumineux */}
          <mesh ref={rightEyeRef} position={[0.32, 0.08, 0.63]}>
            <sphereGeometry args={[0.15, 24, 24]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={1.4} />
          </mesh>

          {/* Sourire mignon lumineux */}
          <mesh position={[0, -0.2, 0.63]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.18, 0.028, 16, 32, Math.PI]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
          </mesh>

          {/* Antenne supérieure interactive */}
          <mesh position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.3, 16]} />
            <meshStandardMaterial color="#64748b" metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.95, 0]}>
            <sphereGeometry args={[0.12, 24, 24]} />
            <meshStandardMaterial color="#2563eb" emissive="#60a5fa" emissiveIntensity={1.5} />
          </mesh>
        </group>

        {/* CORPS du Robot */}
        <group position={[0, -0.75, 0]}>
          <RoundedBox args={[1.25, 1.15, 1.05]} radius={0.25} smoothness={4}>
            <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.2} />
          </RoundedBox>

          {/* Coeur Tech / Puce d'énergie Bleu Royal */}
          <mesh position={[0, 0.1, 0.54]}>
            <circleGeometry args={[0.24, 32]} />
            <meshStandardMaterial color="#2563eb" emissive="#3b82f6" emissiveIntensity={0.9} />
          </mesh>

          {/* Détail bande ventrale */}
          <mesh position={[0, -0.28, 0.54]}>
            <boxGeometry args={[0.7, 0.12, 0.02]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.5} />
          </mesh>
        </group>

        {/* Bras Gauche (salue avec animation) */}
        <group ref={leftArmRef} position={[-0.8, -0.65, 0]}>
          <RoundedBox args={[0.22, 0.65, 0.22]} radius={0.08} smoothness={4}>
            <meshStandardMaterial color="#2563eb" roughness={0.3} metalness={0.6} />
          </RoundedBox>
        </group>

        {/* Bras Droit */}
        <group ref={rightArmRef} position={[0.8, -0.65, 0]}>
          <RoundedBox args={[0.22, 0.65, 0.22]} radius={0.08} smoothness={4}>
            <meshStandardMaterial color="#2563eb" roughness={0.3} metalness={0.6} />
          </RoundedBox>
        </group>

      </group>
    </Float>
  );
}

export default function Mascot3D({ title = "Votre mascotte Robot Assistant Mi-bosy" }) {
  return (
    <div className="w-full h-[320px] md:h-[400px] relative flex flex-col items-center justify-center">
      <Canvas camera={{ position: [0, 0, 4.8], fov: 45 }}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[5, 8, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4, -4, 3]} color="#2563eb" intensity={1.2} />
        <pointLight position={[4, 4, 3]} color="#60a5fa" intensity={0.9} />
        <RobotBuddy />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      {/* Ombre portée et lueur Bleu Royal */}
      <div className="absolute bottom-4 w-36 h-6 bg-[#2563eb]/25 blur-xl rounded-full pointer-events-none animate-pulse-glow" />
    </div>
  );
}
