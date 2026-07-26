import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Pause, FastForward } from 'lucide-react';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import OndeVocale from '../ui/OndeVocale';

export default function QuizAudio({ textToSpeak, lang = 'fr-FR' }) {
  const { speak, stop, isSpeaking } = useSpeechSynthesis();
  const [rate, setRate] = useState(0.9);

  const handleTogglePlay = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(textToSpeak, { rate, lang });
    }
  };

  const cycleRate = () => {
    const rates = [0.7, 0.9, 1.2];
    const nextIdx = (rates.indexOf(rate) + 1) % rates.length;
    const newRate = rates[nextIdx];
    setRate(newRate);
    if (isSpeaking) {
      stop();
      speak(textToSpeak, { rate: newRate, lang });
    }
  };

  return (
    <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/70 border border-[#2563eb]/30 shadow-sm w-fit">
      
      {/* Bouton Play/Pause */}
      <button
        onClick={handleTogglePlay}
        className={`p-2 rounded-xl text-[var(--color-bg)] font-bold shadow-sm transition-all flex items-center gap-1.5 ${
          isSpeaking ? 'bg-[var(--color-bg)]' : 'bg-gradient-to-r from-[#2563eb] to-[#1d4ed8]'
        }`}
      >
        {isSpeaking ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        <span className="text-xs">{isSpeaking ? "Pause" : "Écouter"}</span>
      </button>

      {/* Visualiseur Onde Vocale */}
      <OndeVocale isActive={isSpeaking} count={4} color="#1d4ed8" />

      {/* Contrôle Vitesse */}
      <button
        onClick={cycleRate}
        className="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-[#2563eb]/20 text-[#1d4ed8] hover:bg-[#2563eb]/30"
      >
        {rate}x
      </button>

      {/* Langue */}
      <span className="text-[10px] font-bold text-gray-500 uppercase px-1">
        {lang.split('-')[0]}
      </span>

    </div>
  );
}
