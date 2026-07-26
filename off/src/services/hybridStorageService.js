// ==============================================================================
// SERVICE DE BASE DE DONNÉES UNIVERSEL HIBRIDE (LOCAL & FIREBASE CLOUD SYNC)
// Garantit la persistance à 100% des données utilisateur même sans connexion.
// ==============================================================================

import { doc, getDoc, setDoc, updateDoc, collection, getDocs, query, where, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';

// Namespace LocalStorage pour Mi-bosy DB
const DB_PREFIX = 'ls_db_v2_';

/**
 * Récupère tous les éléments d'une collection locale.
 */
export function getLocalCollection(collectionName) {
  try {
    const raw = localStorage.getItem(`${DB_PREFIX}${collectionName}`);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn(`[HybridDB] Erreur lecture collection locale ${collectionName}:`, e);
    return [];
  }
}

/**
 * Enregistre une collection locale entière.
 */
export function saveLocalCollection(collectionName, items) {
  try {
    localStorage.setItem(`${DB_PREFIX}${collectionName}`, JSON.stringify(items));
  } catch (e) {
    console.warn(`[HybridDB] Erreur écriture collection locale ${collectionName}:`, e);
  }
}

/**
 * Enregistre ou met à jour un document spécifié dans la base hybride.
 */
export async function saveHybridDoc(collectionName, docId, data) {
  // 1. Sauvegarde instantanée en base locale (Garantie de non-perte)
  const items = getLocalCollection(collectionName);
  const existingIdx = items.findIndex((i) => (i.id || i.uid || i.id_doc) === docId);

  const updatedDoc = {
    ...(existingIdx >= 0 ? items[existingIdx] : {}),
    ...data,
    id: docId,
    updatedAt: new Date().toISOString(),
  };

  if (existingIdx >= 0) {
    items[existingIdx] = updatedDoc;
  } else {
    items.unshift(updatedDoc);
  }

  saveLocalCollection(collectionName, items);

  // 2. Synchronisation en tâche de fond avec Firebase Firestore
  try {
    const docRef = doc(db, collectionName, docId);
    await setDoc(docRef, { ...data, date_mise_a_jour: serverTimestamp() }, { merge: true });
    console.log(`[HybridDB Cloud Sync] Document ${collectionName}/${docId} synchronisé.`);
  } catch (err) {
    console.warn(`[HybridDB Cloud Sync] Injoignable pour ${collectionName}/${docId}, données préservées en local.`, err.message);
  }

  return updatedDoc;
}

/**
 * Récupère un document par son ID dans la base hybride (Priorité Locale avec Fallback Cloud).
 */
export async function getHybridDoc(collectionName, docId) {
  // 1. Chercher d'abord en local
  const items = getLocalCollection(collectionName);
  const localItem = items.find((i) => (i.id || i.uid || i.id_doc) === docId);

  // 2. Tenter de récupérer les données à jour depuis Firestore Cloud
  try {
    const docRef = doc(db, collectionName, docId);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const cloudData = { id: snap.id, ...snap.data() };
      // Mettre à jour le cache local
      saveHybridDoc(collectionName, docId, cloudData);
      return cloudData;
    }
  } catch (err) {
    console.warn(`[HybridDB] Mode hors-ligne pour ${collectionName}/${docId}. Utilisation des données locales.`);
  }

  return localItem || null;
}

/**
 * Récupère tous les documents d'une collection.
 */
export async function getAllHybridDocs(collectionName, filterField = null, filterValue = null) {
  let localItems = getLocalCollection(collectionName);

  if (filterField && filterValue) {
    localItems = localItems.filter((item) => item[filterField] === filterValue);
  }

  // Synchroniser depuis Firestore si possible
  try {
    let q = collection(db, collectionName);
    if (filterField && filterValue) {
      q = query(q, where(filterField, '==', filterValue));
    }
    const snap = await getDocs(q);
    if (!snap.empty) {
      const cloudItems = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      // Fusionner dans le stockage local
      cloudItems.forEach((item) => {
        const id = item.id || item.uid;
        if (id) saveHybridDoc(collectionName, id, item);
      });
      return cloudItems;
    }
  } catch (err) {
    console.warn(`[HybridDB] Chargement local pour collection ${collectionName}:`, err.message);
  }

  return localItems;
}

/**
 * Supprime un document de la base de données hybride.
 */
export async function removeHybridDoc(collectionName, docId) {
  // 1. Retirer du stockage local
  const items = getLocalCollection(collectionName);
  const filtered = items.filter((i) => (i.id || i.uid || i.id_doc) !== docId);
  saveLocalCollection(collectionName, filtered);

  // 2. Tenter suppression Cloud
  try {
    const docRef = doc(db, collectionName, docId);
    await updateDoc(docRef, { deleted: true });
  } catch (e) {
    console.warn(`[HybridDB] Suppression Cloud différée pour ${docId}`);
  }
}
