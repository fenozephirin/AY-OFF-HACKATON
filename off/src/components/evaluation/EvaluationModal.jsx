import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Award,
  Clock,
  CheckCircle2,
  AlertCircle,
  X,
  Mic,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Play,
  Check
} from 'lucide-react';
import toast from 'react-hot-toast';

import CodeEditor from './CodeEditor';
import SonToggle from '../ui/SonToggle';
import Mascot3D from '../3d/Mascot3D';
import soundService from '../../services/soundService';
import { evaluerReponseLibre } from '../../services/chatbotService';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { saveResultatEval, completeLecon } from '../../firebase/progressionService';
import { useAuth } from '../../context/AuthContext';

export default function EvaluationModal({
  isOpen = false,
  onClose,
  coursId,
  leconObj,
  onPassed,
}) {
  const { currentUser } = useAuth();
  const { speak } = useSpeechSynthesis();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [textAnswers, setTextAnswers] = useState({});
  const [codeAnswers, setCodeAnswers] = useState({});

  const [isAiEvaluating, setIsAiEvaluating] = useState(false);
  const [aiFeedbacks, setAiFeedbacks] = useState({});

  const [evalFinished, setEvalFinished] = useState(false);
  const [evalScorePct, setEvalScorePct] = useState(0);
  const [evalPassed, setEvalPassed] = useState(false);

  // Timer global 15 minutes (900 secondes)
  const [globalTimeLeft, setGlobalTimeLeft] = useState(900);

  const questions = leconObj?.evaluation?.questions || [
    {
      id: 'q-def-1',
      question: "Quelle méthode permet de démarrer une application Spring Boot ?",
      options: ["SpringApplication.run()", "System.start()", "BootApplication.main()", "App.launch()"],
      reponse_correcte: "SpringApplication.run()",
      explication: "SpringApplication.run() est l'appel statique classique lançant le contexte IoC.",
      type: 'qcm',
    },
  ];

  const totalQuestions = questions.length;
  const currentQ = questions[currentIndex];
  const passingScore = leconObj?.evaluation?.note_de_passage || 70;

  // Reconnaissance vocale pour réponse texte libre
  const { isListening, transcript, startListening, stopListening } = useSpeechRecognition({
    lang: 'fr-FR',
    onResult: (spokenText) => {
      setTextAnswers((prev) => ({ ...prev, [currentQ.id]: spokenText }));
    },
  });

  // Gestion du chrono global 15min
  useEffect(() => {
    if (!isOpen || evalFinished) return;

    setGlobalTimeLeft(900);
    const interval = setInterval(() => {
      setGlobalTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          finishEvaluation();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, evalFinished]);

  if (!isOpen || !leconObj) return null;

  const handleNextQuestion = async () => {
    // Si c'est une question texte libre ou code, évaluer avec Gemini avant de passer
    if (currentQ.type === 'libre' || currentQ.type === 'code') {
      const studentInput = currentQ.type === 'libre' ? textAnswers[currentQ.id] : codeAnswers[currentQ.id];
      if (studentInput) {
        setIsAiEvaluating(true);
        const evalRes = await evaluerReponseLibre(
          currentQ.question,
          studentInput,
          currentQ.reponse_correcte || "Bonne implémentation conforme aux normes"
        );
        setIsAiEvaluating(false);
        setAiFeedbacks((prev) => ({ ...prev, [currentQ.id]: evalRes }));
        if (evalRes.score >= 60) {
          setAnswers((prev) => ({ ...prev, [currentQ.id]: currentQ.reponse_correcte || studentInput }));
        }
      }
    }

    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishEvaluation();
    }
  };

  const finishEvaluation = async () => {
    let scoreCount = 0;

    questions.forEach((q) => {
      if (answers[q.id] === q.reponse_correcte) {
        scoreCount++;
      } else if (aiFeedbacks[q.id]?.score >= 60) {
        scoreCount++;
      }
    });

    const scorePct = Math.round((scoreCount / totalQuestions) * 100);
    const passed = scorePct >= passingScore;

    setEvalScorePct(scorePct);
    setEvalPassed(passed);
    setEvalFinished(true);

    if (currentUser) {
      saveResultatEval(currentUser.uid, leconObj.evaluation?.id_evaluation || 'eval_1', scorePct, answers);
    }

    if (passed) {
      soundService.playConfetti();
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
      if (currentUser && coursId && leconObj.id_lecon) {
        await completeLecon(currentUser.uid, coursId, leconObj.id_lecon, 5);
      }
      if (onPassed) onPassed();
    } else {
      soundService.playError();
    }
  };

  const minutesGlobal = Math.floor(globalTimeLeft / 60);
  const secondsGlobal = globalTimeLeft % 60;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#12110c]/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-3xl bg-[var(--color-bg)] rounded-3xl p-6 sm:p-10 border-2 border-[#2563eb] shadow-warm-lg z-10 space-y-6 max-h-[90vh] overflow-y-auto"
        >
          {/* Header Évaluation */}
          <div className="flex items-center justify-between border-b border-[#2563eb]/20 pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase text-[#1d4ed8]">Évaluation Certifiante Officielle</span>
              <h3 className="text-xl font-extrabold text-[var(--color-text)]">
                {leconObj.titre}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <SonToggle />
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 border border-red-300 text-red-800 text-xs font-extrabold">
                <Clock className="w-3.5 h-3.5" />
                <span>{minutesGlobal}:{secondsGlobal < 10 ? `0${secondsGlobal}` : secondsGlobal}</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-[var(--color-text)]/60 hover:bg-[#2563eb]/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {!evalFinished ? (
            <div className="space-y-6">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-[#1d4ed8]">Question {currentIndex + 1} / {totalQuestions}</span>
                <span className="text-gray-500">Note de passage : {passingScore}/100</span>
              </div>

              <div className="w-full bg-[#2563eb]/20 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#1d4ed8] h-full rounded-full transition-all"
                  style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
                />
              </div>

              {/* Contenu de la Question */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-[var(--color-text)]">
                  {currentQ.question}
                </h4>

                {/* TYPE 1 : QCM CLASSIQUE */}
                {(!currentQ.type || currentQ.type === 'qcm') && (
                  <div className="space-y-2.5">
                    {currentQ.options?.map((opt, oIdx) => {
                      const isSelected = answers[currentQ.id] === opt;

                      return (
                        <button
                          key={oIdx}
                          onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: opt }))}
                          className={`w-full text-left p-4 rounded-2xl text-sm font-semibold transition-all border ${
                            isSelected
                              ? 'bg-[#2563eb] text-[var(--color-bg)] border-[#2563eb] shadow-warm font-bold'
                              : 'bg-white/80 text-[var(--color-text)] border-[#2563eb]/30 hover:border-[#2563eb]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* TYPE 2 : QUESTION TEXTE LIBRE */}
                {currentQ.type === 'libre' && (
                  <div className="space-y-3">
                    <div className="relative">
                      <textarea
                        rows={4}
                        value={textAnswers[currentQ.id] || ''}
                        onChange={(e) => setTextAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))}
                        placeholder="Rédigez votre réponse ou utilisez le micro pour répondre à voix haute..."
                        className="w-full p-4 rounded-2xl bg-[#ffffff] border border-[#2563eb]/30 text-xs font-medium focus:outline-none focus:border-[#1d4ed8]"
                      />
                      <button
                        onClick={isListening ? stopListening : startListening}
                        className={`absolute bottom-3 right-3 p-2 rounded-xl text-white font-bold transition-all ${
                          isListening ? 'bg-red-500 animate-pulse' : 'bg-[var(--color-bg)]'
                        }`}
                        title="Dictée vocale"
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                    </div>

                    {isListening && (
                      <p className="text-xs text-[#1d4ed8] font-bold">Transcription en cours : "{transcript}"</p>
                    )}
                  </div>
                )}

                {/* TYPE 3 : EXERCICE CODE (MONACO EDITOR) */}
                {currentQ.type === 'code' && (
                  <div className="space-y-3">
                    <CodeEditor
                      initialValue={codeAnswers[currentQ.id] || currentQ.code_depart || '// Écrivez votre code solution...\n'}
                      language={coursId || 'java'}
                      onChange={(val) => setCodeAnswers((prev) => ({ ...prev, [currentQ.id]: val }))}
                    />
                  </div>
                )}

                {/* Zone de chargement de correction par l'IA */}
                {isAiEvaluating && (
                  <div className="p-3 rounded-xl bg-amber-100 text-amber-900 text-xs font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#2563eb] animate-spin" />
                    <span>L'IA Gemini évalue votre réponse et votre code...</span>
                  </div>
                )}
              </div>

              {/* Bouton Suivant */}
              <div className="flex justify-end pt-4">
                <button
                  onClick={handleNextQuestion}
                  disabled={isAiEvaluating}
                  className="px-8 py-3.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-[var(--color-bg)] font-extrabold text-sm rounded-2xl shadow-warm flex items-center gap-2"
                >
                  <span>{currentIndex < totalQuestions - 1 ? "Question Suivante" : "Terminer l'évaluation"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* RÉSULTAT ÉVALUATION */
            <div className="text-center space-y-6 py-6">
              
              <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center shadow-warm ${
                evalPassed ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
              }`}>
                {evalPassed ? <Award className="w-12 h-12" /> : <AlertCircle className="w-12 h-12" />}
              </div>

              <div className="space-y-2">
                {evalPassed && (
                  <span className="px-4 py-1 rounded-full bg-green-100 text-green-800 text-xs font-extrabold uppercase tracking-wider inline-block mb-1">
                    Badge Débloqué : Leçon Maîtriée 🏆
                  </span>
                )}
                <h3 className="text-3xl font-extrabold text-[var(--color-text)]">
                  {evalPassed ? "Félicitations ! Évaluation Réussie 🎉" : "Note Insuffisante"}
                </h3>
                <p className="text-base text-[var(--color-text)]/80">
                  Votre score : <strong className="text-2xl text-[#1d4ed8]">{evalScorePct}/100</strong> (Seuil : {passingScore}/100)
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                {evalPassed ? (
                  <button
                    onClick={onClose}
                    className="px-8 py-3.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-[var(--color-bg)] font-extrabold text-sm rounded-2xl shadow-warm"
                  >
                    Continuer le parcours
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEvalFinished(false);
                      setCurrentIndex(0);
                      setAnswers({});
                    }}
                    className="px-8 py-3.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-[var(--color-bg)] font-extrabold text-sm rounded-2xl shadow-warm flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Retenter l'évaluation
                  </button>
                )}
              </div>

            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
