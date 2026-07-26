import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { getRappelsUtilisateur } from '../../services/rappelService';
import { useAuth } from '../../context/AuthContext';
import RappelNotification from './RappelNotification';

/**
 * Gestionnaire global des rappels.
 * Écoute Firestore en temps réel et affiche les toasts l'un après l'autre.
 */
export default function RappelManager() {
  const { currentUser } = useAuth();
  const [queue, setQueue] = useState([]);
  const [current, setCurrent] = useState(null);
  const shownIds = useRef(new Set());
  const timerRef = useRef(null);

  useEffect(() => {
    if (!currentUser) return;

    const unsubscribe = getRappelsUtilisateur(currentUser.uid, (rappels) => {
      const nouveaux = rappels.filter(
        (r) => !shownIds.current.has(r.id)
      );
      if (nouveaux.length > 0) {
        setQueue((prev) => [...prev, ...nouveaux]);
        nouveaux.forEach((r) => shownIds.current.add(r.id));
      }
    });

    return () => unsubscribe();
  }, [currentUser]);

  // Affiche un rappel à la fois depuis la file
  useEffect(() => {
    if (!current && queue.length > 0) {
      const [next, ...rest] = queue;
      setCurrent(next);
      setQueue(rest);
    }
  }, [queue, current]);

  const handleClose = (id) => {
    setCurrent(null);

    // Délai avant le suivant
    if (queue.length > 0) {
      timerRef.current = setTimeout(() => {
        const [next, ...rest] = queue;
        setCurrent(next);
        setQueue(rest);
      }, 1500);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {current && (
        <RappelNotification
          key={current.id}
          rappel={current}
          onClose={handleClose}
        />
      )}
    </AnimatePresence>
  );
}
