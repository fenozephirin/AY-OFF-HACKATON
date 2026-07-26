import {
  collection, addDoc, doc, updateDoc, onSnapshot,
  query, where, serverTimestamp, getDoc
} from 'firebase/firestore';
import { db } from '../firebase/config';

const DAILY_API_KEY = import.meta.env.VITE_DAILY_API_KEY || '';

/**
 * A) Crée une room sur Daily.co via API HTTP ou prépare l'URL de room.
 */
export async function creerRoom(sessionId) {
  const roomName = `mibosy-${sessionId.slice(0, 8)}`;
  const defaultRoomUrl = `https://mibosy.daily.co/${roomName}`;

  if (!DAILY_API_KEY) {
    console.warn("DAILY_API_KEY non fournie. Utilisation de l'URL par défaut :", defaultRoomUrl);
    return defaultRoomUrl;
  }

  try {
    const res = await fetch('https://api.daily.co/v1/rooms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${DAILY_API_KEY}`,
      },
      body: JSON.stringify({
        name: roomName,
        privacy: 'public',
        properties: {
          exp: Math.floor(Date.now() / 1000) + 3600, // expire dans 1h
        },
      }),
    });

    if (res.ok) {
      const data = await res.json();
      return data.url;
    } else {
      console.warn("API Daily.co a répondu avec une erreur, fallback sur URL standard.");
      return defaultRoomUrl;
    }
  } catch (e) {
    console.error("Erreur lors de la création de la room Daily.co :", e);
    return defaultRoomUrl;
  }
}

/**
 * B) Crée une session de conférence dans Firestore et envoie l'invitation.
 */
export async function creerSessionConference(hoteId, inviteId, coursId = 'Général') {
  if (!hoteId || !inviteId) return null;

  try {
    const sessionRef = await addDoc(collection(db, 'sessions'), {
      id_hote: hoteId,
      id_invite: inviteId,
      cours_concerne: coursId,
      statut: 'Planifiée', // 'Planifiée', 'En cours', 'Terminée', 'Refusée'
      date_debut: serverTimestamp(),
      room_url: null,
    });

    const sessionId = sessionRef.id;
    const roomUrl = await creerRoom(sessionId);

    // Mettre à jour avec l'URL de la room
    await updateDoc(doc(db, 'sessions', sessionId), {
      room_url: roomUrl,
      room_id_agora_jitsi: sessionId,
    });

    return sessionId;
  } catch (e) {
    console.error("Erreur creerSessionConference :", e);
    return null;
  }
}

/**
 * C) Accepte une session de conférence.
 */
export async function accepterSession(sessionId) {
  if (!sessionId) return;
  try {
    await updateDoc(doc(db, 'sessions', sessionId), {
      statut: 'En cours',
    });
  } catch (e) {
    console.error("Erreur accepterSession :", e);
  }
}

/**
 * D) Termine une session de conférence.
 */
export async function terminerSession(sessionId) {
  if (!sessionId) return;
  try {
    await updateDoc(doc(db, 'sessions', sessionId), {
      statut: 'Terminée',
      date_fin: serverTimestamp(),
    });
  } catch (e) {
    console.error("Erreur terminerSession :", e);
  }
}

/**
 * E) Écoute les invitations vidéo entrantes pour un utilisateur.
 */
export function ecouterInvitations(userId, callback) {
  if (!userId) return () => {};

  const q = query(
    collection(db, 'sessions'),
    where('id_invite', '==', userId),
    where('statut', '==', 'Planifiée')
  );

  return onSnapshot(q, (snapshot) => {
    snapshot.docChanges().forEach((change) => {
      if (change.type === 'added') {
        const sessionData = { id: change.doc.id, ...change.doc.data() };
        callback(sessionData);
      }
    });
  });
}
