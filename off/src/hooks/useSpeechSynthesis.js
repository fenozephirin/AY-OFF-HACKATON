import { useState, useEffect, useCallback, useRef } from 'react';

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);
  const selectedVoiceRef = useRef(null);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const updateVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);

      const frenchVoice =
        availableVoices.find((v) => v.lang === 'fr-FR' || v.lang === 'fr_FR') ||
        availableVoices.find((v) => v.lang.startsWith('fr')) ||
        availableVoices[0];

      selectedVoiceRef.current = frenchVoice;
    };

    updateVoices();

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  const speak = useCallback((text, options = {}) => {
    if (!('speechSynthesis' in window) || !text) return;

    window.speechSynthesis.cancel();

    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const frVoice = voices.find((v) => v.lang.startsWith('fr')) || selectedVoiceRef.current;
    
    if (frVoice) utter.voice = frVoice;
    utter.lang = options.lang || 'fr-FR';
    utter.rate = options.rate || 1.05;
    utter.pitch = options.pitch || 1.0;
    utter.volume = options.volume || 1.0;

    utter.onstart = () => {
      setIsSpeaking(true);
      if (options.onStart) options.onStart();
    };

    utter.onend = () => {
      setIsSpeaking(false);
      if (options.onEnd) options.onEnd();
    };

    utter.onerror = (e) => {
      console.warn("Erreur de synthèse vocale :", e);
      setIsSpeaking(false);
      if (options.onError) options.onError(e);
    };

    window.speechSynthesis.speak(utter);
  }, []);

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  return {
    isSpeaking,
    voices,
    speak,
    stop,
    isSupported: 'speechSynthesis' in window,
  };
}
