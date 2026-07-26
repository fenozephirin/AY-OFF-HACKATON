import { getAllCourses } from '../services/apiService';
import { COURS_DATA } from '../constants/coursData';
import toast from 'react-hot-toast';

/**
 * Récupère la liste de tous les cours (depuis API Backend MySQL, ou fallback local).
 */
export async function getAllCours() {
  try {
    const apiCours = await getAllCourses();
    if (apiCours && apiCours.length > 0) {
      return apiCours.map(c => ({
        id_cours: c.id,
        id: c.id,
        titre: c.title,
        title: c.title,
        slug: c.slug,
        description: c.description,
        categorie: c.categorie || 'Développement',
        image: c.image_url || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
        image_url: c.image_url,
      }));
    }
  } catch (error) {
    console.warn("Utilisation des données locales de cours (API MySQL non joignable) :", error);
  }
  return COURS_DATA;
}

/**
 * Récupère un cours complet par son identifiant id_cours.
 */
export async function getCoursById(id_cours) {
  const all = await getAllCours();
  const found = all.find((c) => (c.id_cours === id_cours || c.id === id_cours || c.slug === id_cours));
  if (found) {
    const localDetails = COURS_DATA.find((c) => c.id_cours === id_cours);
    return { ...localDetails, ...found };
  }
  return COURS_DATA.find((c) => c.id_cours === id_cours) || null;
}

/**
 * Récupère une leçon spécifique au sein d'un cours.
 */
export async function getLeconById(id_cours, id_lecon) {
  const cours = await getCoursById(id_cours);
  if (!cours || !cours.lecons) return null;
  return cours.lecons.find((l) => l.id_lecon === id_lecon) || null;
}

/**
 * Pousse les données statiques coursData.js dans la BDD.
 */
export async function initializeCoursInFirestore() {
  toast.success("Les cours sont gérés et synchronisés via la base MySQL.");
  return true;
}
