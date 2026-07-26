import { ref, set, onValue, onDisconnect, serverTimestamp, off, get, query, orderByChild, equalTo } from 'firebase/database';
import { rtdb } from './config';

/**
 * A) Marque un utilisateur comme en ligne dans RTDB
 *    et configure onDisconnect pour passage automatique à offline.
 */
export async function setUserOnline(userId, userData = {}) {
  if (!userId) return;
  const presenceRef = ref(rtdb, `presence/${userId}`);

  const data = {
    online: true,
    lastSeen: Date.now(),
    username: userData.username || '',
    photo_profil_url: userData.photo_profil_url || '',
    cours_actuel: userData.cours_actuel || null,
  };

  try {
    await set(presenceRef, data);
    // Si la connexion est perdue, passer automatiquement à offline
    onDisconnect(presenceRef).set({
      ...data,
      online: false,
      lastSeen: Date.now(),
    });
  } catch (e) {
    console.warn("Erreur setUserOnline RTDB :", e);
  }
}

/**
 * B) Marque un utilisateur comme hors ligne.
 */
export async function setUserOffline(userId) {
  if (!userId) return;
  const presenceRef = ref(rtdb, `presence/${userId}`);

  try {
    const snap = await get(presenceRef);
    const existing = snap.val() || {};
    await set(presenceRef, {
      ...existing,
      online: false,
      lastSeen: Date.now(),
    });
  } catch (e) {
    console.warn("Erreur setUserOffline RTDB :", e);
  }
}

/**
 * C) Écoute en temps réel le statut d'un utilisateur.
 */
export function watchUserPresence(userId, callback) {
  if (!userId) return () => {};
  const presenceRef = ref(rtdb, `presence/${userId}`);

  const handler = onValue(presenceRef, (snapshot) => {
    const data = snapshot.val();
    callback(data || { online: false, lastSeen: null, cours_actuel: null });
  });

  return () => off(presenceRef, 'value', handler);
}

/**
 * D) Écoute tous les utilisateurs en ligne.
 */
export function watchAllOnlineUsers(callback) {
  const presenceRef = ref(rtdb, 'presence');

  const handler = onValue(presenceRef, (snapshot) => {
    const data = snapshot.val();
    if (!data) {
      callback([]);
      return;
    }

    const onlineUsers = Object.entries(data)
      .filter(([, val]) => val.online === true)
      .map(([uid, val]) => ({ uid, ...val }));

    callback(onlineUsers);
  });

  return () => off(presenceRef, 'value', handler);
}

/**
 * E) Met à jour le cours en cours d'un utilisateur.
 */
export async function updateCourseActuel(userId, titreCours) {
  if (!userId) return;
  const presenceRef = ref(rtdb, `presence/${userId}`);

  try {
    const snap = await get(presenceRef);
    const existing = snap.val() || {};
    await set(presenceRef, {
      ...existing,
      cours_actuel: titreCours || null,
      lastSeen: Date.now(),
    });
  } catch (e) {
    console.warn("Erreur updateCourseActuel :", e);
  }
}
