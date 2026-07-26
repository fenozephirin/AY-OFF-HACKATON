import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic, MicOff, Video as VideoIcon, VideoOff, Monitor, MessageSquare,
  PhoneOff, Wifi, Clock, BookOpen, User, CheckCircle2, ArrowLeft
} from 'lucide-react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useAuth } from '../../context/AuthContext';
import { terminerSession } from '../../services/videoConferenceService';
import soundService from '../../services/soundService';

export default function VideoConference() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [sessionData, setSessionData] = useState(null);
  const [interlocuteur, setInterlocuteur] = useState(null);
  const [callState, setCallState] = useState('prejoin'); // 'prejoin', 'incall', 'ended'

  // Contrôles média
  const [micActive, setMicActive] = useState(true);
  const [cameraActive, setCameraActive] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [showChatOverlay, setShowChatOverlay] = useState(false);

  // Chrono d'appel
  const [callDuration, setCallDuration] = useState(0);

  const localVideoRef = useRef(null);

  // Charger les données de la session
  useEffect(() => {
    if (!sessionId || !currentUser) return;

    const loadSession = async () => {
      try {
        const snap = await getDoc(doc(db, 'sessions', sessionId));
        if (snap.exists()) {
          const data = snap.data();
          setSessionData(data);

          // Charger l'interlocuteur (l'autre participant)
          const otherId = data.id_hote === currentUser.uid ? data.id_invite : data.id_hote;
          const userSnap = await getDoc(doc(db, 'users', otherId));
          if (userSnap.exists()) {
            setInterlocuteur(userSnap.data());
          }
        }
      } catch (e) {
        console.error("Erreur chargement session vidéo :", e);
      }
    };
    loadSession();
  }, [sessionId, currentUser]);

  // Gérer la preview caméra locale au montage
  useEffect(() => {
    if (callState === 'prejoin' || callState === 'incall') {
      navigator.mediaDevices?.getUserMedia({ video: true, audio: true })
        .then((stream) => {
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        })
        .catch((err) => {
          console.warn("Accès média refusé ou non supporté :", err);
        });
    }

    return () => {
      if (localVideoRef.current?.srcObject) {
        localVideoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      }
    };
  }, [callState]);

  // Chronomètre de la conférence
  useEffect(() => {
    let interval = null;
    if (callState === 'incall') {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callState]);

  const handleJoinCall = async () => {
    soundService.playSuccess();
    setCallState('incall');
    await updateDoc(doc(db, 'sessions', sessionId), { statut: 'En cours' });
  };

  const handleEndCall = async () => {
    soundService.playError();
    setCallState('ended');
    await terminerSession(sessionId);
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] text-white flex flex-col justify-between font-sans relative overflow-hidden">
      
      {/* HEADER DE LA VISIO */}
      <header className="p-4 bg-black/40 backdrop-blur-md border-b border-white/10 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <Link
            to="/messagerie"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </Link>
          <div>
            <h2 className="font-bold text-base flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb] animate-pulse" />
              Session d'étude — {sessionData?.cours_concerne || 'Général'}
            </h2>
            {callState === 'incall' && (
              <p className="text-xs text-gray-400 flex items-center gap-2 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-[#2563eb]" />
                Durée : {formatDuration(callDuration)}
              </p>
            )}
          </div>
        </div>

        {/* Indicateur Qualité Réseau */}
        <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl text-xs">
          <Wifi className="w-4 h-4 text-green-400" />
          <span className="hidden sm:inline text-gray-300">Connexion excellente</span>
        </div>
      </header>

      {/* ZONE PRINCIPALE : PREJOIN / INCALL / ENDED */}
      <main className="flex-1 relative flex items-center justify-center p-4">
        
        {/* ÉCRAN 1 : AVANT LA CONNEXION (PREJOIN) */}
        {callState === 'prejoin' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl w-full bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center shadow-2xl"
          >
            <div className="relative w-48 h-36 mx-auto rounded-2xl overflow-hidden bg-black/50 border-2 border-[#2563eb]/40 shadow-lg mb-6">
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              {!cameraActive && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-gray-400 text-xs">
                  Caméra désactivée
                </div>
              )}
            </div>

            <h3 className="text-2xl font-bold mb-2">Prêt à rejoindre la session ?</h3>
            <p className="text-sm text-gray-300 mb-6">
              Tu vas entrer en appel avec <span className="text-[#2563eb] font-semibold">{interlocuteur?.username || 'ton camarade'}</span> pour étudier ensemble.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleJoinCall}
              className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-4 rounded-2xl shadow-xl shadow-[#2563eb]/30 transition-all text-base flex items-center justify-center gap-2"
            >
              <VideoIcon className="w-5 h-5" />
              Rejoindre la conférence
            </motion.button>
          </motion.div>
        )}

        {/* ÉCRAN 2 : PENDANT LA CONFÉRENCE (INCALL) */}
        {callState === 'incall' && (
          <div className="w-full h-full max-w-6xl flex flex-col md:flex-row gap-4 relative">
            
            {/* Vidéo Principale (Daily.co iframe ou stream mock grand écran) */}
            <div className="flex-1 bg-black/60 rounded-3xl overflow-hidden border border-white/10 relative flex items-center justify-center shadow-2xl">
              {sessionData?.room_url ? (
                <iframe
                  src={sessionData.room_url}
                  allow="camera; microphone; fullscreen; display-capture; autoplay"
                  className="w-full h-full min-h-[450px] border-0 rounded-3xl"
                  title="Daily Video Room"
                />
              ) : (
                <div className="text-center p-8">
                  <img
                    src={interlocuteur?.photo_profil_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'}
                    alt="Interlocuteur"
                    className="w-28 h-28 rounded-full object-cover border-4 border-[#2563eb] mx-auto mb-4 shadow-xl animate-pulse"
                  />
                  <h4 className="text-xl font-bold">{interlocuteur?.username || 'Camarade'}</h4>
                  <p className="text-xs text-gray-400 mt-1">En cours de communication audio/vidéo...</p>
                </div>
              )}

              {/* Inset Vidéo Locale (Picture in Picture) */}
              <div className="absolute bottom-4 right-4 w-36 h-28 bg-black/80 rounded-2xl overflow-hidden border-2 border-[#2563eb] shadow-2xl hidden sm:block">
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1 left-2 text-[10px] text-white/80 bg-black/60 px-1.5 py-0.5 rounded">
                  Moi
                </span>
              </div>
            </div>

            {/* Overlay Chat rapide si activé */}
            {showChatOverlay && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="w-full md:w-80 bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-4 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#2563eb]" />
                    Chat de session
                  </h4>
                  <button onClick={() => setShowChatOverlay(false)} className="text-gray-400 hover:text-white text-xs">
                    Fermer
                  </button>
                </div>
                <div className="flex-1 py-4 text-xs text-gray-400 text-center">
                  Utilise la messagerie principale pour garder des traces écrites de ton étude.
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* ÉCRAN 3 : FIN DE CONFÉRENCE (ENDED) */}
        {callState === 'ended' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center shadow-2xl"
          >
            <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mx-auto mb-4 border border-green-500/40">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold mb-2">Session terminée !</h3>
            <p className="text-xs text-gray-300 mb-6">
              Excellente session de travail en binôme.
            </p>

            <div className="bg-black/30 p-4 rounded-2xl border border-white/10 space-y-2 text-xs text-left mb-6">
              <div className="flex justify-between">
                <span className="text-gray-400">Durée totale :</span>
                <span className="font-bold text-white">{formatDuration(callDuration)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Camarade :</span>
                <span className="font-bold text-[#2563eb]">{interlocuteur?.username || 'Camarade'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Sujet :</span>
                <span className="font-bold text-white">{sessionData?.cours_concerne || 'Général'}</span>
              </div>
            </div>

            <div className="space-y-3">
              <Link
                to="/messagerie"
                className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-3 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm transition-colors block"
              >
                <MessageSquare className="w-4 h-4" />
                Envoyer un message de suivi
              </Link>
              <Link
                to="/dashboard"
                className="w-full bg-white/10 hover:bg-white/20 text-gray-300 font-semibold py-3 px-4 rounded-xl text-sm transition-colors block"
              >
                Retour au Dashboard
              </Link>
            </div>
          </motion.div>
        )}

      </main>

      {/* BARRE DE CONTRÔLES EN BAS (VISIBLE QUAND INCALL) */}
      {callState === 'incall' && (
        <footer className="p-4 bg-black/50 backdrop-blur-md border-t border-white/10 flex items-center justify-center gap-4 z-20">
          {/* Bouton Micro */}
          <button
            onClick={() => {
              setMicActive(!micActive);
              soundService.playClick();
            }}
            className={`p-4 rounded-2xl transition-all shadow-lg ${
              micActive ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-red-500 text-white'
            }`}
            title={micActive ? "Désactiver le micro" : "Activer le micro"}
          >
            {micActive ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </button>

          {/* Bouton Caméra */}
          <button
            onClick={() => {
              setCameraActive(!cameraActive);
              soundService.playClick();
            }}
            className={`p-4 rounded-2xl transition-all shadow-lg ${
              cameraActive ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-red-500 text-white'
            }`}
            title={cameraActive ? "Désactiver la caméra" : "Activer la caméra"}
          >
            {cameraActive ? <VideoIcon className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </button>

          {/* Bouton Partage d'écran */}
          <button
            onClick={() => {
              setIsScreenSharing(!isScreenSharing);
              soundService.playClick();
            }}
            className={`p-4 rounded-2xl transition-all shadow-lg ${
              isScreenSharing ? 'bg-[#2563eb] text-white' : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
            title="Partager l'écran"
          >
            <Monitor className="w-6 h-6" />
          </button>

          {/* Bouton Chat */}
          <button
            onClick={() => setShowChatOverlay(!showChatOverlay)}
            className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all shadow-lg"
            title="Chat rapide"
          >
            <MessageSquare className="w-6 h-6" />
          </button>

          {/* Bouton Terminer (Rouge) */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleEndCall}
            className="p-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold transition-all shadow-xl shadow-red-600/30"
            title="Terminer la session"
          >
            <PhoneOff className="w-6 h-6" />
          </motion.button>
        </footer>
      )}

    </div>
  );
}
