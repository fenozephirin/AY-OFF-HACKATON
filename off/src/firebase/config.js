import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';
import { getAnalytics, isSupported } from 'firebase/analytics';

// ==============================================================================
// CONFIGURATION FIREBASE OFFICIELLE — PROJET DEVHUNT (devhunt-d9cab)
// ==============================================================================
const firebaseConfig = {
  apiKey: (import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBe5vN-jcR6jnZQZ41qTCT9mz1IasVzjGg").trim(),
  authDomain: (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "devhunt-d9cab.firebaseapp.com").trim(),
  projectId: (import.meta.env.VITE_FIREBASE_PROJECT_ID || "devhunt-d9cab").trim(),
  storageBucket: (import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "devhunt-d9cab.firebasestorage.app").trim(),
  messagingSenderId: (import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "633169230713").trim(),
  appId: (import.meta.env.VITE_FIREBASE_APP_ID || "1:633169230713:web:b9afa9d84b8bdeb1400da8").trim(),
  measurementId: (import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-0LK42EMPFV").trim(),
  databaseURL: (import.meta.env.VITE_FIREBASE_DATABASE_URL || "https://devhunt-d9cab-default-rtdb.firebaseio.com").trim(),
};

// Initialisation de l'application Firebase
const app = initializeApp(firebaseConfig);

// Analytics (si supporté par le navigateur)
export let analytics = null;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {});
}

// Services Firebase : Auth, Firestore, Realtime Database, Storage
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);
export const storage = getStorage(app);

// Auth Providers
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

export default app;
