import { useState, useEffect, useRef, useCallback } from 'react';
import toast from 'react-hot-toast';

export function useSpeechRecognition({ lang = 'fr-FR', onResult } = {}) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState(null);

  const recognitionRef = useRef(null);
  const onResultRef = useRef(onResult);

  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError('Reconnaissance vocale non disponible (utilisez Google Chrome ou MS Edge).');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.lang = lang;

    recognition.onstart = () => {
      setIsListening(true);
      setError(null);
    };

    recognition.onresult = (event) => {
      const text = event.results?.[0]?.[0]?.transcript || '';
      setTranscript(text);
      if (onResultRef.current && text.trim()) {
        onResultRef.current(text.trim());
      }
    };

    recognition.onerror = (event) => {
      console.warn("Erreur SpeechRecognition :", event.error);
      setIsListening(false);

      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        toast.error("Microphone non autorisé. Cliquez sur l'icône cadenas dans la barre d'adresse pour autoriser le micro.", { duration: 5000 });
        setError("Microphone non autorisé.");
      } else if (event.error !== 'no-speech') {
        setError(`Erreur vocale : ${event.error}`);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          // ignore
        }
      }
    };
  }, [lang]);

  const startListening = useCallback(() => {
    if (!recognitionRef.current) {
      toast.error("Reconnaissance vocale non supportée par votre navigateur (utilisez Chrome).");
      return;
    }

    setTranscript('');
    setError(null);

    try {
      recognitionRef.current.start();
    } catch (e) {
      console.warn("Redémarrage du microphone...");
      try {
        recognitionRef.current.stop();
      } catch (_) {}
      setTimeout(() => {
        try {
          recognitionRef.current?.start();
        } catch (_) {}
      }, 300);
    }
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // ignore
      }
    }
    setIsListening(false);
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript('');
  }, []);

  return {
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    resetTranscript,
    isSupported: !!(window.SpeechRecognition || window.webkitSpeechRecognition),
  };
}
