import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, CheckCircle2, Loader2, AlertTriangle, Navigation,
  BookOpen, BarChart2, Timer, Map, History, Bot, Sparkles,
  MessageSquare, Settings, User, Rocket
} from 'lucide-react';

// ── Mapping intentions → icônes & couleurs ──────────────────────────────────
const INTENT_META = {
  NAVIGUER_COURS:    { icon: BookOpen,    color: '#2563eb', label: 'Navigation' },
  AJOUTER_OBJECTIF:  { icon: Sparkles,    color: '#10b981', label: 'Objectif ajouté' },
  VOIR_PROGRESSION:  { icon: BarChart2,   color: '#2563eb', label: 'Progression' },
  LANCER_QUIZ:       { icon: Rocket,      color: '#f59e0b', label: 'Quiz' },
  VOIR_ANALYSE:      { icon: Bot,         color: '#2563eb', label: 'Analyse IA' },
  RECHERCHER_CENTRE: { icon: Map,         color: '#2563eb', label: 'Carte' },
  VOIR_HISTORIQUE:   { icon: History,     color: '#2563eb', label: 'Historique' },
  VOIR_PROFIL:       { icon: User,        color: '#2563eb', label: 'Profil' },
  VOIR_PARAMETRES:   { icon: Settings,    color: '#64748b', label: 'Paramètres' },
  VOIR_MESSAGES:     { icon: MessageSquare, color: '#2563eb', label: 'Messagerie' },
  VOIR_MINI_PROJET:  { icon: Rocket,      color: '#2563eb', label: 'Mini-Projet' },
  CHANGER_THEME:     { icon: Sparkles,    color: '#a78bfa', label: 'Thème' },
  FOCUS_TIME:        { icon: Timer,       color: '#2563eb', label: 'Focus Time' },
  POSER_QUESTION:    { icon: Bot,         color: '#2563eb', label: 'Réponse Bingo' },
  INCONNUE:          { icon: Bot,         color: '#2563eb', label: 'Bingo' },
};

/**
 * BingoPopup — Popup de réponse de Bingo après une commande vocale
 * Props :
 *   isVisible   : boolean
 *   intention   : string  (clé de INTENT_META)
 *   transcript  : string  (ce que l'utilisateur a dit)
 *   response    : string  (réponse vocale de Bingo)
 *   isProcessing: boolean
 *   onClose     : () => void
 */
export default function BingoPopup({
  isVisible = false,
  intention = 'INCONNUE',
  transcript = '',
  response = '',
  isProcessing = false,
  onClose,
}) {
  const meta = INTENT_META[intention] || INTENT_META.INCONNUE;
  const Icon = meta.icon;

  // Fermeture auto après 6 secondes si pas en traitement
  useEffect(() => {
    if (isVisible && !isProcessing) {
      const t = setTimeout(() => onClose?.(), 6000);
      return () => clearTimeout(t);
    }
  }, [isVisible, isProcessing, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed bottom-32 right-6 z-50 w-[340px] max-w-[calc(100vw-3rem)]"
        >
          {/* Carte glassmorphisme */}
          <div className="glass-hero rounded-3xl border border-[#2563eb]/25 shadow-warm-lg overflow-hidden">
            {/* Bande supérieure animée */}
            <div
              className="h-1"
              style={{
                background: `linear-gradient(90deg, ${meta.color}, #60a5fa, ${meta.color})`,
                backgroundSize: '200% 100%',
                animation: 'shimmerBar 2s linear infinite',
              }}
            />

            <div className="p-5 space-y-4">
              {/* En-tête */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Icône intention */}
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-warm"
                    style={{ background: `${meta.color}18`, border: `1px solid ${meta.color}30` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: meta.color }} />
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-widest" style={{ color: meta.color }}>
                      Bingo IA · {meta.label}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="relative flex h-2 w-2">
                        <span
                          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                          style={{ background: meta.color }}
                        />
                        <span
                          className="relative inline-flex rounded-full h-2 w-2"
                          style={{ background: meta.color }}
                        />
                      </span>
                      <span className="text-[10px] text-[var(--color-text-muted)] font-medium">
                        {isProcessing ? 'En traitement…' : 'Action exécutée'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-xl hover:bg-[#2563eb]/10 text-[var(--color-text-muted)] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Ce que l'utilisateur a dit */}
              {transcript && (
                <div className="glass-panel rounded-2xl p-3 border border-[var(--color-border)] text-xs text-[var(--color-text-muted)] italic">
                  <span className="font-semibold text-[var(--color-text)] not-italic">Vous : </span>
                  "{transcript}"
                </div>
              )}

              {/* Réponse de Bingo */}
              <div className="space-y-2">
                {isProcessing ? (
                  <div className="flex items-center gap-3 text-sm text-[var(--color-text-muted)]">
                    <Loader2 className="w-4 h-4 animate-spin text-[#2563eb]" />
                    <span>Bingo traite votre demande…</span>
                  </div>
                ) : (
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] flex items-center justify-center shrink-0 mt-0.5 shadow-warm">
                      <Bot className="w-3.5 h-3.5 text-white" />
                    </div>
                    <p className="text-sm text-[var(--color-text)] font-medium leading-relaxed">
                      {response || 'Commande exécutée avec succès !'}
                    </p>
                  </div>
                )}
              </div>

              {/* Indicateur de statut */}
              {!isProcessing && (
                <div className="flex items-center gap-2 pt-1 border-t border-[var(--color-border)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-[10px] text-[var(--color-text-muted)] font-semibold">
                    Se ferme automatiquement dans quelques secondes
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Animation CSS */}
          <style>{`
            @keyframes shimmerBar {
              0%   { background-position: -200% 0; }
              100% { background-position: 200% 0; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
