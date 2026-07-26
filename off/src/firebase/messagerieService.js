import {
  collection, addDoc, query, where, orderBy, onSnapshot,
  getDocs, doc, updateDoc, serverTimestamp, or
} from 'firebase/firestore';
import { db } from './config';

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

/**
 * Écoute en temps réel la conversation entre deux utilisateurs.
 */
export function getConversation(userId1, userId2, callback) {
  // On écoute les messages envoyés par l'un à l'autre et inversement
  const q = query(
    collection(db, 'messages'),
    where('id_expediteur', 'in', [userId1, userId2]),
    orderBy('date_envoi', 'asc')
  );

  return onSnapshot(q, (snapshot) => {
    const messages = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      // Filtrer pour ne garder que les messages de cette conversation
      if (
        (data.id_expediteur === userId1 && data.id_destinataire === userId2) ||
        (data.id_expediteur === userId2 && data.id_destinataire === userId1)
      ) {
        messages.push({ id: docSnap.id, ...data });
      }
    });
    callback(messages);
  });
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
