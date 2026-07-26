import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, HelpCircle, Check, X } from 'lucide-react';
import QuizAudio from './QuizAudio';
import soundService from '../../services/soundService';

export default function QuizCard({
  questionObj,
  onSelectOption,
  selectedOption,
  isSubmitted,
  timerSeconds = 30,
  onTimerExpire,
  audioEnabled = true,
}) {
  const [timeLeft, setTimeLeft] = useState(timerSeconds);

  // Décompte du chrono par question
  useEffect(() => {
    if (isSubmitted || !timerSeconds) return;

    setTimeLeft(timerSeconds);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          soundService.playTimerEnd();
          if (onTimerExpire) onTimerExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [questionObj, isSubmitted, timerSeconds]);

  const timerPercent = (timeLeft / timerSeconds) * 100;

  return (
    <motion.div
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -50, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className="space-y-6"
    >
      {/* Barre de chrono 30s si actif */}
      {timerSeconds > 0 && !isSubmitted && (
        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs font-extrabold text-[#1d4ed8]">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#2563eb] animate-spin-slow" />
              Temps restant
            </span>
            <span>{timeLeft}s</span>
          </div>
          <div className="w-full bg-red-100 h-2 rounded-full overflow-hidden border border-red-200">
            <motion.div
              animate={{ width: `${timerPercent}%` }}
              transition={{ ease: 'linear', duration: 1 }}
              className={`h-full rounded-full ${
                timeLeft < 8 ? 'bg-red-600 animate-pulse' : 'bg-[#2563eb]'
              }`}
            />
          </div>
        </div>
      )}

      {/* Intitulé de la Question + Audio */}
      <div className="space-y-3">
        <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] text-center leading-snug">
          {questionObj.question}
        </h3>

        {audioEnabled && (
          <div className="flex justify-center">
            <QuizAudio textToSpeak={questionObj.question} />
          </div>
        )}
      </div>

      {/* Options en 4 cartes cliquables */}
      <div className="grid grid-cols-1 gap-3 pt-2">
        {questionObj.options?.map((opt, idx) => {
          const isSelected = selectedOption === opt;
          const isCorrect = opt === questionObj.reponse_correcte;

          return (
            <motion.button
              key={idx}
              whileHover={!isSubmitted ? { scale: 1.01, y: -2 } : {}}
              whileTap={!isSubmitted ? { scale: 0.98 } : {}}
              disabled={isSubmitted}
              onClick={() => {
                soundService.playClick();
                onSelectOption(opt);
              }}
              className={`p-4 rounded-2xl text-sm font-semibold transition-all flex items-center justify-between border ${
                isSubmitted
                  ? isCorrect
                    ? 'bg-green-600 text-white border-green-600 font-bold shadow-md'
                    : isSelected
                    ? 'bg-red-500 text-white border-red-500'
                    : 'bg-white/60 text-gray-400 border-gray-200'
                  : isSelected
                  ? 'bg-[#2563eb] text-[var(--color-bg)] border-[#2563eb] shadow-warm font-bold'
                  : 'bg-white/80 text-[var(--color-text)] border-[#2563eb]/30 hover:border-[#2563eb]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-black/10 flex items-center justify-center text-xs font-extrabold shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </div>

              {isSubmitted && isCorrect && <Check className="w-5 h-5 shrink-0" />}
              {isSubmitted && isSelected && !isCorrect && <X className="w-5 h-5 shrink-0" />}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
