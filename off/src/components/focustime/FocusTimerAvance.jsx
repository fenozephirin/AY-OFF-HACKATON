import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import {
  Play, Pause, Square, Plus, Volume2, VolumeX, Timer, Coffee,
  TreePine, CloudRain, Zap, X, Sparkles, Award, Clock, Target
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useFocusTimer } from '../../hooks/useFocusTimer';
import ambientSoundService from '../../services/ambientSoundService';
import soundService from '../../services/soundService';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useAuth } from '../../context/AuthContext';

const AMBIENT_OPTIONS = [
  { id: 'silence', label: 'Silence', icon: VolumeX },
  { id: 'blanc', label: 'Bruit blanc', icon: Volume2 },
  { id: 'pluie', label: 'Pluie', icon: CloudRain },
  { id: 'foret', label: 'Forêt', icon: TreePine },
  { id: 'cafe', label: 'Café', icon: Coffee },
];

const MODE_OPTIONS = [
  { id: 'pomodoro', label: 'Pomodoro', desc: '25 min focus · 5 min pause', icon: Timer, duree: 25 },
  { id: 'libre', label: 'Libre', desc: 'Durée personnalisée', icon: Clock, duree: null },
  { id: 'ultra-focus', label: 'Ultra-Focus', desc: '90 min sans interruption', icon: Zap, duree: 90 },
];

export default function FocusTimerAvance() {
  const { currentUser } = useAuth();
  const timer = useFocusTimer();

  const [isOpen, setIsOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState('pomodoro');
  const [customDuree, setCustomDuree] = useState(25);
  const [objectifInput, setObjectifInput] = useState('');
  const [ambientType, setAmbientType] = useState('silence');
  const [ambientVolume, setAmbientVolume] = useState(0.3);
  const [showEndScreen, setShowEndScreen] = useState(false);
  const [sessionResult, setSessionResult] = useState(null);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    const mode = MODE_OPTIONS.find((m) => m.id === selectedMode);
    const duree = mode.duree || customDuree;
    timer.start(duree, objectifInput, selectedMode);
    soundService.playMicStart();
    if (ambientType !== 'silence') {
      ambientSoundService.play(ambientType);
      ambientSoundService.setVolume(ambientVolume);
    }
  };

  const handleStop = async () => {
    const result = timer.stop();
    ambientSoundService.stopAll();
    soundService.playTimerEnd();

    if (result.dureeSecondes > 60) {
      setSessionResult(result);
      setShowEndScreen(true);
      confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });

      if (currentUser) {
        try {
          await addDoc(collection(db, 'sessions_focus'), {
            userId: currentUser.uid,
            dureeSecondes: result.dureeSecondes,
            objectif: result.objectif,
            pomodoroCount: result.pomodoroCount,
            mode: result.mode,
            date: serverTimestamp(),
          });
        } catch (e) {
          console.warn('Erreur sauvegarde session focus :', e);
        }
      }
    }
  };

  const handleAmbientChange = (type) => {
    setAmbientType(type);
    ambientSoundService.play(type);
    ambientSoundService.setVolume(ambientVolume);
  };

  const handleVolumeChange = (vol) => {
    setAmbientVolume(vol);
    ambientSoundService.setVolume(vol);
  };

  const closeEndScreen = () => {
    setShowEndScreen(false);
    setSessionResult(null);
  };

  return (
    <>
      {/* ── Bouton Focus Time flottant côte à côte avec Bingo (bottom-6 right-[88px]) ── */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-[88px] z-50 w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#2563eb] to-[#1d4ed8] shadow-warm-lg flex items-center justify-center text-white border border-white/20 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all relative"
          title={timer.isRunning ? 'Focus Timer en cours (cliquez pour ouvrir)' : 'Lancer un Focus Time'}
          id="focus-timer-btn"
        >
          {timer.isRunning ? (
            <>
              <span className="font-extrabold text-xs tracking-tighter">
                {formatTime(timer.timeLeft).split(':')[0]}m
              </span>
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#1d4ed8] animate-pulse" />
            </>
          ) : (
            <Timer className="w-6 h-6" />
          )}
        </motion.button>
      )}

      {/* ── MODAL FOCUS TIMER ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 bg-[#0a0f1e]/95 backdrop-blur-xl"
          >
            {/* Halos de fond */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#2563eb]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-[#60a5fa]/6 rounded-full blur-2xl pointer-events-none" />

            {/* Bouton Fermer */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-2xl glass-panel border border-white/10 hover:border-white/25 text-white/70 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* ── Timer en cours ── */}
            {timer.isRunning ? (
              <div className="flex flex-col items-center gap-8 max-w-md w-full z-10">
                {/* Mode badge */}
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider border ${
                    timer.currentMode === 'focus'
                      ? 'bg-[#2563eb]/20 text-[#60a5fa] border-[#2563eb]/40'
                      : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  }`}>
                    {timer.currentMode === 'focus' ? '🔥 Focus' : timer.currentMode === 'pause' ? '☕ Pause' : '🌿 Grande Pause'}
                  </span>
                  {timer.timerMode === 'pomodoro' && (
                    <span className="text-xs text-white/50 glass-panel px-3 py-1 rounded-full border border-white/10">
                      🍅 {timer.pomodoroCount} pomodoro{timer.pomodoroCount > 1 ? 's' : ''}
                    </span>
                  )}
                </div>

                {/* Cercle de progression */}
                <div className="w-64 h-64 relative">
                  {/* Halo de lueur */}
                  <div className={`absolute inset-0 rounded-full blur-2xl opacity-20 ${
                    timer.currentMode === 'focus' ? 'bg-[#2563eb]' : 'bg-emerald-500'
                  }`} />
                  <CircularProgressbar
                    value={timer.progress}
                    text={formatTime(timer.timeLeft)}
                    styles={buildStyles({
                      pathColor: timer.currentMode === 'focus' ? '#3b82f6' : '#22c55e',
                      trailColor: 'rgba(255,255,255,0.06)',
                      textColor: '#ffffff',
                      textSize: '18px',
                      pathTransitionDuration: 0.5,
                    })}
                  />
                </div>

                {/* Objectif */}
                {timer.objectif && (
                  <div className="glass-panel rounded-2xl px-5 py-3 border border-white/10 text-sm text-white/70 text-center max-w-xs">
                    <Target className="w-4 h-4 inline mr-2 text-[#60a5fa]" />
                    {timer.objectif}
                  </div>
                )}

                {/* Contrôles */}
                <div className="flex items-center gap-5">
                  {timer.isPaused ? (
                    <motion.button
                      whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
                      onClick={timer.resume}
                      className="p-5 rounded-full bg-gradient-to-tr from-[#2563eb] to-[#3b82f6] text-white shadow-warm-lg hover:shadow-[0_0_24px_rgba(37,99,235,0.5)] transition-all"
                    >
                      <Play className="w-8 h-8" />
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
                      onClick={timer.pause}
                      className="p-5 rounded-full glass-panel border border-white/15 text-white hover:border-white/30 transition-all"
                    >
                      <Pause className="w-8 h-8" />
                    </motion.button>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={handleStop}
                    className="p-4 rounded-full bg-red-500/15 border border-red-500/25 text-red-400 hover:bg-red-500/25 transition-all"
                    title="Terminer la session"
                  >
                    <Square className="w-6 h-6" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => timer.addTime(5)}
                    className="p-4 rounded-full glass-panel border border-white/10 text-white/60 hover:text-white hover:border-white/25 transition-all"
                    title="+5 minutes"
                  >
                    <Plus className="w-6 h-6" />
                  </motion.button>
                </div>

                {/* Ambiant pendant session */}
                <div className="flex items-center gap-2 glass-panel p-3 rounded-2xl border border-white/10">
                  {AMBIENT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleAmbientChange(opt.id)}
                      className={`p-2.5 rounded-xl text-xs transition-all ${
                        ambientType === opt.id
                          ? 'bg-[#2563eb] text-white shadow-warm'
                          : 'text-white/40 hover:text-white hover:bg-white/8'
                      }`}
                      title={opt.label}
                    >
                      <opt.icon className="w-4 h-4" />
                    </button>
                  ))}
                  {ambientType !== 'silence' && (
                    <input
                      type="range"
                      min="0" max="1" step="0.05"
                      value={ambientVolume}
                      onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                      className="w-20 accent-[#3b82f6]"
                    />
                  )}
                </div>
              </div>
            ) : (
              /* ── Écran de configuration ── */
              <div className="flex flex-col items-center gap-7 max-w-lg w-full z-10">

                {/* Titre */}
                <div className="text-center space-y-1">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-[#2563eb]/30 mb-2">
                    <Timer className="w-4 h-4 text-[#60a5fa]" />
                    <span className="text-xs font-bold text-[#60a5fa] uppercase tracking-wider">Focus Time</span>
                  </div>
                  <h2 className="text-3xl font-extrabold text-white">Concentration Maximale</h2>
                  <p className="text-sm text-white/40">Choisissez votre mode de session</p>
                </div>

                {/* Sélection du mode */}
                <div className="grid grid-cols-3 gap-3 w-full">
                  {MODE_OPTIONS.map((mode) => (
                    <motion.button
                      key={mode.id}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedMode(mode.id)}
                      className={`p-4 rounded-2xl border text-center transition-all ${
                        selectedMode === mode.id
                          ? 'bg-[#2563eb]/20 border-[#2563eb]/60 text-white shadow-warm'
                          : 'glass-panel border-white/10 text-white/50 hover:border-white/20 hover:text-white/70'
                      }`}
                    >
                      <mode.icon className={`w-6 h-6 mx-auto mb-2 ${selectedMode === mode.id ? 'text-[#60a5fa]' : ''}`} />
                      <p className="text-xs font-bold">{mode.label}</p>
                      <p className="text-[10px] text-white/30 mt-0.5">{mode.desc}</p>
                    </motion.button>
                  ))}
                </div>

                {/* Slider durée libre */}
                {selectedMode === 'libre' && (
                  <div className="w-full glass-panel p-4 rounded-2xl border border-white/10">
                    <label className="text-xs text-white/50 font-semibold">
                      Durée : <span className="text-[#60a5fa] font-bold">{customDuree} minutes</span>
                    </label>
                    <input
                      type="range"
                      min="5" max="120" step="5"
                      value={customDuree}
                      onChange={(e) => setCustomDuree(Number(e.target.value))}
                      className="w-full mt-2 accent-[#3b82f6]"
                    />
                  </div>
                )}

                {/* Objectif */}
                <input
                  type="text"
                  placeholder="Objectif de la session (ex: Terminer la leçon Java 3)…"
                  value={objectifInput}
                  onChange={(e) => setObjectifInput(e.target.value)}
                  className="w-full px-4 py-3 glass-panel rounded-2xl border border-white/10 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#2563eb]/60 transition-all"
                />

                {/* Son ambiant */}
                <div className="w-full space-y-2">
                  <p className="text-xs text-white/40 font-semibold">Son d'ambiance :</p>
                  <div className="flex items-center gap-2">
                    {AMBIENT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setAmbientType(opt.id)}
                        className={`flex-1 p-2.5 rounded-xl text-xs font-semibold text-center transition-all ${
                          ambientType === opt.id
                            ? 'bg-[#2563eb] text-white shadow-warm'
                            : 'glass-panel text-white/40 hover:text-white/70 border border-white/8'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Démarrer */}
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 0 28px rgba(37,99,235,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleStart}
                  className="w-full py-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-extrabold text-base rounded-2xl shadow-warm flex items-center justify-center gap-2 border border-white/10"
                >
                  <Play className="w-5 h-5" />
                  Démarrer la session
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Écran de fin de session ── */}
      <AnimatePresence>
        {showEndScreen && sessionResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0a0f1e]/95 backdrop-blur-xl flex flex-col items-center justify-center p-6"
          >
            {/* Halos */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="text-center space-y-7 max-w-md z-10"
            >
              {/* Icône succès */}
              <div className="w-24 h-24 rounded-full mx-auto relative">
                <div className="absolute inset-0 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center">
                  <Award className="w-12 h-12 text-emerald-400" />
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-emerald-400/40"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl font-extrabold text-white">Session terminée ! 🎉</h2>
                <p className="text-sm text-white/60">
                  Concentration active :{' '}
                  <span className="text-[#60a5fa] font-bold">
                    {Math.round(sessionResult.dureeSecondes / 60)} minutes
                  </span>
                  {sessionResult.objectif ? ` sur "${sessionResult.objectif}"` : ''}
                </p>
              </div>

              {sessionResult.pomodoroCount > 0 && (
                <div className="glass-panel rounded-2xl px-5 py-3 border border-white/10 text-xs text-white/50 inline-block">
                  🍅 {sessionResult.pomodoroCount} pomodoro{sessionResult.pomodoroCount > 1 ? 's' : ''} complété{sessionResult.pomodoroCount > 1 ? 's' : ''}
                </div>
              )}

              {sessionResult.dureeSecondes > 25 * 60 && (
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2563eb]/15 border border-[#2563eb]/30 text-[#60a5fa] rounded-full text-xs font-bold">
                  <Sparkles className="w-4 h-4" />
                  Badge Focus Expert obtenu !
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={closeEndScreen}
                className="w-full py-3.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e3a8a] text-white font-extrabold text-sm rounded-2xl shadow-warm transition-all"
              >
                Continuer l'apprentissage
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
