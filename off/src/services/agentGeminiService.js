import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import { callGemini } from './geminiService';
import { saveObjectif } from '../firebase/dashboardService';

/**
 * A) SYSTÈME DE COMPRÉHENSION DES INTENTIONS VIA GEMINI
 */
export async function comprendreIntention(texteVocal, contexte = {}) {
  const prompt = `
  Tu es un assistant IA intégré dans une plateforme d'apprentissage web (Mi-bosy).
  L'utilisateur a dit oralement : "${texteVocal}"

  Contexte actuel de l'utilisateur : ${JSON.stringify(contexte)}

  Identifie l'intention exacte et réponds STRICTEMENT en JSON valide avec cette structure exacte sans texte autour :
  {
    "intention": "NAVIGUER_COURS", // une de ces valeurs : "NAVIGUER_COURS", "AJOUTER_OBJECTIF", "VOIR_PROGRESSION", "LANCER_QUIZ", "VOIR_ANALYSE", "RECHERCHER_CENTRE", "VOIR_HISTORIQUE", "POSER_QUESTION", "FOCUS_TIME", "REPETER_LECON", "INCONNUE"
    "parametres": {
      "id_cours": "java-springboot", // ou ansible, docker-kubernetes, php-symfony, oracle-sqlserver ou null
      "id_lecon": "java-lecon-1", // ou null
      "objectif_texte": null,
      "question": null,
      "duree_focus": 25
    },
    "reponse_vocale": "Que dois-je dire oralement à l'utilisateur",
    "necessite_confirmation": false,
    "action_dangereuse": false
  }`;

  const raw = await callGemini(prompt);
  if (!raw) {
    return getFallbackIntention(texteVocal);
  }

  try {
    const cleaned = raw.replace(/```json/gi, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    parsed.texteOriginal = texteVocal;
    return parsed;
  } catch (e) {
    console.warn("Erreur parsing JSON de l'intention agent Gemini :", e);
    return getFallbackIntention(texteVocal);
  }
}

/**
 * Fallback heuristique si Gemini n'est pas disponible.
 */
function getFallbackIntention(texte) {
  const t = texte.toLowerCase();

  if (t.includes('carte') || t.includes('centre') || t.includes('formation') || t.includes('école') || t.includes('université') || t.includes('géolocalisation') || t.includes('itinéraire')) {
    return {
      intention: 'RECHERCHER_CENTRE',
      parametres: {},
      reponse_vocale: "Ouverture de la carte interactive des centres de formation à proximité.",
      necessite_confirmation: false,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  if (t.includes('dashboard') || t.includes('progression') || t.includes('stat')) {
    return {
      intention: 'VOIR_PROGRESSION',
      parametres: {},
      reponse_vocale: "Je vous emmène vers votre tableau de bord de progression.",
      necessite_confirmation: false,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  if (t.includes('analyse') || t.includes('compétence') || t.includes('niveau')) {
    return {
      intention: 'VOIR_ANALYSE',
      parametres: {},
      reponse_vocale: "Affichage de votre analyse de compétences par l'IA.",
      necessite_confirmation: false,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  if (t.includes('historique') || t.includes('journal') || t.includes('activités')) {
    return {
      intention: 'VOIR_HISTORIQUE',
      parametres: {},
      reponse_vocale: "Ouverture de votre historique d'apprentissage.",
      necessite_confirmation: false,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  if (t.includes('cours') || t.includes('catalogue')) {
    return {
      intention: 'NAVIGUER_COURS',
      parametres: { id_cours: null, id_lecon: null },
      reponse_vocale: "Voici le catalogue des cours disponibles.",
      necessite_confirmation: false,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  if (t.includes('objectif') || t.includes('ajouter')) {
    return {
      intention: 'AJOUTER_OBJECTIF',
      parametres: { objectif_texte: texte },
      reponse_vocale: `Souhaitez-vous ajouter cet objectif : "${texte}" ?`,
      necessite_confirmation: true,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  if (t.includes('theme') || t.includes('sombre') || t.includes('clair') || t.includes('nuit') || t.includes('jour')) {
    return {
      intention: 'CHANGER_THEME',
      parametres: {},
      reponse_vocale: "Basculement du thème visuel effectué.",
      necessite_confirmation: false,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  if (t.includes('profil') || t.includes('compte') || t.includes('avatar')) {
    return {
      intention: 'VOIR_PROFIL',
      parametres: {},
      reponse_vocale: "Affichage de votre profil utilisateur.",
      necessite_confirmation: false,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  if (t.includes('paramètre') || t.includes('réglage') || t.includes('option')) {
    return {
      intention: 'VOIR_PARAMETRES',
      parametres: {},
      reponse_vocale: "Ouverture des paramètres de votre compte.",
      necessite_confirmation: false,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  if (t.includes('message') || t.includes('discussion') || t.includes('chat') || t.includes('camarade')) {
    return {
      intention: 'VOIR_MESSAGES',
      parametres: {},
      reponse_vocale: "Ouverture de votre espace de messagerie.",
      necessite_confirmation: false,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  if (t.includes('projet') || t.includes('mini-projet') || t.includes('TP')) {
    return {
      intention: 'VOIR_MINI_PROJET',
      parametres: {},
      reponse_vocale: "Ouverture du laboratoire de mini-projets intégrateurs.",
      necessite_confirmation: false,
      action_dangereuse: false,
      texteOriginal: texte,
    };
  }

  return {
    intention: 'INCONNUE',
    parametres: { question: texte },
    reponse_vocale: "Bingo a bien reçu votre demande. Je reste à votre service pour exécuter vos commandes ou vous guider !",
    necessite_confirmation: false,
    action_dangereuse: false,
    texteOriginal: texte,
  };
}

/**
 * B) EXÉCUTEUR D'ACTIONS DISPONIBLES
 */
export const actionsDisponibles = {
  NAVIGUER_COURS: (params, { navigate }) => {
    if (params.id_cours && params.id_lecon) {
      navigate(`/cours/${params.id_cours}/lecon/${params.id_lecon}`);
    } else if (params.id_cours) {
      navigate(`/cours/${params.id_cours}`);
    } else {
      navigate('/cours');
    }
  },

  AJOUTER_OBJECTIF: async (params, { userId }) => {
    if (params.objectif_texte && userId) {
      await saveObjectif(userId, params.objectif_texte);
    }
  },

  VOIR_PROGRESSION: (_, { navigate }) => {
    navigate('/dashboard');
  },

  LANCER_QUIZ: (params, { navigate }) => {
    if (params.id_cours && params.id_lecon) {
      navigate(`/cours/${params.id_cours}/lecon/${params.id_lecon}`);
    } else {
      navigate('/cours');
    }
  },

  VOIR_ANALYSE: (_, { navigate }) => {
    navigate('/analyse');
  },

  RECHERCHER_CENTRE: (_, { navigate }) => {
    navigate('/carte');
  },

  VOIR_HISTORIQUE: (_, { navigate }) => {
    navigate('/historique');
  },

  VOIR_PROFIL: (_, { navigate }) => {
    navigate('/profil');
  },

  VOIR_PARAMETRES: (_, { navigate }) => {
    navigate('/parametres');
  },

  VOIR_MESSAGES: (_, { navigate }) => {
    navigate('/messagerie');
  },

  VOIR_MINI_PROJET: (_, { navigate }) => {
    navigate('/espace');
  },

  VOIR_ESPACE: (_, { navigate }) => {
    navigate('/espace');
  },

  CHANGER_THEME: (_, { toggleTheme }) => {
    if (toggleTheme) toggleTheme();
  },

  POSER_QUESTION: async (params, { setLastAnswer }) => {
    if (params.question && setLastAnswer) {
      setLastAnswer(`Voici ce que Bingo a trouvé : ${params.question}`);
    }
  },

  FOCUS_TIME: (params, { startFocus }) => {
    if (startFocus) {
      startFocus(params.duree_focus || 25);
    }
  },

  REPETER_LECON: (params, { navigate }) => {
    if (params.id_cours && params.id_lecon) {
      navigate(`/cours/${params.id_cours}/lecon/${params.id_lecon}`);
    }
  },

  INCONNUE: () => {},
};

/**
 * C) ORCHESTRATEUR PRINCIPAL D'EXÉCUTION DE COMMANDE
 */
export async function executerCommande(texteVocal, contexte, callbacks = {}) {
  // 1. Comprendre l'intention via Gemini
  const intention = await comprendreIntention(texteVocal, contexte);

  const actionFn = async () => {
    const handler = actionsDisponibles[intention.intention] || actionsDisponibles.INCONNUE;
    await handler(intention.parametres, callbacks);

    // Dites la réponse vocalement
    if (callbacks.speak && intention.reponse_vocale) {
      callbacks.speak(intention.reponse_vocale);
    }

    // Traçabilité Firestore
    if (contexte.userId) {
      await loggerActionIA(intention, contexte.userId, true);
    }
  };

  // 2. Action dangereuse ou nécessitant confirmation
  if (intention.necessite_confirmation || intention.action_dangereuse) {
    if (callbacks.demanderConfirmation) {
      callbacks.demanderConfirmation(intention.reponse_vocale, actionFn);
      if (callbacks.speak) {
        callbacks.speak(`${intention.reponse_vocale} Merci de confirmer.`);
      }
      return intention;
    }
  }

  // 3. Exécution directe
  await actionFn();
  return intention;
}

/**
 * D) LOGGER D'ACTIONS FIRESTORE (COLLECTION "actions_ia")
 */
export async function loggerActionIA(intention, userId, confirme = true) {
  if (!userId) return;
  try {
    await addDoc(collection(db, 'actions_ia'), {
      id_utilisateur: userId,
      commande_vocale_texte: intention.texteOriginal || "Commande vocale",
      action_type: intention.intention || "INCONNUE",
      donnee_cible: JSON.stringify(intention.parametres || {}),
      necessite_confirmation: !!intention.necessite_confirmation,
      confirmee_par_user: confirme,
      notification_email_envoyee: false,
      date_action: serverTimestamp(),
    });
  } catch (error) {
    console.warn("Erreur traçabilité loggerActionIA Firestore :", error);
  }
}
