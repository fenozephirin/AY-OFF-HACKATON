// ==============================================================================
// SERVICE GEMINI IA — LEARN SPHERE (AVEC GESTION DYNAMIQUE DE CLÉ ET FALLBACK)
// ==============================================================================

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export function getGeminiApiKey() {
  return (
    localStorage.getItem('gemini_api_key') ||
    import.meta.env.VITE_GEMINI_API_KEY ||
    DEFAULT_KEY
  );
}

export function setGeminiApiKey(key) {
  if (key && key.trim()) {
    localStorage.setItem('gemini_api_key', key.trim());
  }
}

// URLs des modèles Gemini
const GEMINI_MODELS = [
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent"
];

/**
 * Effectue un appel générique à l'API Gemini avec tentative multi-modèles.
 */
export async function callGemini(prompt) {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    console.warn("[Bingo IA] Aucune clé API définie, activation du moteur local.");
    return null;
  }

  for (const baseUrl of GEMINI_MODELS) {
    try {
      const response = await fetch(`${baseUrl}?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const textResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (textResponse) return textResponse.trim();
      } else {
        console.warn(`[Bingo IA] HTTP ${response.status} sur ${baseUrl}`);
      }
    } catch (error) {
      console.warn(`[Bingo IA] Erreur appel (${baseUrl}) :`, error.message);
    }
  }

  return null;
}

/**
 * Nettoie et extrait un objet JSON depuis la chaîne retournée par l'IA.
 */
function cleanAndParseJSON(rawText, fallbackObj) {
  if (!rawText) return fallbackObj;
  try {
    const cleaned = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (e) {
    console.warn("Parsing JSON Gemini impossible, utilisation du fallback :", e);
    return fallbackObj;
  }
}

/**
 * A) Analyse des points forts et axes d'amélioration d'un étudiant.
 */
export async function analyserPointsForts(donneesUtilisateur) {
  const prompt = `Tu es un expert en pédagogie informatique. Voici les statistiques d'apprentissage d'un étudiant : ${JSON.stringify(donneesUtilisateur)}.
  Analyse ses points forts et ses axes d'amélioration. Réponds STRICTEMENT en JSON valide avec ce format exact :
  {
    "points_forts": [
      {"competence": "Nom compétence", "score": 85, "description": "Explication du point fort"}
    ],
    "axes_amelioration": [
      {"competence": "Nom compétence", "score": 45, "conseil": "Conseil pratique pour progresser"}
    ],
    "resume_global": "Un paragraphe d'encouragement global."
  }`;

  const raw = await callGemini(prompt);
  const fallback = {
    points_forts: [
      { competence: "Bases de Données SQL & Oracle", score: 88, description: "Excellente maîtrise des jointures, requêtes complexes et modélisation relationnelle." },
      { competence: "Conteneurisation Docker", score: 82, description: "Bonne isolation des services et gestion optimisée des volumes." }
    ],
    axes_amelioration: [
      { competence: "Spring Security & JWT", score: 55, conseil: "Approfondissez les filtres de sécurité et le jeton d'accès stateless." },
      { competence: "Automation Ansible", score: 48, conseil: "Pratiquez la gestion des secrets sensibles avec Ansible Vault." }
    ],
    resume_global: "Superbe progression ! Vos compétences back-end et infrastructure sont solides. En renforçant la sécurité Spring et le déploiement automatisé, vous atteindrez un niveau Expert Fullstack DevOps !"
  };

  return cleanAndParseJSON(raw, fallback);
}

/**
 * B) Génération de suggestions de cours prioritaires.
 */
export async function genererSuggestionsCours(historique, pointsFaibles) {
  const prompt = `Basé sur l'historique : ${JSON.stringify(historique)} et les axes d'amélioration : ${JSON.stringify(pointsFaibles)}, suggère 3 cours prioritaires.
  Réponds STRICTEMENT en JSON :
  {
    "suggestions": [
      {"id_cours": "java-springboot", "id_lecon": "java-lecon-5", "raison": "Sécurité JWT et Spring Boot", "priorite": "Haute"},
      {"id_cours": "ansible", "id_lecon": "ansible-lecon-5", "raison": "Chiffrement et Ansible Vault", "priorite": "Moyenne"},
      {"id_cours": "docker-kubernetes", "id_lecon": "docker-lecon-4", "raison": "Orchestration Kubernetes", "priorite": "Haute"}
    ]
  }`;

  const raw = await callGemini(prompt);
  const fallback = {
    suggestions: [
      { id_cours: "java-springboot", id_lecon: "java-lecon-5", raison: "Maîtriser l'authentification REST avec JWT & Spring Security", priorite: "Haute" },
      { id_cours: "ansible", id_lecon: "ansible-lecon-5", raison: "Sécuriser vos identifiants d'infrastructure avec Ansible Vault", priorite: "Moyenne" },
      { id_cours: "docker-kubernetes", id_lecon: "docker-lecon-4", raison: "Déployer des pods résilients sur un cluster Kubernetes", priorite: "Haute" }
    ]
  };

  return cleanAndParseJSON(raw, fallback);
}

/**
 * C) Génération d'un mini-projet intégrateur.
 */
export async function genererMiniProjet(coursTermines) {
  const prompt = `L'étudiant a validé ces compétences : ${JSON.stringify(coursTermines)}.
  Propose un mini-projet intégrateur complet.
  Réponds STRICTEMENT en JSON :
  {
    "titre": "Nom du Projet",
    "description": "Description du projet",
    "etapes": ["Étape 1", "Étape 2", "Étape 3"],
    "technologies": ["Spring Boot", "Docker", "PostgreSQL"],
    "difficulte": "Intermédiaire",
    "duree_estimee": "4 heures"
  }`;

  const raw = await callGemini(prompt);
  const fallback = {
    titre: "Plateforme Microservices & Déploiement Cloud",
    description: "Développez une API REST en Spring Boot & PostgreSQL, packagée avec Docker et déployée automatiquement via Ansible.",
    etapes: [
      "Modéliser la base de données SQL et créer la couche d'accès JPA/Hibernate",
      "Sécuriser les endpoints REST avec JWT et Spring Security",
      "Rédiger le Dockerfile multi-stage et le compose d'environnement",
      "Écrire un playbook Ansible pour automatiser le déploiement sur serveur distant"
    ],
    technologies: ["Java Spring Boot", "Docker", "Ansible", "Oracle / PostgreSQL"],
    difficulte: "Intermédiaire",
    duree_estimee: "4 heures"
  };

  return cleanAndParseJSON(raw, fallback);
}

/**
 * D) Message motivant court.
 */
export async function genererMessageMotivant(username, streak) {
  const prompt = `Message motivant très court (max 15 mots) pour ${username} (${streak} jours d'apprentissage consécutifs).`;
  const raw = await callGemini(prompt);
  if (raw && raw.length < 120) return raw.trim().replace(/^["']|["']$/g, '');
  return `Félicitations ${username} ! Vos ${streak} jours de régularité font toute la différence. Continuez ainsi ! 🚀`;
}

/**
 * E) Résumé de leçon.
 */
export async function genererResumeCours(contenuLecon) {
  const prompt = `Résume cette leçon en points clés : ${contenuLecon}. Réponds STRICTEMENT en JSON.`;
  const raw = await callGemini(prompt);
  const fallback = {
    points_cles: [
      "Comprendre la séparation des responsabilités architecturales",
      "Configurer les environnements de production sécurisés",
      "Automatiser les tests et la validation de déploiement"
    ],
    mot_cle: "Architecture & DevOps"
  };

  return cleanAndParseJSON(raw, fallback);
}
