import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Mic, Sparkles, Code2, HelpCircle } from 'lucide-react';
import CodeEditor from '../evaluation/CodeEditor';
import soundService from '../../services/soundService';
import { evaluerReponseLibre } from '../../services/chatbotService';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';

export default function ExerciceCard({
  exerciceObj,
  exerciceIndex,
  onComplete,
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [textAnswer, setTextAnswer] = useState('');
  const [codeAnswer, setCodeAnswer] = useState(exerciceObj.code_depart || '// Votre code solution...\n');

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  // Dictée vocale pour texte libre
  const { isListening, transcript, startListening, stopListening } = useSpeechRecognition({
    lang: 'fr-FR',
    onResult: (spokenText) => {
      setTextAnswer(spokenText);
    },
  });

  const handleValidate = async () => {
    soundService.playClick();

    if (exerciceObj.type_exercice === 'QCM') {
      setIsSubmitted(true);
      const isCorrect = selectedOption === exerciceObj.reponse_correcte;
      if (isCorrect) {
        soundService.playSuccess();
      } else {
        soundService.playError();
      }
      if (onComplete) onComplete(isCorrect);
    } else {
      // Texte Libre ou Code -> Évaluation Gemini IA
      const input = exerciceObj.type_exercice === 'Code' ? codeAnswer : textAnswer;
      if (!input) return;

      setIsAiLoading(true);
      const res = await evaluerReponseLibre(
        exerciceObj.question_consigne,
        input,
        exerciceObj.reponse_correcte || "Implémentation valide"
      );
      setIsAiLoading(false);
      setAiResult(res);
      setIsSubmitted(true);

      if (res.correct) {
        soundService.playSuccess();
      } else {
        soundService.playError();
      }
      if (onComplete) onComplete(res.correct);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`glass-card rounded-3xl p-6 border transition-all shadow-warm ${
        isSubmitted
          ? (exerciceObj.type_exercice === 'QCM' ? selectedOption === exerciceObj.reponse_correcte : aiResult?.correct)
            ? 'border-green-500 bg-green-50/40'
            : 'border-red-500 bg-red-50/40'
          : 'border-[#2563eb]/30 hover:border-[#2563eb]'
      }`}
    >
      {/* Header Exercice */}
      <div className="flex items-center justify-between mb-4">
        <span className="px-3 py-1 bg-[#2563eb] text-[var(--color-bg)] font-black text-xs rounded-xl shadow-warm">
          Exercice {exerciceIndex + 1}
        </span>
        <span className="text-xs font-bold text-[#1d4ed8] bg-[#2563eb]/15 px-2.5 py-0.5 rounded-full">
          {exerciceObj.type_exercice || 'QCM'}
        </span>
      </div>

      <h4 className="text-base font-bold text-[var(--color-text)] mb-4">
        {exerciceObj.question_consigne}
      </h4>

      {/* CAS A : QCM */}
      {(!exerciceObj.type_exercice || exerciceObj.type_exercice === 'QCM') && (
        <div className="space-y-2.5">
          {exerciceObj.options?.map((opt, idx) => {
            const isSelected = selectedOption === opt;
            const isCorrect = opt === exerciceObj.reponse_correcte;

            return (
              <button
                key={idx}
                disabled={isSubmitted}
                onClick={() => setSelectedOption(opt)}
                className={`w-full text-left p-3.5 rounded-2xl text-sm font-semibold transition-all flex items-center justify-between border ${
                  isSubmitted
                    ? isCorrect
                      ? 'bg-green-600 text-white border-green-600 font-bold'
                      : isSelected
                      ? 'bg-red-500 text-white border-red-500'
                      : 'bg-white/60 text-gray-400 border-gray-200'
                    : isSelected
                    ? 'bg-[#2563eb] text-[var(--color-bg)] border-[#2563eb] shadow-warm font-bold'
                    : 'bg-white/80 text-[var(--color-text)] border-[#2563eb]/30 hover:border-[#2563eb]'
                }`}
              >
                <span>{opt}</span>
                {isSubmitted && isCorrect && <Check className="w-4 h-4" />}
                {isSubmitted && isSelected && !isCorrect && <X className="w-4 h-4" />}
              </button>
            );
          })}
        </div>
      )}

      {/* CAS B : TEXTE LIBRE */}
      {exerciceObj.type_exercice === 'TexteLibre' && (
        <div className="space-y-3">
          <div className="relative">
            <textarea
              rows={3}
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
              disabled={isSubmitted}
              placeholder="Rédigez votre réponse ici ou utilisez le micro..."
              className="w-full p-3.5 rounded-2xl bg-white border border-[#2563eb]/30 text-xs font-medium focus:outline-none focus:border-[#1d4ed8]"
            />
            {!isSubmitted && (
              <button
                onClick={isListening ? stopListening : startListening}
                className={`absolute bottom-3 right-3 p-2 rounded-xl text-white font-bold ${
                  isListening ? 'bg-red-500 animate-pulse' : 'bg-[var(--color-bg)]'
                }`}
              >
                <Mic className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* CAS C : EXERCICE CODE (MONACO) */}
      {exerciceObj.type_exercice === 'Code' && (
        <div className="space-y-3">
          <CodeEditor
            initialValue={codeAnswer}
            language={exerciceObj.langage || 'java'}
            onChange={setCodeAnswer}
            readOnly={isSubmitted}
          />
        </div>
      )}

      {/* Bouton de validation */}
      {!isSubmitted ? (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={isAiLoading || (!selectedOption && !textAnswer && !codeAnswer)}
          onClick={handleValidate}
          className="mt-4 px-6 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-[var(--color-bg)] font-bold text-xs rounded-xl shadow-warm disabled:opacity-50 flex items-center gap-2"
        >
          {isAiLoading && <Sparkles className="w-4 h-4 animate-spin text-[var(--color-bg)]" />}
          <span>{isAiLoading ? "Analyse Gemini..." : "Vérifier mon exercice"}</span>
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-4 rounded-2xl bg-white border border-[#2563eb]/30 text-xs space-y-1 shadow-sm"
        >
          <span className="font-bold text-[#1d4ed8]">Correction & Explication :</span>
          <p className="text-[var(--color-text)]/90 font-medium">
            {aiResult ? aiResult.feedback : exerciceObj.explication}
          </p>
        </motion.div>
      )}

    </motion.div>
  );
}
