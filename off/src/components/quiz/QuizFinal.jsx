import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Award, ArrowRight, RotateCcw, X, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

import Mascot3D from '../3d/Mascot3D';
import QuizCard from './QuizCard';
import SonToggle from '../ui/SonToggle';
import soundService from '../../services/soundService';
import { useAuth } from '../../context/AuthContext';
import { completeLecon } from '../../firebase/progressionService';

export default function QuizFinal({
  isOpen = false,
  onClose,
  coursId,
  leconObj,
  onReviewLesson,
}) {
  const { currentUser } = useAuth();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const questions = leconObj?.quiz_final?.questions || [
    {
      id: 'qz-default-1',
      question: "Quel composant exécute le bytecode Java ?",
      options: ["La JVM", "Javac", "Le JDK", "Apache"],
      reponse_correcte: "La JVM",
      explication: "La JVM (Java Virtual Machine) interprète ou compile le bytecode en code machine.",
    },
  ];

  const totalQuestions = questions.length;
  const currentQ = questions[currentIndex];

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
      setSelectedOption(null);
      setIsSubmitted(false);
      setUserAnswers({});
      setQuizFinished(false);
      setFinalScore(0);
    }
  }, [isOpen]);

  if (!isOpen || !leconObj) return null;

  const handleSelectOption = (opt) => {
    if (isSubmitted) return;
    setSelectedOption(opt);
  };

  const handleValidateAnswer = () => {
    if (!selectedOption || isSubmitted) return;
    setIsSubmitted(true);

    const isCorrect = selectedOption === currentQ.reponse_correcte;
    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: selectedOption }));

    if (isCorrect) {
      soundService.playSuccess();
      confetti({ particleCount: 35, spread: 50, origin: { y: 0.7 } });
    } else {
      soundService.playError();
    }
  };

  const handleNextQuestion = () => {
    setIsSubmitted(false);
    setSelectedOption(null);

    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    let scoreCount = 0;
    questions.forEach((q) => {
      if (userAnswers[q.id] === q.reponse_correcte || selectedOption === q.reponse_correcte) {
        scoreCount++;
      }
    });

    setFinalScore(scoreCount);
    setQuizFinished(true);

    if (scoreCount === totalQuestions) {
      soundService.playConfetti();
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
    } else if (scoreCount >= 3) {
      soundService.playLevelUp();
    }

    if (currentUser && coursId && leconObj.id_lecon) {
      await completeLecon(currentUser.uid, coursId, leconObj.id_lecon, 5);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        
        {/* Backdrop sombre */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#12110c]/80 backdrop-blur-md"
        />

        {/* Modal Plein Écran Animé */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-3xl bg-gradient-to-b from-[var(--color-bg)] to-white rounded-3xl p-6 sm:p-10 border-2 border-[#2563eb] shadow-warm-lg z-10 space-y-6 max-h-[90vh] overflow-y-auto"
        >
          {/* Top Bar : Navigation & SonToggle */}
          <div className="flex items-center justify-between border-b border-[#2563eb]/20 pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase text-[#1d4ed8] tracking-wider">
                Quiz Final — {leconObj.titre}
              </span>
              {!quizFinished && (
                <h4 className="text-sm font-bold text-[var(--color-text)]">
                  Question {currentIndex + 1} sur {totalQuestions}
                </h4>
              )}
            </div>

            <div className="flex items-center gap-3">
              <SonToggle />
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-[var(--color-text)]/60 hover:bg-[#2563eb]/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Barre de progression haut (#1d4ed8) */}
          {!quizFinished && (
            <div className="w-full bg-[#2563eb]/20 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#1d4ed8] h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          )}

          {!quizFinished ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Question & Options (8 cols) */}
              <div className="lg:col-span-8 space-y-6">
                <QuizCard
                  questionObj={currentQ}
                  selectedOption={selectedOption}
                  onSelectOption={handleSelectOption}
                  isSubmitted={isSubmitted}
                  timerSeconds={30}
                  onTimerExpire={() => {
                    if (!isSubmitted) handleValidateAnswer();
                  }}
                  audioEnabled={true}
                />

                {/* Explication après réponse */}
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-4 rounded-2xl bg-white border border-[#2563eb]/40 text-xs space-y-1 shadow-sm"
                  >
                    <span className="font-extrabold text-[#1d4ed8]">Explication Pédagogique :</span>
                    <p className="text-[var(--color-text)]/90 font-medium leading-relaxed">{currentQ.explication}</p>
                  </motion.div>
                )}

                {/* Boutons d'Action */}
                <div className="flex justify-end pt-2">
                  {!isSubmitted ? (
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      disabled={!selectedOption}
                      onClick={handleValidateAnswer}
                      className="px-8 py-3.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-[var(--color-bg)] font-extrabold text-sm rounded-2xl shadow-warm disabled:opacity-50"
                    >
                      Valider ma réponse
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleNextQuestion}
                      className="px-8 py-3.5 bg-[var(--color-bg)] text-[var(--color-bg)] font-extrabold text-sm rounded-2xl shadow-warm flex items-center gap-2"
                    >
                      <span>{currentIndex < totalQuestions - 1 ? "Question Suivante" : "Voir le Résultat Final"}</span>
                      <ArrowRight className="w-4 h-4 text-[#2563eb]" />
                    </motion.button>
                  )}
                </div>
              </div>

              {/* Personnage 3D Mascotte Réactive (4 cols) */}
              <div className="lg:col-span-4 hidden lg:flex flex-col items-center justify-center">
                <Mascot3D title="Mascotte Quiz" />
                {isSubmitted && (
                  <span className={`mt-2 text-xs font-extrabold px-3 py-1 rounded-full ${
                    selectedOption === currentQ.reponse_correcte
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedOption === currentQ.reponse_correcte ? "Bravo ! 🎉" : "Presque ! 😅"}
                  </span>
                )}
              </div>

            </div>
          ) : (
            /* ÉCRAN DE RÉSULTAT FINAL */
            <div className="text-center space-y-6 py-6">
              
              <div className="w-28 h-28 rounded-full bg-[#2563eb]/20 border-4 border-[#1d4ed8] flex flex-col items-center justify-center mx-auto shadow-warm">
                <span className="text-3xl font-black text-[var(--color-text)]">
                  {finalScore}/{totalQuestions}
                </span>
                <span className="text-[10px] font-bold text-[#1d4ed8] uppercase">Score</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-3xl font-extrabold text-[var(--color-text)]">
                  {finalScore === totalQuestions
                    ? "Parfait ! Tu maîtrises cette leçon ! 🏆"
                    : finalScore >= 3
                    ? "Très bien ! Continue comme ça ! 🚀"
                    : "Continue à pratiquer, tu vas y arriver ! 💪"}
                </h3>
                <p className="text-sm text-[var(--color-text)]/70">
                  Votre score a été automatiquement sauvegardé dans votre profil de progression.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-[#2563eb] text-[var(--color-bg)] font-bold text-sm rounded-2xl shadow-warm hover:bg-[#1d4ed8]"
                >
                  Continuer la formation
                </button>

                <button
                  onClick={() => {
                    setQuizFinished(false);
                    setCurrentIndex(0);
                    setUserAnswers({});
                    setSelectedOption(null);
                    setIsSubmitted(false);
                  }}
                  className="px-6 py-3 border border-[#2563eb]/40 text-[var(--color-text)] font-bold text-sm rounded-2xl hover:bg-[#2563eb]/10 flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4 text-[#1d4ed8]" />
                  Recommencer le quiz
                </button>
              </div>

            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
