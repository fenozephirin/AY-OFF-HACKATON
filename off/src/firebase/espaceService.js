// ==============================================================================
// ESPACE SERVICE — Adapté MySQL/API (remplace Firebase Firestore)
// Toutes les données passent par src/services/apiService.js → backend Express
// ==============================================================================

import {
  getFriends, addFriend, removeFriend,
  getMessages as getMessages_api,
  sendMessage,
  getEnrolledCourses, getProjects,
  getCommunityPosts, publishPost,
  searchUsers,
} from '../services/apiService';

// Alias pour compatibilité avec les imports existants dans MonEspacePage
export async function publierRessource(_userId, ressourceData) {
  // Espace partagé — persistance à implémenter dans une future version
  console.log('[espaceService] publierRessource:', ressourceData);
  return ressourceData;
}

// ============================================================================
// AMIS — Délègue à apiService
// ============================================================================

export async function getListeAmis() {
  return await getFriends();
}

export async function ajouterAmi(_userId, amiData) {
  // userId ignoré ici — le backend utilise le JWT pour identifier l'utilisateur
  const friendId = amiData.uid || amiData.id;
  try {
    const result = await addFriend(friendId);
    if (result?.ami) {
      return { success: true, ami: result.ami };
    }
    return { success: false, message: 'Erreur lors de l\'ajout.' };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function supprimerAmi(_userId, friendId) {
  await removeFriend(friendId);
}

// ============================================================================
// MESSAGERIE — Délègue à apiService
// ============================================================================

export async function envoyerMessage(_senderId, receiverId, texte) {
  return await sendMessage(receiverId, texte);
}

export async function getMessages(userId1, userId2) {
  // userId1 ignoré — c'est le JWT qui définit l'expéditeur, userId2 = destinataire
  const friendId = userId2 || userId1;
  return await getMessages_api(friendId);
}

export function ecouterMessages(_u1, _u2, callback) {
  // Polling léger (toutes les 5s) en remplacement du onSnapshot Firebase
  const friendId = _u2;
  let active = true;

  async function poll() {
    if (!active) return;
    const msgs = await getMessages(friendId);
    callback(msgs);
    if (active) setTimeout(poll, 5000);
  }

  poll();
  return () => { active = false; };
}

// ============================================================================
// COURS SUIVIS
// ============================================================================

export async function getMesCoursSuivis(_userId) {
  const enrolled = await getEnrolledCourses();
  if (enrolled.length > 0) return enrolled;
  return getMockMesCours();
}

// ============================================================================
// PROJETS UTILISATEUR
// ============================================================================

export async function getProjetsUtilisateur(_userId) {
  const projects = await getProjects();
  if (projects.length > 0) return projects;
  return getMockProjets();
}

// ============================================================================
// COMMUNAUTÉ
// ============================================================================

export async function getPostsCommunaute() {
  const posts = await getCommunityPosts();
  if (posts.length > 0) return posts;
  return getMockPosts();
}

export async function publierPost(_userId, postData) {
  return await publishPost({
    contenu: postData.contenu,
    titre: postData.titre,
    tags: postData.tags,
  });
}

// ============================================================================
// RECHERCHE D'UTILISATEURS (pour ajouter des amis)
// ============================================================================

export async function rechercherUtilisateurs(searchQuery, _currentUserId) {
  if (!searchQuery || searchQuery.trim().length < 2) return [];
  return await searchUsers(searchQuery);
}

// ============================================================================
// ESPACE PARTAGÉ (données statiques pour l'instant)
// ============================================================================

export async function getRessourcesPartagees() {
  return [
    {
      id: 'res-1',
      titre: 'Docker Compose Multi-services Architecture',
      auteur: 'Alexandre (DevOps Lead)',
      date: 'Hier, 16:40',
      categorie: 'Fichier YAML',
      telechargements: 24,
      codeSnippet: `version: '3.8'\nservices:\n  db:\n    image: postgres:15\n  backend:\n    image: spring-backend\n    ports: ["8080:8080"]`,
    },
    {
      id: 'res-2',
      titre: 'Ansible Playbook — Déploiement Nginx',
      auteur: 'Léa (SRE)',
      date: 'Il y a 3 jours',
      categorie: 'Playbook Ansible',
      telechargements: 12,
      codeSnippet: `- name: Installer Nginx\n  hosts: webservers\n  tasks:\n    - apt: name=nginx state=present`,
    },
  ];
}

// ============================================================================
// CONSOLE VIRTUELLE (simulation locale)
// ============================================================================

export function simulerExecutionConsole(code, langage) {
  const lang = (langage || 'java').toLowerCase();
  const timestamp = new Date().toLocaleTimeString('fr-FR');
  let output = `[Console DevHunt — ${timestamp}]\n$ Compilateur ${lang.toUpperCase()} activé...\n`;

  if (lang.includes('java')) {
    output += `javac Main.java && java Main\n————————————————\n[SUCCESS] Hello DevHunt Developer!\nService prêt sur le port 8080.\n✔ Tests unitaires : 4/4 passés.`;
  } else if (lang.includes('yaml') || lang.includes('ansible')) {
    output += `ansible-playbook -i inventory deploy.yml\n————————————————\nPLAY [Déployer Infrastructure] ***\nTASK [Installer Docker] ok: [srv-node-1]\nPLAY RECAP: ok=3 changed=1 failed=0`;
  } else if (lang.includes('docker')) {
    output += `docker build -t devhunt/app:v1 .\ndocker run -d -p 8080:8080 devhunt/app:v1\n————————————————\nContainer a89f21b7c4d0 running on :8080`;
  } else {
    output += `node script.js\n————————————————\n[EXECUTION] Process exited with code 0 in 12ms.`;
  }
  return output;
}

// ============================================================================
// DONNÉES DE DÉMO (fallback si BDD vide)
// ============================================================================

function getMockMesCours() {
  return [
    {
      id_cours: 'java-springboot',
      titre: 'Java 21 & Spring Boot Architecture',
      progression: 75,
      categorie: 'Back-End & Microservices',
      derniereLecon: 'java-lecon-4',
      titreDerniereLecon: 'Architecture Microservices & REST Security',
      tempsPasseMinutes: 340,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    },
    {
      id_cours: 'docker-kubernetes',
      titre: 'Docker & Cluster Kubernetes',
      progression: 60,
      categorie: 'DevOps & Cloud Native',
      derniereLecon: 'docker-lecon-3',
      titreDerniereLecon: 'Orchestration Pods & Helm Charts',
      tempsPasseMinutes: 210,
      image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=600&q=80',
    },
  ];
}

function getMockProjets() {
  return [
    {
      id: 'proj-demo-1',
      nom: 'API Gateway Spring Security',
      description: 'Service d\'authentification JWT avec Spring Boot 3.',
      langage: 'java',
      technologies: ['Spring Boot 3', 'Redis', 'Docker', 'JWT'],
      statut: 'En cours',
      progression: 80,
      fichiers: [{ nom: 'SecurityConfig.java', code: `@Bean\npublic SecurityFilterChain filterChain(HttpSecurity http) throws Exception {\n  return http.csrf(c -> c.disable())\n    .authorizeHttpRequests(a -> a.anyRequest().authenticated())\n    .build();\n}` }],
    },
  ];
}

function getMockPosts() {
  return [
    {
      id: 'post-demo-1',
      auteur: 'Thomas R.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      titre: 'Comment optimiser les filtres Spring Security avec JWT Stateless ?',
      contenu: 'J\'aimerais avoir vos retours sur l\'ordre d\'exécution de OncePerRequestFilter dans Spring 3.',
      likes: 15,
      commentairesCount: 6,
      date: 'Il y a 2 heures',
      tags: ['Spring Security', 'JWT', 'Java 21'],
    },
  ];
}
