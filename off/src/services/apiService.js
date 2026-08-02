// ==============================================================================
// CLIENT API REST — DevHunt Mi-bosy (MySQL Backend)
// Remplace tous les appels Firebase Firestore
// ==============================================================================

const API_BASE = import.meta.env.VITE_API_URL || `${window.location.protocol}//${window.location.hostname}:3001/api`;

// ── Helpers de requêtes ──────────────────────────────────────────────────────

function getToken() {
  return localStorage.getItem('devhunt_jwt_token');
}

function getAuthHeaders() {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function apiRequest(method, path, body = null) {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      method,
      headers: getAuthHeaders(),
      ...(body ? { body: JSON.stringify(body) } : {}),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `HTTP ${response.status}`);
    }

    return { data, error: null };
  } catch (err) {
    console.warn(`[API ${method} ${path}]`, err.message);
    return { data: null, error: err.message };
  }
}

export const api = {
  get: (path) => apiRequest('GET', path),
  post: (path, body) => apiRequest('POST', path, body),
  put: (path, body) => apiRequest('PUT', path, body),
  delete: (path) => apiRequest('DELETE', path),
};

// ============================================================================
// AUTH
// ============================================================================

export async function registerUser({ email, password, username, displayName }) {
  const { data, error } = await api.post('/auth/register', { email, password, username, displayName });
  if (error) throw new Error(error);

  // Sauvegarder le token JWT
  if (data.token) localStorage.setItem('devhunt_jwt_token', data.token);
  return data;
}

export async function loginUser({ email, password }) {
  const { data, error } = await api.post('/auth/login', { email, password });
  if (error) throw new Error(error);

  if (data.token) localStorage.setItem('devhunt_jwt_token', data.token);
  return data;
}

export async function getMe() {
  const { data, error } = await api.get('/auth/me');
  if (error) return null;
  return data;
}

export async function logoutUser() {
  await api.post('/auth/logout');
  localStorage.removeItem('devhunt_jwt_token');
}

export function isAuthenticated() {
  return Boolean(getToken());
}

// ============================================================================
// UTILISATEURS (Recherche, Profil)
// ============================================================================

export async function searchUsers(query) {
  const { data, error } = await api.get(`/users/search?q=${encodeURIComponent(query)}`);
  if (error) return [];
  return data || [];
}

export async function getUserProfile(userId) {
  const { data } = await api.get(`/users/${userId}`);
  return data;
}

export async function updateUserProfile(userId, profileData) {
  const { data, error } = await api.put(`/users/${userId}`, profileData);
  if (error) throw new Error(error);
  return data;
}

// ============================================================================
// AMIS & RÉSEAU
// ============================================================================

export async function getFriends() {
  const { data } = await api.get('/friends');
  return data || [];
}

export async function addFriend(friendId) {
  const { data, error } = await api.post('/friends', { friendId });
  if (error) throw new Error(error);
  return data;
}

export async function removeFriend(friendId) {
  const { data, error } = await api.delete(`/friends/${friendId}`);
  if (error) throw new Error(error);
  return data;
}

// ============================================================================
// MESSAGERIE DIRECTE
// ============================================================================

export async function getMessages(friendId) {
  const { data } = await api.get(`/messages/${friendId}`);
  return data || [];
}

export async function sendMessage(receiverId, texte) {
  const { data, error } = await api.post('/messages', { receiverId, texte });
  if (error) throw new Error(error);
  return data;
}

// ============================================================================
// COURS & PROGRESSION
// ============================================================================

export async function getAllCourses() {
  const { data } = await api.get('/courses');
  return data || [];
}

export async function getEnrolledCourses() {
  const { data } = await api.get('/courses/enrolled');
  return data || [];
}

export async function enrollInCourse(courseId) {
  const { data, error } = await api.post('/courses/enroll', { courseId });
  if (error) throw new Error(error);
  return data;
}

export async function markLessonComplete(lessonId, courseId, progression) {
  const { data, error } = await api.post('/courses/lesson-progress', { lessonId, courseId, progression });
  if (error) throw new Error(error);
  return data;
}

// ============================================================================
// FOCUS TIME
// ============================================================================

export async function getFocusSessions() {
  const { data } = await api.get('/focus');
  return data || [];
}

export async function startFocusSession(duration_minutes, notes) {
  const { data, error } = await api.post('/focus', { duration_minutes, notes });
  if (error) throw new Error(error);
  return data;
}

export async function endFocusSession(sessionId) {
  const { data } = await api.put(`/focus/${sessionId}`);
  return data;
}

// ============================================================================
// COMMUNAUTÉ
// ============================================================================

export async function getCommunityPosts() {
  const { data } = await api.get('/community');
  return data || [];
}

export async function publishPost({ contenu, titre, tags }) {
  const { data, error } = await api.post('/community', { contenu, titre, tags });
  if (error) throw new Error(error);
  return data;
}

export async function likePost(postId) {
  await api.post(`/community/${postId}/like`);
}

// ============================================================================
// PROJETS UTILISATEUR
// ============================================================================

export async function getProjects() {
  const { data } = await api.get('/projects');
  return data || [];
}

export async function createProject(projectData) {
  const { data, error } = await api.post('/projects', projectData);
  if (error) throw new Error(error);
  return data;
}

export async function updateProject(projectId, updates) {
  const { data } = await api.put(`/projects/${projectId}`, updates);
  return data;
}

export async function deleteProject(projectId) {
  await api.delete(`/projects/${projectId}`);
}

// ============================================================================
// LOGS IA VOCAL (Bingo)
// ============================================================================

export async function logAIInteraction({ transcript_text, ai_response_text, sentiment_score }) {
  await api.post('/ai-logs', { transcript_text, ai_response_text, sentiment_score });
}

// ============================================================================
// SANTÉ DE L'API
// ============================================================================

export async function checkApiHealth() {
  const { data } = await api.get('/health');
  return data;
}

// ============================================================================
// AMIS EN LIGNE & VISIO-CONFÉRENCE (ROOMS)
// ============================================================================

export async function getOnlineFriends() {
  const { data } = await api.get('/users/online-friends');
  return data || [];
}

export async function createRoom(name) {
  const { data, error } = await api.post('/rooms', { name });
  if (error) throw new Error(error);
  return data;
}

export async function getRooms() {
  const { data } = await api.get('/rooms');
  return data || [];
}

export async function getRoomDetails(roomId) {
  const { data, error } = await api.get(`/rooms/${roomId}`);
  if (error) throw new Error(error);
  return data;
}

export async function requestJoinRoom(roomId) {
  const { data, error } = await api.post(`/rooms/${roomId}/join`);
  if (error) throw new Error(error);
  return data;
}

export async function getRoomRequests(roomId) {
  const { data } = await api.get(`/rooms/${roomId}/requests`);
  return data || [];
}

export async function respondToRoomRequest(roomId, targetUserId, action) {
  const { data, error } = await api.post(`/rooms/${roomId}/respond`, { targetUserId, action });
  if (error) throw new Error(error);
  return data;
}

export async function inviteToRoom(roomId, friendId) {
  const { data, error } = await api.post(`/rooms/${roomId}/invite`, { friendId });
  if (error) throw new Error(error);
  return data;
}

export async function leaveRoom(roomId) {
  const { data } = await api.delete(`/rooms/${roomId}/leave`);
  return data;
}

