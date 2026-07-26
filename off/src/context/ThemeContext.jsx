import React, { createContext, useContext, useState, useEffect } from 'react';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from './AuthContext';

const ThemeContext = createContext();

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }) {
  const { currentUser } = useAuth();
  const [theme, setThemeState] = useState(() => {
    return localStorage.getItem('theme_preference') || 'system';
  });
  const [systemDark, setSystemDark] = useState(() => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Détecter le mode sombre effectif
  const isDark = theme === 'dark' || (theme === 'system' && systemDark);

  // Écouter les changements de préférences système
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => setSystemDark(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Charger le thème depuis Firestore quand l'utilisateur se connecte
  useEffect(() => {
    if (!currentUser) return;
    async function loadUserTheme() {
      try {
        const snap = await getDoc(doc(db, 'users', currentUser.uid));
        if (snap.exists() && snap.data().theme) {
          const userTheme = snap.data().theme;
          setThemeState(userTheme);
          localStorage.setItem('theme_preference', userTheme);
        }
      } catch (e) {
        console.warn('Erreur chargement thème Firestore :', e);
      }
    }
    loadUserTheme();
  }, [currentUser]);

  // Appliquer la classe 'dark' sur <html> et sauvegarder
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const setTheme = async (newTheme) => {
    setThemeState(newTheme);
    localStorage.setItem('theme_preference', newTheme);

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'users', currentUser.uid), { theme: newTheme });
      } catch (e) {
        console.warn('Erreur sauvegarde thème Firestore :', e);
      }
    }
  };

  const toggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    setTheme(nextTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}
