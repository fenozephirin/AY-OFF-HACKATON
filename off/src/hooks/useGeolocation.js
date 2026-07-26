import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { DEFAULT_CENTER } from '../constants/mapConfig';

export function useGeolocation() {
  const [position, setPosition] = useState({
    longitude: DEFAULT_CENTER[0],
    latitude: DEFAULT_CENTER[1],
  });
  const [accuracy, setAccuracy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUsingDefault, setIsUsingDefault] = useState(true);

  const getCurrentUserLocation = () => {
    if (!navigator.geolocation) {
      setError("La géolocalisation n'est pas supportée par votre navigateur.");
      toast.error("Géolocalisation non disponible. Position par défaut utilisée (Antananarivo).");
      setLoading(false);
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        setAccuracy(pos.coords.accuracy);
        setError(null);
        setLoading(false);
        setIsUsingDefault(false);
        toast.success("Position GPS actualisée avec succès !");
      },
      (err) => {
        console.warn("Erreur géolocalisation :", err.message);
        setError(err.message);
        setLoading(false);
        setIsUsingDefault(true);

        if (err.code === err.PERMISSION_DENIED) {
          toast.error("Permission GPS refusée. Affichage basé sur la position par défaut (Antananarivo).");
        } else {
          toast.error("Impossible de récupérer votre position. Position par défaut utilisée.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
      }
    );
  };

  useEffect(() => {
    getCurrentUserLocation();
  }, []);

  return {
    position,
    accuracy,
    loading,
    error,
    isUsingDefault,
    getCurrentUserLocation,
  };
}
