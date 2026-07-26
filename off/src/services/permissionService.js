// ==============================================================================
// SERVICE DE GESTION CENTRALISÉE DES PERMISSIONS NAVIGATEUR
// (Microphone, Caméra, Géolocalisation, Synthèse Vocale & Audio)
// ==============================================================================
import toast from 'react-hot-toast';
import soundService from './soundService';

export async function requestMicrophonePermission() {
  soundService.getAudioContext();
  if (!navigator.mediaDevices?.getUserMedia) {
    toast.error("Votre navigateur ne supporte pas l'accès au microphone (utilisez Google Chrome).");
    return false;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    // Arrêter le flux de test immédiatement
    stream.getTracks().forEach((track) => track.stop());
    toast.success("Permission Microphone accordée avec succès ! 🎙️");
    return true;
  } catch (err) {
    console.warn("Erreur permission micro :", err);
    if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
      toast.error("Microphone bloqué dans le navigateur. Cliquez sur l'icône cadenas dans la barre d'adresse pour l'autoriser.", { duration: 6000 });
    } else {
      toast.error(`Accès micro impossible : ${err.message || 'Non disponible'}`);
    }
    return false;
  }
}

export async function requestCameraPermission() {
  if (!navigator.mediaDevices?.getUserMedia) {
    toast.error("Votre navigateur ne supporte pas l'accès à la caméra.");
    return false;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    stream.getTracks().forEach((track) => track.stop());
    toast.success("Permission Caméra accordée avec succès ! 📷");
    return true;
  } catch (err) {
    console.warn("Erreur permission caméra :", err);
    if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
      toast.error("Caméra bloquée dans le navigateur. Cliquez sur l'icône cadenas dans la barre d'adresse pour l'autoriser.", { duration: 6000 });
    } else {
      toast.error(`Accès caméra impossible : ${err.message || 'Non disponible'}`);
    }
    return false;
  }
}

export function requestGeolocationPermission() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      toast.error("La géolocalisation n'est pas supportée par votre navigateur.");
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        toast.success("Position GPS obtenue avec succès ! 📍");
        resolve({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        });
      },
      (err) => {
        console.warn("Erreur géolocalisation :", err.message);
        if (err.code === err.PERMISSION_DENIED) {
          toast.error("Géolocalisation bloquée. Autorisez la position dans la barre d'adresse du navigateur.", { duration: 6000 });
        } else {
          toast.error("Impossible d'obtenir la position GPS actuelle.");
        }
        resolve(null);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
      }
    );
  });
}

export async function requestAllPermissions() {
  const mic = await requestMicrophonePermission();
  const cam = await requestCameraPermission();
  const geo = await requestGeolocationPermission();
  return { mic, cam, geo };
}
