import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, MessageSquare, Mic, Sparkles, X, Check, AlertTriangle } from 'lucide-react';
import { useAgent } from '../../context/AgentContext';
import BingoPopup from './BingoPopup';
import soundService from '../../services/soundService';

export default function AssistantVocal() {
  const {
    isListening,
    isSpeaking,
    isProcessing,
    transcript,
    lastResponse,
    confirmationState,
    isChatOpen,
    toggleChat,
  } = useAgent();

  const [showPopup, setShowPopup] = useState(false);
  const [popupData, setPopupData] = useState(null);

  // Afficher le popup Bingo lorsqu'une réponse vocale/action arrive
  React.useEffect(() => {
    if (lastResponse && !isProcessing) {
      setPopupData({
        intention: 'INCONNUE',
        transcript: transcript || '',
        response: lastResponse,
      });
      setShowPopup(true);
    }
  }, [lastResponse, isProcessing]);

  const handleButtonClick = () => {
    soundService.playClick();
    toggleChat();
  };

  return (
    <>
      {/* ================================================================ */}
      {/* ── Bouton Bingo côte à côte avec Focus Time (bottom-6 right-6) ── */}
      <div className="fixed bottom-6 right-6 z-40 flex items-end gap-2">

        {/* Floating Button */}
        <div className="relative">
          {/* Lueur pulsante si le chat est ouvert ou si l'IA parle/écoute */}
          {(isListening || isSpeaking || isChatOpen) && (
            <motion.div
              className="absolute inset-0 rounded-full bg-[#2563eb]"
              animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          )}

          <motion.button
            onClick={handleButtonClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`relative z-10 w-[56px] h-[56px] rounded-2xl flex items-center justify-center text-white shadow-warm-lg border-2 transition-all ${
              isChatOpen
                ? 'bg-gradient-to-tr from-[#2563eb] via-[#3b82f6] to-[#60a5fa] border-white shadow-[0_0_22px_rgba(37,99,235,0.6)]'
                : 'bg-gradient-to-tr from-[#2563eb] to-[#1d4ed8] border-white/30 hover:border-white'
            }`}
            title="Ouvrir Bingo Assistant IA (Discuter par message ou vocal)"
            id="bingo-assistant-btn"
          >
            {/* Robot Head / Chat Icon */}
            <div className="relative flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
              {/* Petit badge vert de statut en ligne */}
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#1d4ed8]" />
            </div>
          </motion.button>
        </div>
      </div>

      {/* ================================================================ */}
      {/* POPUP BINGO RÉPONSE EXPLICITE                                     */}
      {/* ================================================================ */}
      <BingoPopup
        isVisible={showPopup}
        intention={popupData?.intention || 'INCONNUE'}
        transcript={popupData?.transcript || ''}
        response={popupData?.response || ''}
        isProcessing={isProcessing}
        onClose={() => setShowPopup(false)}
      />

      {/* ================================================================ */}
      {/* MODAL DE CONFIRMATION D'ACTION SENSIBLE                          */}
      {/* ================================================================ */}
      <AnimatePresence>
        {confirmationState && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={confirmationState.onCancel}
              className="absolute inset-0 bg-[var(--color-bg)]/75 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              className="relative w-full max-w-md glass-hero rounded-3xl border-2 border-[#2563eb]/25 shadow-warm-lg z-10 text-center overflow-hidden"
            >
              <div className="h-1 bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#2563eb]" />
              <div className="p-6 sm:p-8 space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center mx-auto border border-[#2563eb]/20">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-[var(--color-text)]">Confirmation Requise</h3>
                  <p className="text-sm font-medium text-[var(--color-text-muted)]">
                    {confirmationState.message}
                  </p>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={confirmationState.onCancel}
                    className="px-6 py-3 rounded-xl glass-panel border border-[var(--color-border)] font-bold text-xs text-[var(--color-text-muted)] transition-all"
                  >
                    Annuler
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={confirmationState.onConfirm}
                    className="px-6 py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-extrabold text-xs rounded-xl shadow-warm flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>Confirmer l'action</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
