import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, PhoneOff, Video, BookOpen, Clock } from 'lucide-react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { accepterSession } from '../../services/videoConferenceService';
import { useNavigate } from 'react-router-dom';
import StatutBadge from '../ui/StatutBadge';
import soundService from '../../services/soundService';

export default function InvitationModal({ invitation, onClose }) {
  const navigate = useNavigate();
  const [hoteUser, setHoteUser] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    if (!invitation) return;

    const loadHote = async () => {
      try {
        const snap = await getDoc(doc(db, 'users', invitation.id_hote));
        if (snap.exists()) {
          setHoteUser(snap.data());
        }
      } catch (e) {
        console.warn("Erreur chargement hôte :", e);
      }
    };
    loadHote();

    const ringInterval = setInterval(() => {
      soundService.playNotification();
    }, 2000);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          clearInterval(ringInterval);
          handleRefuse();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(ringInterval);
      clearInterval(timer);
    };
  }, [invitation]);

  if (!invitation) return null;

  const handleAccept = async () => {
    soundService.playSuccess();
    await accepterSession(invitation.id);
    onClose();
    navigate(`/video-conference/${invitation.id}`);
  };

  const handleRefuse = async () => {
    soundService.playError();
    await updateDoc(doc(db, 'sessions', invitation.id), { statut: 'Refusée' });
    onClose();
  };

  const progressPercent = (timeLeft / 30) * 100;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          className="glass-hero rounded-3xl p-6 max-w-sm w-full shadow-warm-lg border border-[#2563eb]/25 text-center relative overflow-hidden"
        >
          {/* Barre de progression du timer */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#2563eb]/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6]"
              style={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, ease: 'linear' }}
            />
          </div>

          {/* Avatar de l'appelant avec animation pulse */}
          <div className="relative w-24 h-24 mx-auto mt-4 mb-4">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute inset-0 rounded-full bg-[#2563eb]/20 border-2 border-[#2563eb]"
            />
            <img
              src={hoteUser?.photo_profil_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt="Hôte"
              className="w-full h-full rounded-full object-cover relative z-10 border-4 border-white dark:border-slate-800 shadow-md"
            />
            <div className="absolute bottom-0 right-0 z-20">
              <StatutBadge online={true} size="lg" />
            </div>
          </div>

          {/* Informations */}
          <h3 className="text-xl font-bold text-[var(--color-text)]">
            {hoteUser?.username || 'Un camarade'}
          </h3>
          <p className="text-xs text-[#2563eb] font-semibold mt-1 flex items-center justify-center gap-1">
            <Video className="w-4 h-4" />
            Invitation à une étude vidéo
          </p>

          {invitation.cours_concerne && (
            <div className="mt-3 glass-panel p-2.5 rounded-xl border border-[var(--color-border)] flex items-center justify-center gap-2 text-xs font-medium text-[var(--color-text)]">
              <BookOpen className="w-4 h-4 text-[#2563eb]" />
              <span>Sujet : {invitation.cours_concerne}</span>
            </div>
          )}

          <div className="flex items-center justify-center gap-1 text-xs text-[var(--color-text-muted)] mt-2">
            <Clock className="w-3.5 h-3.5" />
            <span>Fermeture automatique dans {timeLeft}s</span>
          </div>

          {/* Boutons d'action */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleRefuse}
              className="flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 px-4 rounded-2xl shadow-md transition-colors text-sm"
            >
              <PhoneOff className="w-4 h-4" />
              Refuser
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleAccept}
              className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-4 rounded-2xl shadow-md transition-colors text-sm animate-pulse"
            >
              <Phone className="w-4 h-4" />
              Accepter
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
