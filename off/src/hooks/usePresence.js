import { useEffect, useState } from 'react';
import { setUserOnline, setUserOffline } from '../firebase/presenceService';
import { useAuth } from '../context/AuthContext';

/**
 * Hook de présence : marque l'utilisateur comme en ligne au montage,
 * hors ligne au démontage ou perte de focus.
 */
export function usePresence() {
  const { currentUser } = useAuth();
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    if (!currentUser) return;

    const userData = {
      username: currentUser.displayName || currentUser.username || currentUser.email?.split('@')[0] || '',
      photo_profil_url: currentUser.photoURL || currentUser.photo_profil_url || '',
      cours_actuel: null,
    };

    setUserOnline(currentUser.uid, userData);
    setIsOnline(true);

    // Gestion du focus/blur de la fenêtre
    const handleVisibility = () => {
      if (document.hidden) {
        setUserOffline(currentUser.uid);
        setIsOnline(false);
      } else {
        setUserOnline(currentUser.uid, userData);
        setIsOnline(true);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      setUserOffline(currentUser.uid);
    };
  }, [currentUser]);

  return { isOnline };
}
