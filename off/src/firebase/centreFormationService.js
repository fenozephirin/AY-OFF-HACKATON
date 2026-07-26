import {
  collection, getDocs, doc, getDoc, setDoc, query, where
} from 'firebase/firestore';
import { db } from './config';
import * as turf from '@turf/turf';

/**
 * Données de test réalistes pour les centres de formation à Madagascar
 */
const CENTRES_TEST_MADAGASCAR = [
  {
    id_centre: "eni-fianarantsoa",
    nom: "ENI — École Nationale d'Informatique",
    adresse: "Tanambao, Fianarantsoa, Madagascar",
    latitude: -21.4530,
    longitude: 47.0856,
    description: "Grande école publique d'excellence formant des ingénieurs et chercheurs en informatique, génie logiciel et réseaux.",
    batiment_3d_model_url: null,
    type: "École",
    telephone: "+261 34 05 123 45",
    email: "contact@eni.mg",
    site_web: "https://eni.mg",
    formations: ["Java & Spring Boot", "Docker / Kubernetes", "Bases de Données Oracle", "DevOps"],
    horaires: "Lun-Ven 7h30 - 17h00",
    image_url: "https://images.unsplash.com/photo-1562774053-701939374585?w=500"
  },
  {
    id_centre: "ispm-antananarivo",
    nom: "ISPM — Institut Supérieur Polytechnique de Madagascar",
    adresse: "Ambatomaro, Antananarivo 101, Madagascar",
    latitude: -18.9056,
    longitude: 47.5512,
    description: "Pionnier de l'enseignement supérieur privé en génie informatique, IA, réseaux et télécommunications.",
    batiment_3d_model_url: null,
    type: "Université",
    telephone: "+261 20 22 410 75",
    email: "info@ispm.mg",
    site_web: "http://www.ispm.mg",
    formations: ["PHP & Symfony", "Java & Spring Boot", "Ansible & Automation", "Cyber-sécurité"],
    horaires: "Lun-Sam 8h00 - 18h00",
    image_url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500"
  },
  {
    id_centre: "cntemad-tana",
    nom: "CNTEMAD — Centre National de Télé-Enseignement de Madagascar",
    adresse: "Ankadifotsy, Antananarivo, Madagascar",
    latitude: -18.9102,
    longitude: 47.5284,
    description: "Établissement public spécialisé dans la formation à distance et le e-learning appliqué aux technologies modernes.",
    batiment_3d_model_url: null,
    type: "Université",
    telephone: "+261 20 22 224 81",
    email: "contact@cntemad.mg",
    site_web: "https://cntemad.mg",
    formations: ["Développement Web Symfony", "Administration SQL Server", "Docker", "DevOps"],
    horaires: "Lun-Ven 8h00 - 16h30",
    image_url: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=500"
  },
  {
    id_centre: "univ-antananarivo-sciences",
    nom: "Faculté des Sciences — Université d'Antananarivo",
    adresse: "Ankatso, Antananarivo 101, Madagascar",
    latitude: -18.9154,
    longitude: 47.5546,
    description: "Département de Mathématiques et Informatique (DMI) formant la relie des scientifiques et développeurs malgaches.",
    batiment_3d_model_url: null,
    type: "Université",
    telephone: "+261 20 22 247 19",
    email: "dmi@univ-antananarivo.mg",
    site_web: "http://www.univ-antananarivo.mg",
    formations: ["Informatique Théorique & Pratique", "Oracle Database", "Spring Boot Advanced"],
    horaires: "Lun-Ven 7h30 - 17h30",
    image_url: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=500"
  },
  {
    id_centre: "estei-toamasina",
    nom: "ESTI — École Supérieure des Technologies de l'Information",
    adresse: "Antanimena, Antananarivo, Madagascar",
    latitude: -18.8988,
    longitude: 47.5255,
    description: "École créée en partenariat avec la CCI d'Antananarivo et la CCIR Réunion, dédiée au génie logiciel et aux réseaux.",
    batiment_3d_model_url: null,
    type: "École",
    telephone: "+261 20 22 208 00",
    email: "contact@esti.mg",
    site_web: "https://esti.mg",
    formations: ["PHP & Symfony", "Java & Spring Boot", "Ansible & CI/CD", "Kubernetes"],
    horaires: "Lun-Fri 8h00 - 17h00",
    image_url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500"
  },
  {
    id_centre: "itech-academy-tana",
    nom: "ITech Academy Madagascar",
    adresse: "Isoraka, Antananarivo, Madagascar",
    latitude: -18.9135,
    longitude: 47.5210,
    description: "Centre de certification et de bootcamps intensifs en développement Cloud Native, DevOps et bases de données enterprise.",
    batiment_3d_model_url: null,
    type: "Centre privé",
    telephone: "+261 32 11 987 65",
    email: "bootcamp@itech.mg",
    site_web: "https://itech-academy.mg",
    formations: ["Docker / Kubernetes", "Ansible", "Oracle / SQL Server", "Spring Boot"],
    horaires: "Lun-Sam 8h30 - 19h00",
    image_url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500"
  },
  {
    id_centre: "univ-toamasina",
    nom: "Université de Toamasina — Faculté des Sciences",
    adresse: "Barikadimy, Toamasina, Madagascar",
    latitude: -18.1492,
    longitude: 49.4023,
    description: "Pôle universitaire de la côte Est spécialisé dans le génie informatique et le développement d'applications métiers.",
    batiment_3d_model_url: null,
    type: "Université",
    telephone: "+261 20 53 321 00",
    email: "sciences@univ-toamasina.mg",
    site_web: "http://www.univ-toamasina.mg",
    formations: ["PHP & Symfony", "Java Spring Boot", "Oracle DB"],
    horaires: "Lun-Ven 8h00 - 16h00",
    image_url: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=500"
  },
  {
    id_centre: "univ-mahajanga",
    nom: "Université de Mahajanga — Institut d'Ingénierie",
    adresse: "Ambondrona, Mahajanga, Madagascar",
    latitude: -15.7166,
    longitude: 46.3166,
    description: "Institut universitaire formé aux technologies modernes du Web, systèmes embarqués et gestion de bases de données.",
    batiment_3d_model_url: null,
    type: "Institut technique",
    telephone: "+261 20 62 229 20",
    email: "contact@univ-mahajanga.mg",
    site_web: "http://www.univ-mahajanga.mg",
    formations: ["PHP & Symfony", "Docker", "SQL Server"],
    horaires: "Lun-Ven 8h00 - 17h00",
    image_url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500"
  },
  {
    id_centre: "efp-antsiranana",
    nom: "EFP — École de Formation Professionnelle Antsiranana",
    adresse: "Place Molière, Antsiranana (Diego Suarez), Madagascar",
    latitude: -12.2789,
    longitude: 49.2917,
    description: "Centre de formation technique préparant aux métiers du numérique, du développement web et de la maintenance système.",
    batiment_3d_model_url: null,
    type: "Institut technique",
    telephone: "+261 32 44 555 66",
    email: "efp.diego@gmail.com",
    site_web: "https://efp-diego.mg",
    formations: ["Ansible", "PHP & Symfony", "Bases de données SQL"],
    horaires: "Lun-Ven 8h00 - 16h30",
    image_url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500"
  },
  {
    id_centre: "tech-hub-toliara",
    nom: "Toliara Digital Tech Hub",
    adresse: "Bazar Be, Toliara, Madagascar",
    latitude: -23.3516,
    longitude: 43.6854,
    description: "Espace d'apprentissage innovant et d'incubation pour développeurs et administrateurs systèmes du grand Sud.",
    batiment_3d_model_url: null,
    type: "Centre privé",
    telephone: "+261 34 88 777 99",
    email: "contact@toliaratech.mg",
    site_web: "https://toliaratech.mg",
    formations: ["Java & Spring Boot", "Docker / Kubernetes", "Ansible"],
    horaires: "Lun-Sam 8h30 - 18h30",
    image_url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500"
  }
];

/**
 * Initialise Firestore avec les centres de formation de test si la collection est vide.
 */
export async function initCentresTestData() {
  try {
    const snap = await getDocs(collection(db, 'centres_formation'));
    if (snap.empty) {
      for (const centre of CENTRES_TEST_MADAGASCAR) {
        await setDoc(doc(db, 'centres_formation', centre.id_centre), centre);
      }
      console.log("10 centres de formation initialisés dans Firestore !");
    }
  } catch (e) {
    console.warn("Erreur lors de l'initialisation des centres Firestore :", e);
  }
}

/**
 * Récupère tous les centres depuis Firestore.
 */
export async function getAllCentres() {
  try {
    let snap = await getDocs(collection(db, 'centres_formation'));
    if (snap.empty) {
      await initCentresTestData();
      snap = await getDocs(collection(db, 'centres_formation'));
    }

    const centres = [];
    snap.forEach((docSnap) => {
      centres.push({ id: docSnap.id, ...docSnap.data() });
    });
    return centres;
  } catch (e) {
    console.warn("Erreur getAllCentres :", e);
    // Fallback sur les données statiques en cas de hors-ligne
    return CENTRES_TEST_MADAGASCAR;
  }
}

/**
 * Filtre les centres dans un rayon donné (en km) par rapport à une position (lat, lng).
 */
export async function getCentresProches(latitude, longitude, rayonKm = 50) {
  const all = await getAllCentres();

  const userPoint = turf.point([longitude, latitude]);

  const result = all.map((centre) => {
    const centrePoint = turf.point([centre.longitude, centre.latitude]);
    const dist = turf.distance(userPoint, centrePoint, { units: 'kilometers' });
    return {
      ...centre,
      distanceKm: Math.round(dist * 10) / 10, // Arrondi à 1 décimale
    };
  })
  .filter((c) => c.distanceKm <= rayonKm)
  .sort((a, b) => a.distanceKm - b.distanceKm);

  return result;
}

/**
 * Récupère les détails d'un centre par son ID.
 */
export async function getCentreById(id_centre) {
  try {
    const docSnap = await getDoc(doc(db, 'centres_formation', id_centre));
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return CENTRES_TEST_MADAGASCAR.find((c) => c.id_centre === id_centre) || null;
  } catch (e) {
    return CENTRES_TEST_MADAGASCAR.find((c) => c.id_centre === id_centre) || null;
  }
}
