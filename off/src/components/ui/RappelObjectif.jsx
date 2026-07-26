import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Flame, ArrowRight, X, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function RappelObjectif() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!currentUser) return;

    // Détecter la dernière visite enregistrée dans localStorage
    const lastVisitKey = `last_learning_visit_${currentUser.uid}`;
    const lastVisit = localStorage.getItem(lastVisitKey);
    const now = Date.now();

    // 48 heures en millisecondes = 48 * 3600 * 1000 = 172 800 000 ms
    const hours48 = 48 * 60 * 60 * 1000;

    if (!lastVisit || (now - parseInt(lastVisit, 10)) > hours48) {
      // Afficher le rappel après 1.5 seconde
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [currentUser]);

  const handleResume = () => {
    if (currentUser) {
      localStorage.setItem(`last_learning_visit_${currentUser.uid}`, Date.now().toString());
    }
    setIsOpen(false);
    navigate('/cours');
  };

  const handleRemindLater = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        
        {/* Backdrop Flouté Dynamique */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleRemindLater}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
        />

        {/* Pop-up Modal au Design Glassmorphism Premium */}
        <motion.div
          initial={{ scale: 0.85, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.85, y: 20, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="relative w-full max-w-md glass-hero rounded-3xl p-8 border border-[#2563eb]/25 shadow-warm-lg z-10 text-center space-y-6 overflow-hidden"
        >
          {/* Lueur d'arrière-plan */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#2563eb]/15 rounded-full blur-3xl pointer-events-none" />

          <button
            onClick={handleRemindLater}
            className="absolute top-5 right-5 p-2 rounded-xl text-[var(--color-text-muted)] hover:bg-[#2563eb]/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] flex items-center justify-center text-white mx-auto shadow-warm">
            <Flame className="w-8 h-8 animate-bounce" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/20 text-[#2563eb] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Rappel de Motivation</span>
            </div>
            <h3 className="text-2xl font-extrabold text-[var(--color-text)]">
              On garde le rythme, {currentUser?.displayName || "Développeur"} ! 🔥
            </h3>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
              Cela fait plus de 48h que vous n'avez pas pratiqué. N'interrompez pas votre progression et maintenez votre série d'apprentissage active !
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleResume}
              className="w-full py-3.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-extrabold text-sm rounded-2xl shadow-warm flex items-center justify-center gap-2 border border-white/20 transition-all"
            >
              <span>Reprendre mes cours maintenant</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            <button
              onClick={handleRemindLater}
              className="w-full py-2.5 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[#2563eb] transition-colors"
            >
              Me rappeler plus tard
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
