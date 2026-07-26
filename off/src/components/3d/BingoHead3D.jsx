import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import soundService from '../../services/soundService';

// ── Particule de pensée flottante ─────────────────────────────────────────────
function ThinkingParticle({ offset }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + offset;
    if (ref.current) {
      ref.current.position.y = 0.9 + Math.sin(t * 1.8) * 0.22 + offset * 0.14;
      ref.current.position.x = Math.cos(t * 1.2 + offset) * 0.52;
      ref.current.material.opacity = 0.55 + Math.sin(t * 2.5) * 0.35;
    }
  });
  const scale = 0.04 + offset * 0.022;
  return (
    <mesh ref={ref} position={[0, 0.9, 0.3]} scale={[scale, scale, scale]}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshStandardMaterial
        color="#2563eb"
        emissive="#60a5fa"
        emissiveIntensity={1.4}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

// ── Anneau holographique ───────────────────────────────────────────────────────
function AuraRing({ isLoading }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (ref.current) {
      ref.current.rotation.z = t * (isLoading ? 2.8 : 0.4);
      ref.current.rotation.x = Math.sin(t * 1.4) * 0.3;
      const pulse = 1 + Math.sin(t * (isLoading ? 4 : 1.5)) * (isLoading ? 0.05 : 0.015);
      ref.current.scale.setScalar(pulse);
    }
  });
  return (
    <group ref={ref} position={[0, 0.05, 0]}>
      <mesh>
        <torusGeometry args={[1.3, 0.022, 16, 64]} />
        <meshStandardMaterial
          color={isLoading ? '#3b82f6' : '#2563eb'}
          emissive={isLoading ? '#60a5fa' : '#3b82f6'}
          emissiveIntensity={isLoading ? 2.2 : 1.0}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.05, 0.012, 12, 48]} />
        <meshStandardMaterial
          color={isLoading ? '#60a5fa' : '#93c5fd'}
          emissive={isLoading ? '#93c5fd' : '#bfdbfe'}
          emissiveIntensity={1.2}
          transparent
          opacity={0.65}
        />
      </mesh>
    </group>
  );
}

// ── Modèle 3D Tête de Bingo ───────────────────────────────────────────────────
function BingoHeadModel({ isLoading = false }) {
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const blinkRef = useRef({ timer: 0, blinking: false });

  const eyeColor = isLoading ? '#60a5fa' : '#38bdf8';
  const eyeEmissive = isLoading ? '#2563eb' : '#0ea5e9';

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const px = state.pointer.x;
    const py = state.pointer.y;

    // Mouse tracking — tête
    if (headRef.current) {
      const targetRotY = px * 0.88;
      const targetRotX = -py * 0.52;
      const tiltZ = isLoading ? Math.sin(t * 3.2) * 0.12 : Math.sin(t * 1.4) * 0.03;
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetRotY, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRotX, 0.08);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, tiltZ, 0.08);
    }

    // Mouse tracking — pupilles
    if (leftEyeRef.current && rightEyeRef.current) {
      const ex = px * 0.1;
      const ey = py * 0.08;
      leftEyeRef.current.position.x = THREE.MathUtils.lerp(leftEyeRef.current.position.x, -0.34 + ex, 0.14);
      leftEyeRef.current.position.y = THREE.MathUtils.lerp(leftEyeRef.current.position.y, 0.08 + ey, 0.14);
      rightEyeRef.current.position.x = THREE.MathUtils.lerp(rightEyeRef.current.position.x, 0.34 + ex, 0.14);
      rightEyeRef.current.position.y = THREE.MathUtils.lerp(rightEyeRef.current.position.y, 0.08 + ey, 0.14);

      // Clignement naturel
      blinkRef.current.timer += 0.016;
      const blinkInterval = isLoading ? 1.8 : 3.5;
      if (blinkRef.current.timer > blinkInterval) {
        blinkRef.current.blinking = true;
        blinkRef.current.timer = 0;
      }
      if (blinkRef.current.blinking) {
        const blinkProgress = (blinkRef.current.timer % 0.25) / 0.25;
        const scaleY = blinkProgress < 0.5 ? 1 - blinkProgress * 2 : blinkProgress * 2 - 1;
        leftEyeRef.current.scale.y = Math.max(0.08, scaleY);
        rightEyeRef.current.scale.y = Math.max(0.08, scaleY);
        if (blinkRef.current.timer > 0.25) {
          blinkRef.current.blinking = false;
          leftEyeRef.current.scale.y = 1;
          rightEyeRef.current.scale.y = 1;
        }
      }

      // Émissivité pulsante
      const emissiveVal = isLoading ? 1.8 + Math.sin(t * 6) * 0.6 : 1.8 + Math.sin(t * 2) * 0.3;
      if (leftEyeRef.current.material) {
        leftEyeRef.current.material.emissiveIntensity = emissiveVal;
        rightEyeRef.current.material.emissiveIntensity = emissiveVal;
      }
    }
  });

  return (
    <Float speed={isLoading ? 3.8 : 1.8} rotationIntensity={0.25} floatIntensity={1.1}>
      <group scale={1.35} position={[0, -0.05, 0]}>

        <AuraRing isLoading={isLoading} />

        {isLoading && [0, 1, 2].map((i) => (
          <ThinkingParticle key={i} offset={i * 1.1} />
        ))}

        {/* ── TÊTE ── */}
        <group ref={headRef}>
          {/* Corps principal */}
          <mesh>
            <boxGeometry args={[1.5, 1.3, 1.2]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.12} metalness={0.45} />
          </mesh>
          {/* Biseau avant */}
          <mesh position={[0, 0, 0.01]}>
            <boxGeometry args={[1.48, 1.28, 1.18]} />
            <meshStandardMaterial color="#ffffff" roughness={0.08} metalness={0.35} />
          </mesh>

          {/* Oreilles */}
          {[-1, 1].map((side) => (
            <group key={side}>
              <mesh position={[side * 0.82, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.23, 0.23, 0.14, 32]} />
                <meshStandardMaterial
                  color="#2563eb"
                  emissive="#3b82f6"
                  emissiveIntensity={0.9}
                  roughness={0.2} metalness={0.6}
                />
              </mesh>
              <mesh position={[side * 0.88, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.1, 0.1, 0.05, 24]} />
                <meshStandardMaterial color="#ffffff" emissive="#93c5fd" emissiveIntensity={0.6} />
              </mesh>
            </group>
          ))}

          {/* Visière sombre */}
          <mesh position={[0, 0.06, 0.62]}>
            <planeGeometry args={[1.2, 0.85]} />
            <meshStandardMaterial color="#0f172a" roughness={0.04} metalness={0.96} />
          </mesh>
          {/* Reflet */}
          <mesh position={[-0.25, 0.28, 0.625]}>
            <planeGeometry args={[0.28, 0.06]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.12} />
          </mesh>

          {/* Yeux */}
          <mesh ref={leftEyeRef} position={[-0.34, 0.08, 0.64]}>
            <sphereGeometry args={[0.145, 24, 24]} />
            <meshStandardMaterial color={eyeColor} emissive={eyeEmissive} emissiveIntensity={1.8} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.34, 0.08, 0.64]}>
            <sphereGeometry args={[0.145, 24, 24]} />
            <meshStandardMaterial color={eyeColor} emissive={eyeEmissive} emissiveIntensity={1.8} />
          </mesh>

          {/* Bouche */}
          {isLoading ? (
            [-0.2, 0, 0.2].map((x, i) => (
              <mesh key={i} position={[x, -0.2, 0.64]}>
                <sphereGeometry args={[0.04, 12, 12]} />
                <meshStandardMaterial color="#2563eb" emissive="#60a5fa" emissiveIntensity={1.6} transparent opacity={0.95} />
              </mesh>
            ))
          ) : (
            <mesh position={[0, -0.19, 0.64]} rotation={[0, 0, Math.PI]}>
              <torusGeometry args={[0.2, 0.028, 16, 32, Math.PI]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1.4} />
            </mesh>
          )}

          {/* Joues (satisfait) */}
          {!isLoading && (
            <>
              <mesh position={[-0.44, -0.1, 0.63]}>
                <circleGeometry args={[0.1, 24]} />
                <meshStandardMaterial color="#f9a8d4" transparent opacity={0.45} />
              </mesh>
              <mesh position={[0.44, -0.1, 0.63]}>
                <circleGeometry args={[0.1, 24]} />
                <meshStandardMaterial color="#f9a8d4" transparent opacity={0.45} />
              </mesh>
            </>
          )}

          {/* Antenne */}
          <mesh position={[0, 0.76, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.3, 16]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.97, 0]}>
            <sphereGeometry args={[0.12, 24, 24]} />
            <meshStandardMaterial
              color="#2563eb"
              emissive="#60a5fa"
              emissiveIntensity={isLoading ? 2.5 : 1.5}
            />
          </mesh>

          {/* LED décoratives */}
          {[-0.4, 0, 0.4].map((x, i) => (
            <mesh key={i} position={[x, 0.45, 0.62]}>
              <sphereGeometry args={[0.025, 12, 12]} />
              <meshStandardMaterial
                color={i === 1 ? '#38bdf8' : '#2563eb'}
                emissive={i === 1 ? '#60a5fa' : '#3b82f6'}
                emissiveIntensity={isLoading ? 2.5 : 1.0}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

// ── Overlay chargement texte ──────────────────────────────────────────────────
function LoadingOverlay() {
  const [dots, setDots] = useState('');
  useEffect(() => {
    const iv = setInterval(() => setDots((d) => (d.length >= 3 ? '' : d + '.')), 450);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center gap-2 pointer-events-none z-10">
      <div className="w-44 h-1.5 rounded-full overflow-hidden bg-[#2563eb]/20 relative border border-[#2563eb]/30">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#60a5fa]"
          style={{ width: '50%', animation: 'scanProgress 1.4s ease-in-out infinite alternate' }}
        />
      </div>
      <p className="text-xs font-extrabold text-[#2563eb] tracking-wide">
        Bingo réfléchit{dots}
      </p>
      <style>{`
        @keyframes scanProgress {
          0%   { transform: translateX(-10px); }
          100% { transform: translateX(170px); }
        }
      `}</style>
    </div>
  );
}

// ── Background Animé d'Ondes Circulaires Lumineuses (Bleu Royal) ───────────────
function CircularWaveBackground({ isLoading }) {
  if (!isLoading) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden rounded-full z-0">
      {/* Ondes circulaires concentriques fluides */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute rounded-full border-2 border-[#2563eb]"
          style={{
            borderColor: i % 2 === 0 ? 'rgba(37, 99, 235, 0.6)' : 'rgba(96, 165, 250, 0.5)',
            boxShadow: i % 2 === 0 ? '0 0 24px rgba(37, 99, 235, 0.5)' : '0 0 30px rgba(96, 165, 250, 0.4)',
            animation: 'circularWave 2.6s cubic-bezier(0.25, 1, 0.5, 1) infinite',
            animationDelay: `${i * 0.58}s`,
          }}
        />
      ))}

      <style>{`
        @keyframes circularWave {
          0% {
            width: 30px;
            height: 30px;
            opacity: 0.9;
            transform: scale(0.8);
          }
          70% {
            opacity: 0.35;
          }
          100% {
            width: 340px;
            height: 340px;
            opacity: 0;
            transform: scale(1.15);
          }
        }
      `}</style>
    </div>
  );
}

// ── Export principal ──────────────────────────────────────────────────────────
export default function BingoHead3D({ isLoading = false, height = '260px' }) {
  const prevLoading = useRef(isLoading);

  useEffect(() => {
    if (prevLoading.current !== isLoading) {
      if (isLoading) {
        soundService.playThinking();
      } else {
        soundService.playSuccess();
      }
      prevLoading.current = isLoading;
    }
  }, [isLoading]);

  return (
    <div
      className="w-full relative flex flex-col items-center justify-center select-none"
      style={{ height }}
    >
      {/* Background animé d'ondes circulaires */}
      <CircularWaveBackground isLoading={isLoading} />

      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 44 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={1.3} />
        <directionalLight position={[5, 8, 5]} intensity={1.8} color="#ffffff" />
        <pointLight position={[-4, -3, 3]} color="#2563eb" intensity={1.6} />
        <pointLight position={[4, 4, 3]} color="#60a5fa" intensity={1.0} />
        <pointLight position={[0, -4, 2]} color="#93c5fd" intensity={0.6} />
        <BingoHeadModel isLoading={isLoading} />
      </Canvas>

      {isLoading && <LoadingOverlay />}

      {/* Ombre portée lumineuse Bleu Royal */}
      <div
        className={`absolute bottom-1 w-32 h-5 blur-2xl rounded-full pointer-events-none transition-all duration-700 animate-pulse-glow ${
          isLoading ? 'bg-[#2563eb]/45' : 'bg-[#2563eb]/30'
        }`}
      />
    </div>
  );
}
