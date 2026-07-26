import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, RotateCcw, Award } from 'lucide-react';
import ExerciceCard from './ExerciceCard';
import soundService from '../../services/soundService';

export default function ExercicesList({ exercices = [] }) {
  const [completedMap, setCompletedMap] = useState({});

  if (!exercices || exercices.length === 0) return null;

  const completedCount = Object.values(completedMap).filter(Boolean).length;
  const totalCount = exercices.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  const handleExerciceComplete = (idx, isCorrect) => {
    setCompletedMap((prev) => ({ ...prev, [idx]: isCorrect }));
  };

  const handleResetAll = () => {
    setCompletedMap({});
    soundService.playClick();
  };

  return (
    <section className="space-y-6">
      {/* Header avec score de progression */}
      <div className="glass-card rounded-3xl p-6 border border-[#2563eb]/30 shadow-warm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563eb] to-[#1d4ed8] flex items-center justify-center text-[var(--color-bg)] font-bold shadow-warm">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-[var(--color-text)]">Exercices Pratiques 💪</h3>
            <p className="text-xs text-[var(--color-text)]/70">
              {completedCount} sur {totalCount} exercices réussis ({percent}%)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-32 bg-[#2563eb]/20 h-2.5 rounded-full overflow-hidden shrink-0">
            <div
              className="bg-[#1d4ed8] h-full rounded-full transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>

          <button
            onClick={handleResetAll}
            className="p-2 rounded-xl text-[#1d4ed8] hover:bg-[#2563eb]/20 transition-colors"
            title="Tout réinitialiser"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Liste des ExerciceCards */}
      <div className="space-y-6">
        {exercices.map((ex, idx) => (
          <ExerciceCard
            key={ex.id_exercice || idx}
            exerciceObj={ex}
            exerciceIndex={idx}
            onComplete={(isCorrect) => handleExerciceComplete(idx, isCorrect)}
          />
        ))}
      </div>
    </section>
  );
}
