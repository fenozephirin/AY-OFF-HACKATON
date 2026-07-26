import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Clock, X } from 'lucide-react';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function FocusTimer({ defaultMinutes = 25 }) {
  const { currentUser } = useAuth();
  const [secondsLeft, setSecondsLeft] = useState(defaultMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [totalSecondsFocused, setTotalSecondsFocused] = useState(0);

  const totalSeconds = defaultMinutes * 60;
  const progressPercent = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  useEffect(() => {
    let timer = null;
    if (isActive && secondsLeft > 0) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
        setTotalSecondsFocused((prev) => prev + 1);
      }, 1000);
    } else if (secondsLeft === 0 && isActive) {
      setIsActive(false);
      playSoftChime();
      toast.success('Session Focus terminée ! Prenez une pause.', {
        style: { background: 'var(--color-card)', color: 'var(--color-text)', border: '1px solid rgba(37,99,235,0.3)', fontWeight: 'bold' }
      });
      saveFocusSession(totalSeconds);
    }
    return () => clearInterval(timer);
  }, [isActive, secondsLeft]);

  const playSoftChime = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(659.25, audioCtx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.8);
    } catch (e) {
      console.warn('Audio non supporté :', e);
    }
  };

  const saveFocusSession = async (durationSec) => {
    if (!currentUser) return;
    try {
      const docId = `${currentUser.uid}_${Date.now()}`;
      await setDoc(doc(db, 'SESSION_FOCUS', docId), {
        id_utilisateur: currentUser.uid,
        duree_secondes: durationSec,
        date_session: serverTimestamp(),
      });
    } catch (error) {
      console.error('Erreur sauvegarde session focus :', error);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => { setIsActive(false); setSecondsLeft(defaultMinutes * 60); };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence mode="wait">
        {isMinimized ? (
          <motion.button
            key="minimized"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMinimized(false)}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#2563eb] to-[#1d4ed8] border border-white/20 shadow-warm-lg flex items-center justify-center text-white relative"
          >
            <Clock className="w-6 h-6 animate-pulse" />
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#60a5fa] text-white text-[10px] font-bold flex items-center justify-center shadow-sm border border-white/20">
              {Math.ceil(secondsLeft / 60)}m
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 20 }}
            className="glass-card rounded-3xl p-5 border border-[#2563eb]/25 shadow-warm-lg w-64 text-center relative"
          >
            {/* Bande top */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#2563eb] rounded-t-3xl" />

            {/* Header */}
            <div className="flex items-center justify-between mb-4 pt-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#2563eb] uppercase tracking-wider">
                <Clock className="w-4 h-4" />
                <span>Focus Time</span>
              </div>
              <button
                onClick={() => setIsMinimized(true)}
                className="p-1 rounded-lg text-[var(--color-text-muted)] hover:bg-[#2563eb]/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Timer circulaire SVG */}
            <div className="relative w-32 h-32 mx-auto my-2 flex items-center justify-center">
              {/* Halo de lueur quand actif */}
              {isActive && (
                <div className="absolute inset-0 rounded-full bg-[#2563eb]/10 blur-md" />
              )}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Piste de fond */}
                <circle
                  cx="50" cy="50" r="42"
                  stroke="rgba(37,99,235,0.1)"
                  strokeWidth="8"
                  fill="transparent"
                />
                {/* Arc de progression */}
                <motion.circle
                  cx="50" cy="50" r="42"
                  stroke="url(#focusGrad)"
                  strokeWidth="8"
                  strokeDasharray="263.89"
                  strokeDashoffset={263.89 - (263.89 * progressPercent) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  transition={{ ease: 'linear' }}
                />
                <defs>
                  <linearGradient id="focusGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#60a5fa" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-[var(--color-text)] tracking-tight">
                  {formatTime(secondsLeft)}
                </span>
                <span className="text-[10px] font-semibold text-[#2563eb]">
                  {isActive ? 'Concentration…' : 'En pause'}
                </span>
              </div>
            </div>

            {/* Contrôles */}
            <div className="flex items-center justify-center gap-3 mt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTimer}
                className="w-11 h-11 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white flex items-center justify-center shadow-warm hover:shadow-[0_0_16px_rgba(37,99,235,0.4)] transition-all"
              >
                {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={resetTimer}
                className="w-11 h-11 rounded-xl glass-panel border border-[#2563eb]/20 text-[var(--color-text)] flex items-center justify-center hover:border-[#2563eb]/40 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
