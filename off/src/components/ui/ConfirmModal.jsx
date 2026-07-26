import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, X } from 'lucide-react';

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirmation requise",
  message = "Êtes-vous sûr de vouloir effectuer cette action ?",
  confirmText = "Confirmer",
  cancelText = "Annuler",
  variant = "warning"
}) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        
        {/* Backdrop sombre semi-transparent */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#1a1810]/60 backdrop-blur-sm"
        />

        {/* Card Modal animée (Scale Up depuis le centre) */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-md bg-[var(--color-bg)] rounded-3xl p-6 sm:p-8 border border-[#2563eb]/40 shadow-warm-lg z-10 space-y-6"
        >
          {/* Bouton fermeture X */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl text-[var(--color-text)]/60 hover:bg-[#2563eb]/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* En-tête Icone & Titre */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-[#2563eb]/20 border border-[#2563eb]/40 flex items-center justify-center text-[#1d4ed8] shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[var(--color-text)]">{title}</h3>
              <span className="text-xs font-semibold text-[#1d4ed8] uppercase tracking-wider">
                Action Sensible
              </span>
            </div>
          </div>

          {/* Message de confirmation */}
          <p className="text-sm text-[var(--color-text)]/80 leading-relaxed font-normal">
            {message}
          </p>

          {/* Boutons d'action */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 text-sm font-semibold text-[var(--color-text)] border border-[#2563eb]/30 rounded-xl hover:bg-[#2563eb]/10 transition-colors"
            >
              {cancelText}
            </button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-[var(--color-bg)] font-bold text-sm rounded-xl shadow-warm hover:opacity-95 transition-opacity"
            >
              {confirmText}
            </motion.button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
