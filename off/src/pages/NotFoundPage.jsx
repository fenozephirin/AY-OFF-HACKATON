import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshWobbleMaterial } from '@react-three/drei';
import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function FloatingShape() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.8;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <MeshWobbleMaterial factor={0.6} speed={3} color="#2563eb" roughness={0.2} metalness={0.8} />
      </mesh>
    </Float>
  );
}

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden transition-colors">
      
      {/* Scene 3D */}
      <div className="w-64 h-64 relative mb-6">
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <FloatingShape />
        </Canvas>
      </div>

      <motion.h1
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#1d4ed8] to-[#60a5fa]"
      >
        404
      </motion.h1>

      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-2xl font-extrabold mt-2 text-[var(--color-text)]"
      >
        Oups ! Cette page s'est perdue dans le Metaverse 🤖
      </motion.h2>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xs text-[var(--color-text-muted)] mt-2 max-w-sm"
      >
        La page que tu recherches n'existe pas ou a été déplacée. Reviens sur le chemin de l'apprentissage !
      </motion.p>

      <motion.button
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ delay: 0.3 }}
        onClick={() => navigate('/')}
        className="mt-8 px-6 py-3.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-sm rounded-2xl shadow-warm shadow-[#2563eb]/30 flex items-center gap-2"
      >
        <Home className="w-4 h-4" />
        Retour à l'accueil
      </motion.button>
    </div>
  );
}
