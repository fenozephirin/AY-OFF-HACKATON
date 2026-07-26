import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, MeshWobbleMaterial } from '@react-three/drei';

// Composant 3D interne pour le loader (Ring 3D rotatif)
function SpinningRing() {
  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={1}>
      <mesh rotation={[0.4, 0.4, 0]}>
        <torusGeometry args={[1.2, 0.35, 32, 64]} />
        <MeshWobbleMaterial
          color="#2563eb"
          factor={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

export default function Loader({ text = "Chargement de la plateforme..." }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-bg)] bg-opacity-95 backdrop-blur-md"
    >
      {/* Container du Canvas 3D */}
      <div className="relative w-48 h-48 mb-6">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} />
          <pointLight position={[-5, -5, -5]} color="#1d4ed8" intensity={1} />
          <Suspense fallback={null}>
            <SpinningRing />
          </Suspense>
        </Canvas>

        {/* Effet d'éclat lumineux d'arrière-plan */}
        <div className="absolute inset-0 bg-[#2563eb] opacity-20 blur-2xl rounded-full pointer-events-none animate-pulse-glow" />
      </div>

      {/* Texte et message */}
      <motion.h3
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-lg font-semibold text-[var(--color-text)] mb-4 text-center px-4"
      >
        {text}
      </motion.h3>

      {/* Barre de progression animée (#1d4ed8) */}
      <div className="w-64 h-2 bg-[#2563eb]/20 rounded-full overflow-hidden p-0.5 border border-[#2563eb]/30 shadow-inner">
        <motion.div
          className="h-full bg-gradient-to-r from-[#2563eb] via-[#1d4ed8] to-[#2563eb] rounded-full"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: 'easeInOut',
          }}
        />
      </div>
    </motion.div>
  );
}
