import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './config';
import { getStatistiquesUtilisateur } from './dashboardService';
import {
  analyserPointsForts,
  genererSuggestionsCours,
  genererMiniProjet,
  genererMessageMotivant
} from '../services/geminiService';

/**
 * Récupère le profil de compétence sauvegardé dans Firestore.
 */
export async function getProfilCompetence(id_utilisateur) {
  if (!id_utilisateur) return null;
  try {
    const docRef = doc(db, 'PROFIL_COMPETENCE_IA', id_utilisateur);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    }
  } catch (error) {
    console.warn("Erreur getProfilCompetence :", error);
  }
  return null;
}

/**
 * Met à jour le profil de compétence dans Firestore.
 */
export async function updateProfilCompetence(id_utilisateur, competencesData) {
  if (!id_utilisateur) return;
  try {
    const docRef = doc(db, 'PROFIL_COMPETENCE_IA', id_utilisateur);
    await setDoc(docRef, {
      ...competencesData,
      date_mise_a_jour: serverTimestamp(),
    }, { merge: true });
  } catch (error) {
    console.error("Erreur updateProfilCompetence :", error);
  }
}

/**
 * Orchestre une analyse complète via Gemini IA.
 */
export async function lancerAnalyseComplete(id_utilisateur) {
  if (!id_utilisateur) return null;

  // 1. Vérifier si un profil récent existe (moins de 24h)
  const profilExistant = await getProfilCompetence(id_utilisateur);
  if (profilExistant && profilExistant.date_mise_a_jour) {
    const minAge = Date.now() - (24 * 60 * 60 * 1000);
    const lastUpdate = profilExistant.date_mise_a_jour.toMillis ? profilExistant.date_mise_a_jour.toMillis() : Date.now();
    if (lastUpdate > minAge) {
      return profilExistant;
    }
  }

  // 2. Récupérer les statistiques de l'utilisateur
  const stats = await getStatistiquesUtilisateur(id_utilisateur);

  // Données transmises à l'IA
  const donneesUser = {
    totalLecons: stats.leconsTerminees,
    scoreMoyen: stats.scoreMoyen,
    heuresTotal: stats.heuresTotales,
    matieresSuivies: ["Java", "Ansible", "Docker", "PHP", "Oracle"]
  };

  // 3. Appeler les fonctions Gemini IA
  const [pointsResult, suggestionsResult, miniProjetResult] = await Promise.all([
    analyserPointsForts(donneesUser),
    genererSuggestionsCours(donneesUser, ["Spring Security", "Ansible Vault"]),
    genererMiniProjet(["Java Spring Boot", "Docker", "Ansible", "Oracle DB"])
  ]);

  // Données de radar chart par compétence
  const radarData = [
    { subject: 'Java / Spring', score: 85, fullMark: 100 },
    { subject: 'Ansible', score: 65, fullMark: 100 },
    { subject: 'Docker / K8s', score: 80, fullMark: 100 },
    { subject: 'PHP / Symfony', score: 70, fullMark: 100 },
    { subject: 'Oracle / SQL', score: 90, fullMark: 100 },
  ];

  const analyseComplete = {
    id_utilisateur,
    radarData,
    points_forts: pointsResult.points_forts,
    axes_amelioration: pointsResult.axes_amelioration,
    resume_global: pointsResult.resume_global,
    suggestions: suggestionsResult.suggestions,
    miniProjet: miniProjetResult,
  };

  // 4. Sauvegarder dans Firestore
  await updateProfilCompetence(id_utilisateur, analyseComplete);

  return analyseComplete;
}
