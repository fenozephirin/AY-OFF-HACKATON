import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import { initProgression, completeLecon as completeLeconService } from '../firebase/progressionService';

export function useProgression(id_cours) {
  const { currentUser } = useAuth();
  const [progression, setProgression] = useState(null);
  const [leconsCompletees, setLeconsCompletees] = useState([]);
  const [pourcentage, setPourcentage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser || !id_cours) {
      setLoading(false);
      return;
    }

    const docId = `${currentUser.uid}_${id_cours}`;
    const docRef = doc(db, 'PROGRESSION_COURS', docId);

    // Initialiser d'abord s'il n'existe pas
    initProgression(currentUser.uid, id_cours);

    // Écouteur temps réel onSnapshot
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setProgression(data);
          setLeconsCompletees(data.lecons_completees || []);
          setPourcentage(data.pourcentage || 0);
        }
        setLoading(false);
      },
      (error) => {
        console.warn("Erreur écoute temps réel progression :", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [currentUser, id_cours]);

  const markLeconComplete = async (id_lecon, totalLecons = 5, tempsPasse = 0) => {
    if (!currentUser || !id_cours || !id_lecon) return;
    const res = await completeLeconService(currentUser.uid, id_cours, id_lecon, totalLecons, tempsPasse);
    if (res) {
      setLeconsCompletees(res.leconsCompletees);
      setPourcentage(res.pourcentage);
    }
  };

  return {
    progression,
    leconsCompletees,
    pourcentage,
    markLeconComplete,
    loading,
  };
}
