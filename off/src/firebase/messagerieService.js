import {
  collection, addDoc, query, where, orderBy, onSnapshot,
  getDocs, doc, updateDoc, serverTimestamp
} from 'firebase/firestore';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from './config';

/**
 * Envoie un message entre deux utilisateurs.
 */
export async function envoyerMessage(expediteurId, destinataireId, contenu, coursId = null, projetId = null) {
  if (!expediteurId || !destinataireId || !contenu) return null;

  try {
    const docRef = await addDoc(collection(db, 'messages'), {
      id_expediteur: expediteurId,
      id_destinataire: destinataireId,
      id_cours: coursId,
      id_projet: projetId,
      contenu,
      date_envoi: serverTimestamp(),
      lu: false,
    });
    return docRef.id;
  } catch (e) {
    console.error("Erreur envoyerMessage :", e);
    return null;
  }
}

export async function envoyerMessageFichier(expediteurId, destinataireId, file, coursId = null, projetId = null) {
  if (!expediteurId || !destinataireId || !file) return null;

  try {
    const filePath = `messages/${expediteurId}_${destinataireId}/${Date.now()}_${file.name}`;
    const storageReference = storageRef(storage, filePath);
    await uploadBytes(storageReference, file);
    const fileUrl = await getDownloadURL(storageReference);

    const messageData = {
      id_expediteur: expediteurId,
      id_destinataire: destinataireId,
      id_cours: coursId,
      id_projet: projetId,
      contenu: '',
      file_url: fileUrl,
      file_name: file.name,
      file_type: file.type || 'application/octet-stream',
      file_size: file.size || 0,
      date_envoi: serverTimestamp(),
      lu: false,
    };

    const docRef = await addDoc(collection(db, 'messages'), messageData);
    return { id: docRef.id, ...messageData };
  } catch (e) {
    console.error("Erreur envoyerMessageFichier :", e);
    return null;
  }
}

/**
 * Écoute en temps réel la conversation entre deux utilisateurs.
 */
export function getConversation(userId1, userId2, callback) {
  const q1 = query(
    collection(db, 'messages'),
    where('id_expediteur', '==', userId1),
    where('id_destinataire', '==', userId2),
    orderBy('date_envoi', 'asc')
  );
  const q2 = query(
    collection(db, 'messages'),
    where('id_expediteur', '==', userId2),
    where('id_destinataire', '==', userId1),
    orderBy('date_envoi', 'asc')
  );

  const buildMessages = (snapshot) => {
    const results = [];
    snapshot.forEach((docSnap) => {
      results.push({ id: docSnap.id, ...docSnap.data() });
    });
    return results;
  };

  const emitMergedMessages = (snap1, snap2) => {
    const allMessages = [...buildMessages(snap1), ...buildMessages(snap2)];
    allMessages.sort((a, b) => (a.date_envoi?.seconds || 0) - (b.date_envoi?.seconds || 0));
    callback(allMessages);
  };

  let lastSnap1 = null;
  let lastSnap2 = null;

  const unsub1 = onSnapshot(q1, (snapshot) => {
    lastSnap1 = snapshot;
    if (lastSnap2) emitMergedMessages(lastSnap1, lastSnap2);
  });
  const unsub2 = onSnapshot(q2, (snapshot) => {
    lastSnap2 = snapshot;
    if (lastSnap1) emitMergedMessages(lastSnap1, lastSnap2);
  });

  return () => {
    unsub1();
    unsub2();
  };
}

/**
 * Marque un message comme lu.
 */
export async function marquerCommeLu(messageId) {
  if (!messageId) return;
  try {
    await updateDoc(doc(db, 'messages', messageId), { lu: true });
  } catch (e) {
    console.warn("Erreur marquerCommeLu :", e);
  }
}

/**
 * Récupère le nombre de messages non lus d'un utilisateur.
 */
export async function getNombreMessagesNonLus(userId) {
  if (!userId) return 0;
  try {
    const q = query(
      collection(db, 'messages'),
      where('id_destinataire', '==', userId),
      where('lu', '==', false)
    );
    const snap = await getDocs(q);
    return snap.size;
  } catch (e) {
    console.warn("Erreur getNombreMessagesNonLus :", e);
    return 0;
  }
}

/**
 * Récupère la liste des conversations d'un utilisateur (dernier message par interlocuteur).
 */
export async function getListeConversations(userId) {
  if (!userId) return [];
  try {
    // Récupérer tous les messages où l'utilisateur est expéditeur ou destinataire
    const q1 = query(collection(db, 'messages'), where('id_expediteur', '==', userId));
    const q2 = query(collection(db, 'messages'), where('id_destinataire', '==', userId));

    const [snap1, snap2] = await Promise.all([getDocs(q1), getDocs(q2)]);

    const allMessages = [];
    snap1.forEach((d) => allMessages.push({ id: d.id, ...d.data() }));
    snap2.forEach((d) => allMessages.push({ id: d.id, ...d.data() }));

    // Grouper par interlocuteur et prendre le dernier message
    const conversationsMap = {};
    allMessages.forEach((msg) => {
      const otherId = msg.id_expediteur === userId ? msg.id_destinataire : msg.id_expediteur;
      const timestamp = msg.date_envoi?.seconds || 0;

      if (!conversationsMap[otherId] || timestamp > (conversationsMap[otherId].lastTimestamp || 0)) {
        conversationsMap[otherId] = {
          interlocuteurId: otherId,
          lastMessage: msg.contenu,
          lastTimestamp: timestamp,
          lu: msg.id_destinataire === userId ? msg.lu : true,
        };
      }
    });

    return Object.values(conversationsMap).sort((a, b) => b.lastTimestamp - a.lastTimestamp);
  } catch (e) {
    console.warn("Erreur getListeConversations :", e);
    return [];
  }
}
