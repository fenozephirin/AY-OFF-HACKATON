import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot } from 'lucide-react';
import BingoHead3D from '../components/3d/BingoHead3D';

const LOADING_MESSAGES = [
  'Bingo prépare votre espace d\'apprentissage…',
  'Initialisation de l\'assistant Bingo IA…',
  'Récupération de vos statistiques & compétences…',
  'Chargement des laboratoires interactifs…',
  'Analyse de votre parcours en cours…',
];

export default function LoadingPage() {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col items-center justify-center p-6 text-center transition-colors duration-300 relative overflow-hidden">

      {/* ── Halos de fond ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-[#2563eb]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-48 h-48 bg-[#60a5fa]/6 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-56 h-56 bg-[#f59e0b]/5 rounded-full blur-2xl pointer-events-none" />

      {/* ── Bingo Head ── */}
      <div className="w-72 h-64 relative">
        <BingoHead3D isLoading={true} height="256px" />
      </div>

      {/* ── Carte glassmorphisme ── */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.5 }}
        className="glass-hero rounded-3xl border border-[#2563eb]/20 shadow-warm-lg px-8 py-6 max-w-sm w-full space-y-5 mt-2"
      >
        {/* Titre */}
        <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] flex items-center justify-center shadow-warm">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-extrabold text-[var(--color-text)]">
            Bingo <span className="text-gradient">Mi-bosy</span>
          </span>
        </div>

        {/* Message rotatif */}
        <div className="h-8 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="text-xs font-semibold text-[#2563eb] absolute inset-0 flex items-center justify-center"
            >
              {LOADING_MESSAGES[msgIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Barre de progression fluide */}
        <div className="h-1.5 progress-track rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#2563eb] rounded-full"
            initial={{ x: '-100%' }}
            animate={{ x: '150%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          />
        </div>

        {/* Points de chargement */}
        <div className="flex items-center justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 rounded-full bg-[#2563eb]/60"
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
              transition={{
                repeat: Infinity,
                duration: 1.0,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
