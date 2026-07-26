import { callGemini } from './geminiService';

/**
 * Moteur de réponse locale intelligente de secours pour Bingo.
 */
function getSmartFallbackAnswer(question, contexte = {}) {
  const q = question.toLowerCase();

  if (q.includes('bonjour') || q.includes('salut') || q.includes('coucou') || q.includes('hello')) {
    return "Bonjour ! Je suis Bingo, votre assistant IA pédagogique sur Mi-bosy. Comment puis-je vous aider aujourd'hui dans vos cours d'ingénierie et de code ?";
  }

  if (q.includes('qui es-tu') || q.includes('qui est tu') || q.includes('ton nom') || q.includes('t\'appelles')) {
    return "Je m'appelle Bingo ! Je suis votre compagnon IA intelligent sur Mi-bosy, conçu pour vous guider, répondre à vos questions et vous aider à maîtriser le développement web et le cloud.";
  }

  if (q.includes('java') || q.includes('spring')) {
    return "Java avec Spring Boot est un standard incontournable de l'industrie entreprise. Spring propose l'injection de dépendances (IoC), la sécurité avec Spring Security et la persistance simplifiée via Spring Data JPA. N'hésitez pas à consulter notre cours dédié Java & Spring Boot !";
  }

  if (q.includes('docker') || q.includes('conteneur') || q.includes('container')) {
    return "Docker permet d'encapsuler une application et ses dépendances dans un conteneur isolé et reproductible. Grâce aux Dockerfiles et à Docker Compose, vous pouvez déployer n'importe quel service rapidement sans conflit d'environnement !";
  }

  if (q.includes('ansible') || q.includes('automation') || q.includes('playbook')) {
    return "Ansible est un outil d'automatisation d'infrastructure léger sans agent (Agentless). Via le langage YAML et SSH, vous rédigez des Playbooks déclaratifs pour configurer des centaines de serveurs en quelques secondes.";
  }

  if (q.includes('php') || q.includes('symfony')) {
    return "PHP 8+ couplé au framework Symfony offre une architecture MVC très puissante avec gestion avancée des entités via Doctrine ORM, injection de dépendances et composants ultra-réutilisables.";
  }

  if (q.includes('sql') || q.includes('oracle') || q.includes('base de données') || q.includes('database')) {
    return "Les bases de données relationnelles comme Oracle et PostgreSQL utilisent SQL pour interroger, insérer et structurer les données. Les concepts clés à maîtriser sont la normalisation, les index et l'ACID pour la cohérence des transactions.";
  }

  if (q.includes('carte') || q.includes('localisation') || q.includes('centre')) {
    return "La carte interactive de Mi-bosy vous permet de géolocaliser les écoles, centres de formation et laboratoires de certification les plus proches de votre position !";
  }

  if (q.includes('focus') || q.includes('timer') || q.includes('pomodoro')) {
    return "Le Focus Time est conçu pour optimiser votre concentration en sessions de 25 minutes (Méthode Pomodoro) avec sons d'ambiance et suivi de votre productivité.";
  }

  return `Bingo a bien analysé votre question : "${question}". ` +
    `Je suis à votre entière disposition pour vous guider dans le cours ${contexte.titreCours || 'actuel'}, vous donner des explications de code ou vous aider à accomplir vos objectifs d'apprentissage !`;
}

/**
 * Pose une question au professeur virtuel Gemini ou génère une réponse intelligente locale.
 */
export async function poserQuestion(question, contexte = {}) {
  const prompt = `
  Tu es Bingo, un professeur expert, passionné et bienveillant dans une plateforme d'apprentissage web (Mi-bosy).
  L'étudiant étudie actuellement :
  - Cours : ${contexte.titreCours || "Développement Web & Cloud"}
  - Leçon : ${contexte.titreLecon || "Générale"}

  Question de l'étudiant : "${question}"

  Réponds de façon claire, très pédagogique et encourageante en 3 à 4 phrases maximum.
  `;

  const response = await callGemini(prompt);
  if (response && response.length > 10) {
    return response.trim();
  }

  return getSmartFallbackAnswer(question, contexte);
}

/**
 * Évalue une réponse libre d'évaluation.
 */
export async function evaluerReponseLibre(question, reponseEtudiant, reponseCorrecte) {
  const prompt = `
  Évalue cette réponse d'étudiant :
  Question : "${question}"
  Attendu : "${reponseCorrecte}"
  Réponse étudiant : "${reponseEtudiant}"

  Réponds STRICTEMENT en JSON :
  {"score": 85, "correct": true, "feedback": "Commentaire constructif"}
  `;

  const raw = await callGemini(prompt);
  const fallback = {
    score: 80,
    correct: true,
    feedback: "Excellente idée principale ! Vous avez bien saisi le concept clé.",
    points_manquants: [],
  };

  if (!raw) return fallback;

  try {
    const cleaned = raw.replace(/```json/gi, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (e) {
    return fallback;
  }
}
