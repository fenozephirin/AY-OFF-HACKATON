import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { executerCommande } from '../services/agentGeminiService';
import { poserQuestion } from '../services/chatbotService';
import { useAuth } from './AuthContext';

const AgentContext = createContext();

export function AgentProvider({ children }) {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // État de l'agent : 'idle' | 'listening' | 'thinking' | 'speaking'
  const [agentState, setAgentState] = useState('idle');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [lastResponse, setLastResponse] = useState('');
  const [history, setHistory] = useState([
    {
      sender: 'ai',
      text: "Bonjour ! Je suis Bingo, votre assistant vocal et pédagogique. Comment puis-je vous guider aujourd'hui ?",
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  // État de confirmation modale
  const [confirmationState, setConfirmationState] = useState(null);

  // Hook Synthèse vocale (TTS)
  const { speak, stop: stopSpeech, isSpeaking } = useSpeechSynthesis();

  // Traitement d'une commande vocale ou textuelle
  const handleProcessTextCommand = useCallback(
    async (text) => {
      if (!text || !text.trim()) return;

      const trimmedText = text.trim();

      // 1. Ajouter la commande utilisateur à l'historique
      const userMsg = {
        sender: 'user',
        text: trimmedText,
        timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      };
      setHistory((prev) => [...prev.slice(-14), userMsg]);
      setAgentState('thinking');

      const contexte = {
        userId: currentUser?.uid,
        username: currentUser?.displayName || currentUser?.username || "Développeur",
        currentPath: location.pathname,
      };

      try {
        // 2. Tenter d'exécuter une commande d'action via Gemini Agent / Moteur Local
        const intentionResult = await executerCommande(trimmedText, contexte, {
          navigate,
          userId: currentUser?.uid,
          speak: (txt) => {
            setAgentState('speaking');
            speak(txt, {
              onEnd: () => setAgentState('idle'),
              onError: () => setAgentState('idle'),
            });
          },
          demanderConfirmation: (message, onConfirm) => {
            setConfirmationState({
              message,
              onConfirm: async () => {
                await onConfirm();
                setConfirmationState(null);
                setAgentState('idle');
              },
              onCancel: () => {
                setConfirmationState(null);
                setAgentState('idle');
              },
            });
          },
        });

        let aiResponseText = intentionResult?.reponse_vocale;

        // Si l'intention est générale, poser la question au professeur virtuel
        if (intentionResult?.intention === 'INCONNUE') {
          aiResponseText = await poserQuestion(trimmedText, {
            titreCours: "Général",
            titreLecon: "Assistance",
          });
          setAgentState('speaking');
          speak(aiResponseText, {
            onEnd: () => setAgentState('idle'),
            onError: () => setAgentState('idle'),
          });
        } else {
          setAgentState('speaking');
          speak(aiResponseText, {
            onEnd: () => setAgentState('idle'),
            onError: () => setAgentState('idle'),
          });
        }

        setLastResponse(aiResponseText);

        const aiMsg = {
          sender: 'ai',
          text: aiResponseText,
          timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
          action: intentionResult?.intention !== 'INCONNUE' ? intentionResult?.intention : null,
        };

        setHistory((prev) => [...prev.slice(-14), aiMsg]);
      } catch (err) {
        console.error("Erreur traitement commande Agent :", err);
        setAgentState('idle');
      }
    },
    [currentUser, location.pathname, navigate, speak]
  );

  // Hook Reconnaissance vocale (STT)
  const {
    isListening,
    transcript,
    error: speechError,
    startListening: rawStartListening,
    stopListening: rawStopListening,
    resetTranscript,
  } = useSpeechRecognition({
    lang: 'fr-FR',
    onResult: (finalTranscript) => {
      handleProcessTextCommand(finalTranscript);
    },
  });

  // Synchroniser l'état d'écoute
  const startListening = useCallback(() => {
    setAgentState('listening');
    rawStartListening();
  }, [rawStartListening]);

  const stopListening = useCallback(() => {
    setAgentState('idle');
    rawStopListening();
  }, [rawStopListening]);

  const sendTextCommand = (txt) => {
    handleProcessTextCommand(txt);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const toggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  return (
    <AgentContext.Provider
      value={{
        agentState,
        isListening: isListening || agentState === 'listening',
        isSpeaking: isSpeaking || agentState === 'speaking',
        isProcessing: agentState === 'thinking',
        transcript,
        lastResponse,
        history,
        isChatOpen,
        speechError,
        confirmationState,
        startListening,
        stopListening,
        resetTranscript,
        sendTextCommand,
        clearHistory,
        toggleChat,
        speak,
        stopSpeech,
      }}
    >
      {children}
    </AgentContext.Provider>
  );
}

export function useAgent() {
  return useContext(AgentContext);
}
