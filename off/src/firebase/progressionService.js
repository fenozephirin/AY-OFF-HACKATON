import { markLessonComplete, getEnrolledCourses } from '../services/apiService';
import { saveHybridDoc, getHybridDoc, getAllHybridDocs } from '../services/hybridStorageService';

/**
 * Initialise le document de progression d'un cours pour un utilisateur s'il n'existe pas.
 */
export async function initProgression(id_utilisateur, id_cours) {
  if (!id_utilisateur || !id_cours) return null;
  const docId = `${id_utilisateur}_${id_cours}`;

  try {
    const existing = await getHybridDoc('PROGRESSION_COURS', docId);
    if (existing) return existing;

    const initialData = {
      id: docId,
      id_utilisateur,
      id_cours,
      pourcentage: 0,
      lecons_completees: [],
      date_debut: new Date().toISOString(),
      date_dernier_acces: new Date().toISOString(),
    };
    await saveHybridDoc('PROGRESSION_COURS', docId, initialData);
    return initialData;
  } catch (error) {
    console.error("Erreur initProgression :", error);
    return null;
  }
}

/**
 * Met à jour le pourcentage de progression d'un cours.
 */
export async function updateProgression(id_utilisateur, id_cours, pourcentage) {
  if (!id_utilisateur || !id_cours) return;
  const docId = `${id_utilisateur}_${id_cours}`;
  await saveHybridDoc('PROGRESSION_COURS', docId, {
    id_utilisateur,
    id_cours,
    pourcentage,
    date_dernier_acces: new Date().toISOString(),
  });
}

/**
 * Marque une leçon comme complétée et met à jour l'historique et le pourcentage global.
 */
export async function completeLecon(id_utilisateur, id_cours, id_lecon, totalLecons = 5, temps_passe_secondes = 0) {
  if (!id_utilisateur || !id_cours || !id_lecon) return;

  const progDocId = `${id_utilisateur}_${id_cours}`;

  try {
    // 1. Sauvegarder dans la base hybride locale
    const existingProg = (await getHybridDoc('PROGRESSION_COURS', progDocId)) || { lecons_completees: [] };
    const leconsCompletees = Array.isArray(existingProg.lecons_completees) ? [...existingProg.lecons_completees] : [];

    if (!leconsCompletees.includes(id_lecon)) {
      leconsCompletees.push(id_lecon);
    }

    const pourcentage = Math.min(100, Math.round((leconsCompletees.length / totalLecons) * 100));

    // 2. Envoyer à l'API MySQL avec la progression calculée
    try {
      await markLessonComplete(id_lecon, id_cours, pourcentage);
    } catch (e) {
      console.warn("Mise à jour progression MySQL différée :", e.message);
    }

    const updatedData = {
      id: progDocId,
      id_utilisateur,
      id_cours,
      lecons_completees: leconsCompletees,
      pourcentage,
      date_dernier_acces: new Date().toISOString(),
    };

    await saveHybridDoc('PROGRESSION_COURS', progDocId, updatedData);

    // Historique leçon
    const histDocId = `${id_utilisateur}_${id_lecon}`;
    await saveHybridDoc('HISTORIQUE_LECON', histDocId, {
      id: histDocId,
      id_utilisateur,
      id_cours,
      id_lecon,
      temps_passe_secondes,
      date_completion: new Date().toISOString(),
    });

    return { leconsCompletees, pourcentage };
  } catch (error) {
    console.error("Erreur completeLecon :", error);
    return null;
  }
}

/**
 * Enregistre le résultat d'une évaluation ou d'un exercice.
 */
export async function saveResultatEval(id_utilisateur, id_evaluation, score, reponses) {
  if (!id_utilisateur || !id_evaluation) return;
  const docId = `${id_utilisateur}_${id_evaluation}_${Date.now()}`;
  return await saveHybridDoc('RESULTAT_EVAL_EXO', docId, {
    id: docId,
    id_utilisateur,
    id_evaluation,
    score,
    reponses,
    date_passage: new Date().toISOString(),
  });
}

/**
 * Récupère toutes les progressions de cours pour un utilisateur.
 */
export async function getProgressionUtilisateur(id_utilisateur) {
  if (!id_utilisateur) return [];
  try {
    const localProgs = await getAllHybridDocs('PROGRESSION_COURS', 'id_utilisateur', id_utilisateur);
    if (localProgs && localProgs.length > 0) return localProgs;

    const enrolled = await getEnrolledCourses();
    if (enrolled && enrolled.length > 0) {
      return enrolled.map(e => ({
        id_utilisateur,
        id_cours: e.id_cours,
        pourcentage: e.progression || 0,
        lecons_completees: [],
      }));
    }
  } catch (error) {
    console.error("Erreur getProgressionUtilisateur :", error);
  }
  return [];
}
