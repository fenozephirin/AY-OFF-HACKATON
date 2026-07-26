// ==============================================================================
// CONTEXTE D'AUTHENTIFICATION — MySQL JWT + Google SSO (Firebase Auth optionnel)
// Remplace l'ancien système purement Firebase
// ==============================================================================
import React, { createContext, useContext, useState, useEffect } from 'react';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { auth, googleProvider, githubProvider } from '../firebase/config';
import { sendEmailDirect } from '../services/emailService';
import {
  registerUser, loginUser, logoutUser, getMe, isAuthenticated,
} from '../services/apiService';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ── Inscription via MySQL + bcrypt ────────────────────────────────────────
  async function registerWithEmail(email, password, username) {
    setLoading(true);
    try {
      const result = await registerUser({ email, password, username, displayName: username });
      const user = { ...result.user, uid: result.user.id };
      localStorage.setItem('devhunt_current_user', JSON.stringify(user));
      setCurrentUser(user);
      toast.success(`Bienvenue sur Mi-bosy, ${username} ! 🎉`);
      return user;
    } catch (err) {
      toast.error(err.message || 'Erreur lors de l\'inscription.');
      throw err;
    } finally {
      setLoading(false);
    }
  }

  // ── Connexion via MySQL + JWT ──────────────────────────────────────────────
  async function loginWithEmail(email, password) {
    setLoading(true);
    try {
      const result = await loginUser({ email, password });
      const user = { ...result.user, uid: result.user.id };
      localStorage.setItem('devhunt_current_user', JSON.stringify(user));
      setCurrentUser(user);
      toast.success(`Content de vous revoir, ${user.displayName || user.username} !`);
      return user;
    } catch (err) {
      toast.error(err.message || 'Email ou mot de passe incorrect.');
      throw err;
    } finally {
      setLoading(false);
    }
  }

  // ── Connexion Google (SSO Firebase → crée/met à jour le compte MySQL) ────
  async function loginWithGoogle() {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;

      // Tenter de créer un compte MySQL avec les infos Google
      let user;
      try {
        const reg = await registerUser({
          email: firebaseUser.email,
          password: firebaseUser.uid + '_google_sso',
          username: firebaseUser.displayName?.replace(/\s+/g, '_').toLowerCase() || firebaseUser.email.split('@')[0],
          displayName: firebaseUser.displayName,
        });
        user = { ...reg.user, uid: reg.user.id, photo_profil_url: firebaseUser.photoURL };
      } catch {
        // Compte déjà existant → connexion
        const login = await loginUser({
          email: firebaseUser.email,
          password: firebaseUser.uid + '_google_sso',
        });
        user = { ...login.user, uid: login.user.id, photo_profil_url: firebaseUser.photoURL };
      }

      localStorage.setItem('devhunt_current_user', JSON.stringify(user));
      setCurrentUser(user);
      toast.success(`Bienvenue ${user.displayName || 'sur Mi-bosy'} ! 🎉`);
      return user;
    } catch (err) {
      console.warn('Erreur connexion Google :', err.message);
      toast.error('Connexion Google échouée.');
      throw err;
    } finally {
      setLoading(false);
    }
  }

  // ── Connexion GitHub ──────────────────────────────────────────────────────
  async function loginWithGithub() {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, githubProvider);
      const firebaseUser = result.user;

      let user;
      try {
        const reg = await registerUser({
          email: firebaseUser.email,
          password: firebaseUser.uid + '_github_sso',
          username: firebaseUser.displayName?.replace(/\s+/g, '_').toLowerCase() || firebaseUser.email.split('@')[0],
          displayName: firebaseUser.displayName,
        });
        user = { ...reg.user, uid: reg.user.id, photo_profil_url: firebaseUser.photoURL };
      } catch {
        const login = await loginUser({
          email: firebaseUser.email,
          password: firebaseUser.uid + '_github_sso',
        });
        user = { ...login.user, uid: login.user.id, photo_profil_url: firebaseUser.photoURL };
      }

      localStorage.setItem('devhunt_current_user', JSON.stringify(user));
      setCurrentUser(user);
      toast.success(`Bienvenue ${user.displayName || 'Développeur'} ! 🎉`);
      return user;
    } catch (err) {
      console.warn('Erreur GitHub :', err.message);
      toast.error('Connexion GitHub échouée.');
      throw err;
    } finally {
      setLoading(false);
    }
  }

  // ── Réinitialisation mot de passe (email direct) ──────────────────────────
  async function resetPassword(email) {
    try {
      const resetLink = `${window.location.origin}/login`;
      await sendEmailDirect({
        to: email,
        subject: 'Réinitialisation de votre mot de passe — DevHunt',
        type: 'ACTION_IA',
        templateParams: {
          username: email.split('@')[0],
          actionText: 'Demande de réinitialisation de votre mot de passe DevHunt Mi-bosy.',
          link: resetLink,
        },
      });
      toast.success(`Email de réinitialisation envoyé à ${email} !`);
      return true;
    } catch (e) {
      console.warn('Reset password :', e);
      return false;
    }
  }

  // ── Déconnexion ───────────────────────────────────────────────────────────
  async function logout() {
    try {
      await logoutUser(); // Marque hors-ligne en MySQL
    } catch (e) {
      console.warn('Logout API :', e);
    }
    try {
      await signOut(auth);
    } catch (e) {
      // silencieux si pas de session Firebase
    }
    localStorage.removeItem('devhunt_current_user');
    localStorage.removeItem('devhunt_jwt_token');
    setCurrentUser(null);
    toast.success('Vous avez été déconnecté.');
  }

  // ── Restauration de session au chargement ─────────────────────────────────
  useEffect(() => {
    async function restoreSession() {
      setLoading(true);

      // 1. Si on a un JWT valide, récupérer le profil frais depuis l'API
      if (isAuthenticated()) {
        const freshUser = await getMe();
        if (freshUser) {
          const user = { ...freshUser, uid: freshUser.id };
          localStorage.setItem('devhunt_current_user', JSON.stringify(user));
          setCurrentUser(user);
          setLoading(false);
          return;
        }
        // JWT expiré → nettoyer
        localStorage.removeItem('devhunt_jwt_token');
      }

      // 2. Fallback : session locale (cache)
      const saved = localStorage.getItem('devhunt_current_user');
      if (saved) {
        try {
          setCurrentUser(JSON.parse(saved));
        } catch {
          setCurrentUser(null);
        }
      } else {
        setCurrentUser(null);
      }

      setLoading(false);
    }

    restoreSession();
  }, []);

  const value = {
    currentUser,
    registerWithEmail,
    loginWithEmail,
    loginWithGoogle,
    loginWithGithub,
    logout,
    resetPassword,
    sendVerificationEmail: async () => true,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
