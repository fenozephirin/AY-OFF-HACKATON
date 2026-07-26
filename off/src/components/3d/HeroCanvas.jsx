import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, OrbitControls } from '@react-three/drei';

// ══════════════════════════════════════════════════
// Personnage enfant en 3D (proportions enfant)
// ══════════════════════════════════════════════════
function ChildFigure() {
  const bodyRef = useRef();

  useFrame((state) => {
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.08;
      bodyRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.12;
    }
  });

  const skinColor = '#fcd5a0';
  const shirtColor = '#2563eb';
  const pantsColor = '#1e3a8a';
  const hairColor = '#1a1010';

  return (
    <group ref={bodyRef} scale={0.85}>
      {/* Cheveux */}
      <mesh position={[0, 1.58, 0]}>
        <sphereGeometry args={[0.41, 32, 32]} />
        <meshStandardMaterial color={hairColor} roughness={0.9} />
      </mesh>

      {/* Tête */}
      <mesh position={[0, 1.3, 0]}>
        <sphereGeometry args={[0.38, 32, 32]} />
        <meshStandardMaterial color={skinColor} roughness={0.8} />
      </mesh>

      {/* Yeux gauche */}
      <mesh position={[-0.13, 1.35, 0.34]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      {/* Reflet œil gauche */}
      <mesh position={[-0.10, 1.38, 0.39]}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Yeux droite */}
      <mesh position={[0.13, 1.35, 0.34]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      {/* Reflet œil droit */}
      <mesh position={[0.16, 1.38, 0.39]}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Sourcils */}
      <mesh position={[-0.13, 1.43, 0.33]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.1, 0.025, 0.02]} />
        <meshStandardMaterial color={hairColor} />
      </mesh>
      <mesh position={[0.13, 1.43, 0.33]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.1, 0.025, 0.02]} />
        <meshStandardMaterial color={hairColor} />
      </mesh>

      {/* Bouche (sourire) */}
      <mesh position={[0, 1.2, 0.36]} rotation={[0.3, 0, 0]}>
        <torusGeometry args={[0.07, 0.015, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#c0706e" />
      </mesh>

      {/* Cou */}
      <mesh position={[0, 0.93, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.2, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.8} />
      </mesh>

      {/* Corps / T-shirt */}
      <mesh position={[0, 0.42, 0]}>
        <RoundedBox args={[0.62, 0.72, 0.33]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color={shirtColor} roughness={0.7} />
        </RoundedBox>
      </mesh>

      {/* Bras gauche */}
      <mesh position={[-0.46, 0.52, 0]} rotation={[0, 0, Math.PI / 6]}>
        <RoundedBox args={[0.17, 0.6, 0.17]} radius={0.06} smoothness={4}>
          <meshStandardMaterial color={shirtColor} roughness={0.7} />
        </RoundedBox>
      </mesh>
      {/* Main gauche */}
      <mesh position={[-0.65, 0.22, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.8} />
      </mesh>

      {/* Bras droit */}
      <mesh position={[0.46, 0.52, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <RoundedBox args={[0.17, 0.6, 0.17]} radius={0.06} smoothness={4}>
          <meshStandardMaterial color={shirtColor} roughness={0.7} />
        </RoundedBox>
      </mesh>
      {/* Main droite */}
      <mesh position={[0.65, 0.22, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.8} />
      </mesh>

      {/* Jambe gauche */}
      <mesh position={[-0.21, -0.38, 0]}>
        <RoundedBox args={[0.23, 0.62, 0.23]} radius={0.07} smoothness={4}>
          <meshStandardMaterial color={pantsColor} roughness={0.7} />
        </RoundedBox>
      </mesh>
      {/* Pied gauche */}
      <mesh position={[-0.21, -0.73, 0.06]}>
        <RoundedBox args={[0.2, 0.12, 0.3]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color="#0f172a" roughness={0.8} />
        </RoundedBox>
      </mesh>

      {/* Jambe droite */}
      <mesh position={[0.21, -0.38, 0]}>
        <RoundedBox args={[0.23, 0.62, 0.23]} radius={0.07} smoothness={4}>
          <meshStandardMaterial color={pantsColor} roughness={0.7} />
        </RoundedBox>
      </mesh>
      {/* Pied droit */}
      <mesh position={[0.21, -0.73, 0.06]}>
        <RoundedBox args={[0.2, 0.12, 0.3]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color="#0f172a" roughness={0.8} />
        </RoundedBox>
      </mesh>

      {/* Étoile / Badge étudiant sur le t-shirt */}
      <mesh position={[0.15, 0.58, 0.17]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.7} roughness={0.2} emissive="#fbbf24" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

// ══════════════════════════════════════════════════
// Livre en orbite
// ══════════════════════════════════════════════════
function Book({ color = '#1d4ed8', pageColor = '#f8fafc' }) {
  return (
    <group>
      {/* Couverture */}
      <mesh>
        <boxGeometry args={[0.36, 0.46, 0.1]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Pages intérieures */}
      <mesh position={[0.05, 0, 0.01]}>
        <boxGeometry args={[0.27, 0.42, 0.07]} />
        <meshStandardMaterial color={pageColor} roughness={0.9} />
      </mesh>
      {/* Ligne de titre */}
      <mesh position={[-0.02, 0.1, 0.056]}>
        <boxGeometry args={[0.22, 0.025, 0.01]} />
        <meshStandardMaterial color="rgba(255,255,255,0.6)" />
      </mesh>
      <mesh position={[-0.02, 0.06, 0.056]}>
        <boxGeometry args={[0.16, 0.018, 0.01]} />
        <meshStandardMaterial color="rgba(255,255,255,0.4)" />
      </mesh>
    </group>
  );
}

// ══════════════════════════════════════════════════
// Laptop en orbite
// ══════════════════════════════════════════════════
function Laptop() {
  return (
    <group>
      {/* Base */}
      <mesh position={[0, -0.07, 0]}>
        <RoundedBox args={[0.55, 0.05, 0.38]} radius={0.03} smoothness={4}>
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.15} />
        </RoundedBox>
      </mesh>
      {/* Clavier */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[0.45, 0.01, 0.28]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>
      {/* Touchpad */}
      <mesh position={[0, -0.04, 0.08]}>
        <boxGeometry args={[0.16, 0.01, 0.1]} />
        <meshStandardMaterial color="#475569" roughness={0.4} />
      </mesh>
      {/* Ecran (fond) */}
      <mesh position={[0, 0.2, -0.16]} rotation={[-Math.PI / 5.5, 0, 0]}>
        <RoundedBox args={[0.53, 0.35, 0.04]} radius={0.03} smoothness={4}>
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.15} />
        </RoundedBox>
      </mesh>
      {/* Ecran (affichage lumineux) */}
      <mesh position={[0, 0.2, -0.14]} rotation={[-Math.PI / 5.5, 0, 0]}>
        <boxGeometry args={[0.46, 0.29, 0.01]} />
        <meshStandardMaterial color="#1e3a8a" emissive="#2563eb" emissiveIntensity={0.7} />
      </mesh>
      {/* Lignes de code simulées */}
      {[-0.07, -0.01, 0.05].map((y, i) => (
        <mesh key={i} position={[-0.05 + i * 0.03, 0.2 + y * 0.7, -0.135]} rotation={[-Math.PI / 5.5, 0, 0]}>
          <boxGeometry args={[0.12 + i * 0.04, 0.012, 0.001]} />
          <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

// ══════════════════════════════════════════════════
// Manette de jeu en orbite
// ══════════════════════════════════════════════════
function Gamepad() {
  return (
    <group scale={0.9}>
      {/* Corps principal */}
      <mesh>
        <RoundedBox args={[0.58, 0.35, 0.15]} radius={0.09} smoothness={4}>
          <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.4} />
        </RoundedBox>
      </mesh>
      {/* Poignée gauche */}
      <mesh position={[-0.2, -0.22, 0]}>
        <RoundedBox args={[0.2, 0.26, 0.14]} radius={0.07} smoothness={4}>
          <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.4} />
        </RoundedBox>
      </mesh>
      {/* Poignée droite */}
      <mesh position={[0.2, -0.22, 0]}>
        <RoundedBox args={[0.2, 0.26, 0.14]} radius={0.07} smoothness={4}>
          <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.4} />
        </RoundedBox>
      </mesh>
      {/* D-pad */}
      <mesh position={[-0.16, 0.03, 0.08]}>
        <cylinderGeometry args={[0.075, 0.075, 0.02, 16]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {/* Boutons (ABXY) */}
      <mesh position={[0.17, 0.06, 0.08]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#2563eb" emissive="#2563eb" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0.22, 0.02, 0.08]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0.12, 0.02, 0.08]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0.17, -0.02, 0.08]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#93c5fd" emissive="#93c5fd" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

// ══════════════════════════════════════════════════
// Groupe orbital (anneau + objet qui tourne)
// ══════════════════════════════════════════════════
function OrbitalGroup({ tiltX = 0, tiltZ = 0, orbitRadius = 2.2, speed = 0.5, offsetAngle = 0, ringColor = '#2563eb', children }) {
  const objRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offsetAngle;
    if (objRef.current) {
      objRef.current.position.x = Math.cos(t) * orbitRadius;
      objRef.current.position.z = Math.sin(t) * orbitRadius;
      objRef.current.rotation.y += 0.025;
    }
    // Légère pulsation de l'anneau
    if (ringRef.current) {
      ringRef.current.material.opacity = 0.25 + Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
    }
  });

  return (
    <group rotation={[tiltX, 0, tiltZ]}>
      {/* Anneau orbital */}
      <mesh ref={ringRef}>
        <torusGeometry args={[orbitRadius, 0.022, 16, 120]} />
        <meshStandardMaterial
          color={ringColor}
          metalness={0.5}
          roughness={0.3}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Objet orbitant */}
      <group ref={objRef}>
        {children}
      </group>
    </group>
  );
}

// ══════════════════════════════════════════════════
// Second objet sur même orbite (décalé de π)
// ══════════════════════════════════════════════════
function OrbitalGroupDual({ tiltX = 0, tiltZ = 0, orbitRadius = 2.2, speed = 0.5, offsetAngle = 0, ringColor = '#2563eb', children, children2 }) {
  const objRef = useRef();
  const obj2Ref = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offsetAngle;
    if (objRef.current) {
      objRef.current.position.x = Math.cos(t) * orbitRadius;
      objRef.current.position.z = Math.sin(t) * orbitRadius;
      objRef.current.rotation.y += 0.025;
    }
    if (obj2Ref.current) {
      obj2Ref.current.position.x = Math.cos(t + Math.PI) * orbitRadius;
      obj2Ref.current.position.z = Math.sin(t + Math.PI) * orbitRadius;
      obj2Ref.current.rotation.y -= 0.025;
    }
    if (ringRef.current) {
      ringRef.current.material.opacity = 0.25 + Math.sin(state.clock.elapsedTime * 1.2) * 0.08;
    }
  });

  return (
    <group rotation={[tiltX, 0, tiltZ]}>
      <mesh ref={ringRef}>
        <torusGeometry args={[orbitRadius, 0.022, 16, 120]} />
        <meshStandardMaterial color={ringColor} metalness={0.5} roughness={0.3} transparent opacity={0.3} />
      </mesh>
      <group ref={objRef}>{children}</group>
      <group ref={obj2Ref}>{children2}</group>
    </group>
  );
}

// ══════════════════════════════════════════════════
// Scène complète : Enfant Apprenant + Objets Orbitaux
// ══════════════════════════════════════════════════
function LearningScene() {
  return (
    <group>
      {/* === Enfant au centre === */}
      <ChildFigure />

      {/* === Orbite 1 : Livres (plan horizontal légèrement incliné) === */}
      <OrbitalGroupDual
        tiltX={Math.PI / 12}
        tiltZ={0}
        orbitRadius={2.1}
        speed={0.55}
        offsetAngle={0}
        ringColor="#2563eb"
        children={<Book color="#1d4ed8" />}
        children2={<Book color="#1e40af" pageColor="#eff6ff" />}
      />

      {/* === Orbite 2 : Laptop (plan incliné perpendiculaire) === */}
      <OrbitalGroup
        tiltX={0}
        tiltZ={Math.PI / 2.5}
        orbitRadius={2.3}
        speed={0.38}
        offsetAngle={Math.PI / 3}
        ringColor="#3b82f6"
      >
        <Laptop />
      </OrbitalGroup>

      {/* === Orbite 3 : Manette (plan diagonal) === */}
      <OrbitalGroup
        tiltX={-Math.PI / 4}
        tiltZ={Math.PI / 4}
        orbitRadius={2.0}
        speed={0.65}
        offsetAngle={Math.PI}
        ringColor="#60a5fa"
      >
        <Gamepad />
      </OrbitalGroup>
    </group>
  );
}

// ══════════════════════════════════════════════════
// Canvas principal exporté
// ══════════════════════════════════════════════════
export default function HeroCanvas() {
  return (
    <div className="relative w-full h-[440px] md:h-[540px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 1.2, 7], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[8, 12, 6]} intensity={1.8} color="#ffffff" castShadow />
        <directionalLight position={[-8, -4, -6]} intensity={0.6} color="#dbeafe" />
        <pointLight position={[0, 3, 3]} intensity={1.4} color="#2563eb" />
        <pointLight position={[0, -2, 2]} intensity={0.5} color="#60a5fa" />

        <LearningScene />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1.2}
          maxPolarAngle={Math.PI / 1.6}
          minPolarAngle={Math.PI / 3.5}
        />
      </Canvas>

      {/* Glow d'ambiance Bleu Royal */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] opacity-15 blur-3xl rounded-full pointer-events-none -z-10 animate-pulse-glow" />
    </div>
  );
}
