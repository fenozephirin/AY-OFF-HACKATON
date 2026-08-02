import {
  collection, addDoc, getDocs, doc, updateDoc, deleteDoc,
  query, where, orderBy, serverTimestamp, onSnapshot, Timestamp
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { callGemini } from './geminiService';

/**
 * Crée un rappel dans Firestore.
 */
export async function creerRappel(userId, type, message, dateRappel, coursId = null, leconId = null) {
  if (!userId || !message) return null;
  try {
    const payload = {
      id_utilisateur: userId,
      type,
      message,
      date_rappel: (dateRappel && dateRappel instanceof Date) ? Timestamp.fromDate(dateRappel) : Timestamp.fromDate(new Date()),
      cours_id: coursId,
      lecon_id: leconId,
      complete: false,
      envoye: false,
      date_creation: serverTimestamp(),
    };

    console.log('creerRappel payload:', payload);
    const ref = await addDoc(collection(db, 'rappels'), payload);
    console.log('creerRappel created id:', ref.id);
    return ref.id;
  } catch (e) {
    console.warn("Erreur creerRappel :", e);
    return null;
  }
}

/**
 * Récupère les rappels actifs (non complétés) d'un utilisateur.
 */
export function getRappelsUtilisateur(userId, callback) {
  if (!userId) return () => {};
  const q = query(
    collection(db, 'rappels'),
    where('id_utilisateur', '==', userId),
    where('complete', '==', false),
    orderBy('date_rappel', 'asc')
  );

  return onSnapshot(q, (snap) => {
    const rappels = [];
    snap.forEach((d) => rappels.push({ id: d.id, ...d.data() }));
    callback(rappels);
  });
}

/**
 * Récupère tous les rappels (actifs + complétés) d'un utilisateur.
 */
export async function getTousRappels(userId) {
  if (!userId) return [];
  try {
    const q = query(
      collection(db, 'rappels'),
      where('id_utilisateur', '==', userId),
      orderBy('date_rappel', 'desc')
    );
    const snap = await getDocs(q);
    const rappels = [];
    snap.forEach((d) => rappels.push({ id: d.id, ...d.data() }));
    console.log('getTousRappels found', rappels.length, 'for user', userId);
    return rappels;
  } catch (e) {
    console.warn("Erreur getTousRappels :", e);
    return [];
  }
}

/**
 * Marque un rappel comme complété.
 */
export async function marquerRappelComplete(rappelId) {
  if (!rappelId) return;
  try {
    await updateDoc(doc(db, 'rappels', rappelId), { complete: true });
  } catch (e) {
    console.warn("Erreur marquerRappelComplete :", e);
  }
}

/**
 * Supprime un rappel.
 */
export async function supprimerRappel(rappelId) {
  if (!rappelId) return;
  try {
    await deleteDoc(doc(db, 'rappels', rappelId));
  } catch (e) {
    console.warn("Erreur supprimerRappel :", e);
  }
}

/**
 * Vérifie et crée des rappels intelligents automatiques.
 * Appelé une fois par session dans MainLayout.
 */
export async function verifierEtCreerRappels(userId, username, coursActuel) {
  if (!userId) return;

  try {
    // Vérifier les rappels existants pour ne pas dupliquer
    const existingQ = query(
      collection(db, 'rappels'),
      where('id_utilisateur', '==', userId),
      where('complete', '==', false)
    );
    const existingSnap = await getDocs(existingQ);
    const existingTypes = [];
    existingSnap.forEach((d) => existingTypes.push(d.data().type));

    // Rappel de streak si pas déjà créé
    if (!existingTypes.includes('STREAK_DANGER')) {
      let message = `Continue ta série d'apprentissage, ${username || 'Champion'} ! Chaque jour compte. 🔥`;

      // Personnaliser via Gemini
      try {
        const prompt = `Génère un message de rappel motivant et court (max 20 mots) pour ${username || 'un étudiant'} qui doit continuer son apprentissage. Cours en cours : ${coursActuel || 'Développement Web'}. Réponds uniquement avec le message, sans guillemets.`;
        const geminiMessage = await callGemini(prompt);
        if (geminiMessage && geminiMessage.length > 5 && geminiMessage.length < 200) {
          message = geminiMessage.trim();
        }
      } catch (e) {
        // Utiliser le message par défaut
      }

      await creerRappel(userId, 'STREAK_DANGER', message, new Date());
    }
  } catch (e) {
    console.warn("Erreur verifierEtCreerRappels :", e);
  }
}
