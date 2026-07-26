import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import soundService from '../../services/soundService';

export default function SonToggle({ className = '' }) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    setEnabled(soundService.isSoundEnabled());
  }, []);

  const toggleSound = () => {
    const next = !enabled;
    setEnabled(next);
    soundService.setSoundEnabled(next);
    if (next) {
      soundService.playClick();
    }
  };

  return (
    <button
      onClick={toggleSound}
      title={enabled ? "Désactiver les effets sonores" : "Activer les effets sonores"}
      className={`p-2 rounded-xl border transition-all flex items-center justify-center ${
        enabled
          ? 'bg-[#2563eb]/20 border-[#2563eb]/40 text-[#1d4ed8] hover:bg-[#2563eb]/30'
          : 'bg-gray-100 border-gray-300 text-gray-500 hover:bg-gray-200'
      } ${className}`}
    >
      {enabled ? <Volume2 className="w-4 h-4 text-[#1d4ed8]" /> : <VolumeX className="w-4 h-4 text-gray-500" />}
    </button>
  );
}
