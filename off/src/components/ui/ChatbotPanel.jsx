import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Send, Mic, Trash2, X, Sparkles, Loader2, Volume2, ArrowRight, Bot, Key, Check } from 'lucide-react';
import { useAgent } from '../../context/AgentContext';
import soundService from '../../services/soundService';
import { getGeminiApiKey, setGeminiApiKey } from '../../services/geminiService';
import toast from 'react-hot-toast';

const QUICK_SUGGESTIONS = [
  { label: '📊 Analyse mes compétences', command: 'Afficher mon analyse de compétences' },
  { label: '⏱️ Lance un Focus Time', command: 'Lancer un focus time' },
  { label: '📚 Montre le catalogue', command: 'Catalogue des cours' },
  { label: '📍 Centres de formation', command: 'Rechercher des centres de formation' },
  { label: '💡 Explique-moi Docker', command: 'Explique moi le principe de Docker et des conteneurs' },
];

export default function ChatbotPanel() {
  const navigate = useNavigate();
  const {
    history,
    isChatOpen,
    isListening,
    isSpeaking,
    isProcessing,
    toggleChat,
    sendTextCommand,
    startListening,
    stopListening,
    clearHistory,
  } = useAgent();

  const [inputVal, setInputVal] = useState('');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isProcessing]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    soundService.playClick();
    sendTextCommand(inputVal.trim());
    setInputVal('');
  };

  const handleSuggestionClick = (cmd) => {
    soundService.playClick();
    sendTextCommand(cmd);
  };

  const handleSaveKey = () => {
    if (apiKeyInput.trim()) {
      setGeminiApiKey(apiKeyInput.trim());
      soundService.playSuccess();
      toast.success("Clé API Gemini mise à jour avec succès !");
      setShowKeyModal(false);
    }
  };

  const openKeyModal = () => {
    setApiKeyInput(getGeminiApiKey() || '');
    setShowKeyModal(true);
  };

  if (!isChatOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        
        {/* Backdrop Flouté */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleChat}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        {/* Panel coulissant Glassmorphism à droite */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 260, damping: 25 }}
          className="absolute top-0 right-0 h-full w-full max-w-md glass-hero border-l border-[#2563eb]/25 shadow-warm-lg flex flex-col justify-between"
        >
          {/* Header du Chatbot Bingo */}
          <div className="p-4 border-b border-[var(--color-border)] flex items-center justify-between glass-panel">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] flex items-center justify-center text-white font-bold shadow-warm shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[var(--color-text)]">Bingo — Assistant IA</h3>
                <span className="text-[10px] font-semibold text-[#2563eb]">Toujours prêt à vous guider</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={openKeyModal}
                title="Configuration Clé API Gemini"
                className="p-2 rounded-xl text-[var(--color-text-muted)] hover:bg-[#2563eb]/10 hover:text-[#2563eb] transition-colors"
              >
                <Key className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  soundService.playClick();
                  clearHistory();
                }}
                title="Effacer la conversation"
                className="p-2 rounded-xl text-[var(--color-text-muted)] hover:bg-[#2563eb]/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  soundService.playClick();
                  toggleChat();
                }}
                className="p-2 rounded-xl text-[var(--color-text-muted)] hover:bg-[#2563eb]/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Zone des Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {history.map((msg, idx) => {
              const isUser = msg.sender === 'user';

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs font-semibold leading-relaxed shadow-sm ${
                      isUser
                        ? 'bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-br-none'
                        : 'glass-card text-[var(--color-text)] rounded-bl-none border border-[var(--color-border)]'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Bouton d'action si Bingo suggère une navigation */}
                    {msg.action && msg.action !== 'INCONNUE' && (
                      <button
                        onClick={() => {
                          toggleChat();
                          if (msg.action.includes('COURS')) navigate('/cours');
                          if (msg.action.includes('ANALYSE')) navigate('/analyse');
                          if (msg.action.includes('HISTORIQUE')) navigate('/historique');
                          if (msg.action.includes('PROGRESSION')) navigate('/dashboard');
                          if (msg.action.includes('CENTRE')) navigate('/carte');
                        }}
                        className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-[11px] transition-all"
                      >
                        <span>Exécuter l'action</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {isProcessing && (
              <div className="flex items-center gap-2 text-xs font-bold text-[#2563eb] p-3 glass-panel rounded-2xl max-w-xs border border-[#2563eb]/20">
                <Loader2 className="w-4 h-4 animate-spin text-[#2563eb]" />
                <span>Bingo traite votre demande...</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick Suggestions Chips */}
          <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar border-t border-[var(--color-border)] glass-panel">
            {QUICK_SUGGESTIONS.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSuggestionClick(sug.command)}
                className="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-[#2563eb]/10 text-[#2563eb] hover:bg-[#2563eb] hover:text-white border border-[#2563eb]/20 whitespace-nowrap transition-all"
              >
                {sug.label}
              </button>
            ))}
          </div>

          {/* Saisie de message textuel / vocal */}
          <form onSubmit={handleSend} className="p-4 border-t border-[var(--color-border)] glass-panel flex items-center gap-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Posez une question ou demandez une action à Bingo..."
              className="flex-1 px-4 py-3 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl focus:outline-none focus:border-[#2563eb] text-xs font-semibold text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
            />
            <button
              type="button"
              onClick={() => {
                if (isListening) {
                  soundService.playMicStop();
                  stopListening();
                } else {
                  soundService.playMicStart();
                  startListening();
                }
              }}
              className={`p-3 rounded-2xl border transition-all ${
                isListening
                  ? 'bg-[#2563eb] text-white border-white animate-pulse shadow-[0_0_15px_rgba(37,99,235,0.6)]'
                  : 'glass-card border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[#2563eb]'
              }`}
              title={isListening ? "Bingo écoute..." : "Parler à Bingo"}
            >
              <Mic className="w-4 h-4" />
            </button>
            <button
              type="submit"
              className="p-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-2xl shadow-warm hover:opacity-95 transition-opacity shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </motion.div>
      </div>

      {/* MODAL CONFIGURATION CLÉ GEMINI API */}
      <AnimatePresence>
        {showKeyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowKeyModal(false)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 20 }}
              className="relative w-full max-w-md glass-hero rounded-3xl p-6 border-2 border-[#2563eb]/30 shadow-warm-lg z-10 space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center border border-[#2563eb]/20">
                  <Key className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[var(--color-text)]">Configuration API Gemini</h3>
                  <p className="text-xs text-[var(--color-text-muted)]">Clé Google AI Studio</p>
                </div>
              </div>

              <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                Entrez votre clé API <strong>Gemini 2.0 / 1.5</strong>. Vous pouvez obtenir une clé gratuite sur{' '}
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2563eb] font-bold underline"
                >
                  aistudio.google.com
                </a>.
              </p>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[var(--color-text)]">Clé API (ex: AQ.Ab8RN...)</label>
                <input
                  type="text"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="AIzaSy... ou AQ.Ab8RN..."
                  className="w-full px-4 py-3 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl text-xs font-mono focus:outline-none focus:border-[#2563eb] text-[var(--color-text)]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setShowKeyModal(false)}
                  className="px-5 py-2.5 rounded-xl glass-panel border border-[var(--color-border)] font-bold text-xs text-[var(--color-text-muted)]"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSaveKey}
                  className="px-5 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-extrabold text-xs rounded-xl shadow-warm flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  Enregistrer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  );
}
