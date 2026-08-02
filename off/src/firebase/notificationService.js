import {
  collection, addDoc, query, where, orderBy, onSnapshot,
  doc, updateDoc, deleteDoc, serverTimestamp, getDocs
} from 'firebase/firestore';
import { db } from '../firebase/config';

/**
 * Crée une notification in-app dans Firestore.
 */
export async function creerNotification(userId, type, titre, message, lien = null) {
  if (!userId) return null;
  try {
    const ref = await addDoc(collection(db, 'notifications'), {
      id_utilisateur: userId,
      type,       // 'INFO' | 'SUCCES' | 'RAPPEL' | 'ERREUR' | 'IA'
      titre,
      message,
      lien,
      lue: false,
      date: serverTimestamp(),
    });
    return ref.id;
  } catch (e) {
    console.warn("Erreur creerNotification :", e);
    return null;
  }
}

/**
 * Écoute les notifications en temps réel d'un utilisateur.
 * Retourne la fonction unsubscribe.
 */
export function ecouterNotifications(userId, callback) {
  if (!userId) return () => {};
  const q = query(
    collection(db, 'notifications'),
    where('id_utilisateur', '==', userId),
    orderBy('date', 'desc')
  );

  return onSnapshot(
    q,
    (snap) => {
      const notifs = [];
      snap.forEach((d) => notifs.push({ id: d.id, ...d.data() }));
      callback(notifs);
    },
    (error) => {
      console.warn('Erreur ecouterNotifications :', error);
      callback([]);
    }
  );
}

/**
 * Marque une notification comme lue.
 */
export async function marquerLue(notifId) {
  if (!notifId) return;
  try {
    await updateDoc(doc(db, 'notifications', notifId), { lue: true });
  } catch (e) {
    console.warn("Erreur marquerLue :", e);
  }
}

/**
 * Marque toutes les notifications comme lues.
 */
export async function marquerToutesLues(userId) {
  if (!userId) return;
  try {
    const q = query(
      collection(db, 'notifications'),
      where('id_utilisateur', '==', userId),
      where('lue', '==', false)
    );
    const snap = await getDocs(q);
    const promises = [];
    snap.forEach((d) => promises.push(updateDoc(d.ref, { lue: true })));
    await Promise.all(promises);
  } catch (e) {
    console.warn("Erreur marquerToutesLues :", e);
  }
}

/**
 * Supprime une notification.
 */
export async function supprimerNotification(notifId) {
  if (!notifId) return;
  try {
    await deleteDoc(doc(db, 'notifications', notifId));
  } catch (e) {
    console.warn("Erreur supprimerNotification :", e);
  }
}
