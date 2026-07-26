import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from './AuthContext';
import { translations } from '../constants/translations';

const LangueContext = createContext();

export function useLangue() {
  return useContext(LangueContext);
}

export function LangueProvider({ children }) {
  const { currentUser } = useAuth();
  const [langue, setLangueState] = useState(() => {
    return localStorage.getItem('langue_preference') || 'fr';
  });

  // Charger la langue depuis Firestore lors de la connexion
  useEffect(() => {
    if (!currentUser) return;
    async function loadUserLangue() {
      try {
        const snap = await getDoc(doc(db, 'users', currentUser.uid));
        if (snap.exists() && snap.data().langue) {
          const userLangue = snap.data().langue;
          setLangueState(userLangue);
          localStorage.setItem('langue_preference', userLangue);
        }
      } catch (e) {
        console.warn('Erreur chargement langue Firestore :', e);
      }
    }
    loadUserLangue();
  }, [currentUser]);

  const setLangue = async (newLangue) => {
    setLangueState(newLangue);
    localStorage.setItem('langue_preference', newLangue);

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'users', currentUser.uid), { langue: newLangue });
      } catch (e) {
        console.warn('Erreur sauvegarde langue Firestore :', e);
      }
    }
  };

  // Fonction t(key) pour récupérer la traduction réactive
  const t = useCallback((key, fallback = '') => {
    const dict = translations[langue] || translations['fr'];
    return dict[key] || translations['fr']?.[key] || fallback || key;
  }, [langue]);

  return (
    <LangueContext.Provider value={{ langue, setLangue, t }}>
      {children}
    </LangueContext.Provider>
  );
}
