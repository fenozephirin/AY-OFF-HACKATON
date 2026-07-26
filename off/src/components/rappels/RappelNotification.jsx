import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, Clock, Flame, BookOpen, Target, CheckCircle2 } from 'lucide-react';
import { marquerRappelComplete } from '../../services/rappelService';

const TYPE_CONFIG = {
  STREAK_DANGER: { icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/20', label: 'Streak' },
  COURS_RAPPEL: { icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', label: 'Cours' },
  OBJECTIF: { icon: Target, color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/20', label: 'Objectif' },
  FOCUS: { icon: Clock, color: 'text-[#2563eb]', bg: 'bg-[#2563eb]/10', border: 'border-[#2563eb]/20', label: 'Focus' },
  GENERAL: { icon: Bell, color: 'text-gray-500', bg: 'bg-gray-500/10', border: 'border-gray-500/20', label: 'Rappel' },
};

export default function RappelNotification({ rappel, onClose }) {
  const [progress, setProgress] = useState(100);

  const config = TYPE_CONFIG[rappel?.type] || TYPE_CONFIG.GENERAL;
  const Icon = config.icon;

  useEffect(() => {
    if (!rappel) return;

    const duration = 10000;
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);
      if (remaining <= 0) {
        clearInterval(interval);
        handleClose();
      }
    }, 50);

    return () => clearInterval(interval);
  }, [rappel]);

  const handleClose = () => {
    onClose?.(rappel?.id);
  };

  const handleComplete = async () => {
    if (rappel?.id) {
      await marquerRappelComplete(rappel.id);
    }
    handleClose();
  };

  if (!rappel) return null;

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      className="fixed top-4 right-4 z-[60] max-w-sm w-full"
    >
      <div className={`rounded-2xl shadow-2xl border overflow-hidden ${config.bg} ${config.border} backdrop-blur-xl`}>
        {/* Barre de progression (auto-dismiss) */}
        <div className="h-1 bg-white/10 w-full">
          <motion.div
            className="h-full bg-[#2563eb]"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.05 }}
          />
        </div>

        <div className="p-4 flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0 border ${config.border}`}>
            <Icon className={`w-5 h-5 ${config.color}`} />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">
              {config.label}
            </p>
            <p className="text-sm font-semibold text-[var(--color-text)] leading-tight">
              {rappel.message}
            </p>
          </div>

          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              onClick={handleComplete}
              className="p-1.5 rounded-lg hover:bg-green-500/10 text-green-500 transition-colors"
              title="Compléter"
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleClose}
              className="p-1.5 rounded-lg hover:bg-gray-500/10 text-gray-400 transition-colors"
              title="Fermer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
