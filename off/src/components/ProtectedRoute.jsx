import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './ui/Loader';

export default function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();

  // Afficher le Loader global pendant la résolution de l'état d'authentification
  if (loading) {
    return <Loader text="Vérification de vos accès sécurisés..." />;
  }

  // Si aucun utilisateur n'est connecté → Redirection vers /login
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Si l'utilisateur est connecté mais que son adresse email n'est pas vérifiée → Redirection vers /verify-email
  if (!currentUser.emailVerified) {
    return <Navigate to="/verify-email" replace />;
  }

  // Si l'utilisateur est connecté et que son email est vérifié → Accès autorisé
  return children;
}
