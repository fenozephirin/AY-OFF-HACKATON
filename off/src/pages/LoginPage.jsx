import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, LogIn, Lock, Mail, Eye, EyeOff, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Mascot3D from '../components/3d/Mascot3D';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { loginWithEmail, loginWithGoogle, loginWithGithub, sendVerificationEmail } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Veuillez remplir tous les champs.");
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await loginWithEmail(email, password);
      
      // Vérification de la validation de l'email
      if (!user.emailVerified) {
        toast((t) => (
          <div className="flex flex-col space-y-2">
            <span className="font-bold text-sm text-[#1d4ed8]">
              ⚠️ Adresse email non vérifiée !
            </span>
            <span className="text-xs text-[var(--color-text)]">
              Veuillez vérifier vos courriels ou demander un renvoi.
            </span>
            <button
              onClick={async () => {
                toast.dismiss(t.id);
                await sendVerificationEmail();
              }}
              className="px-3 py-1.5 bg-[#2563eb] text-[var(--color-bg)] rounded-lg text-xs font-bold shadow-sm"
            >
              Renvoyer l'email de vérification
            </button>
          </div>
        ), {
          duration: 6000,
          style: { background: 'var(--color-bg)', border: '1px solid #2563eb' }
        });
        navigate('/verify-email');
        return;
      }

      toast.success("Bon retour sur Mi-bosy !");
      navigate('/dashboard');
    } catch (error) {
      console.error("Erreur de connexion :", error);
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password') {
        toast.error("Email ou mot de passe incorrect.", {
          style: { background: '#fee2e2', color: '#991b1b', border: '1px solid #f87171' }
        });
      } else if (error.code === 'auth/user-not-found') {
        toast.error("Compte inexistant. Souhaitez-vous créer un compte ?", {
          style: { background: 'var(--color-bg)', color: '#1d4ed8', border: '1px solid #2563eb' }
        });
      } else {
        toast.error("Erreur de connexion. Veuillez réessayer.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col justify-between transition-colors duration-300">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Mascotte 3D sur le côté gauche (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 hidden lg:flex flex-col items-center justify-center space-y-4"
          >
            <Mascot3D title="Connexion Mi-bosy" />
            <div className="text-center space-y-1">
              <h3 className="text-xl font-extrabold text-[var(--color-text)]">Heureux de vous revoir !</h3>
              <p className="text-sm text-[var(--color-text-muted)] max-w-xs">
                Reprenez là où vous en étiez. Votre progression vous attend.
              </p>
            </div>
          </motion.div>

          {/* Formulaire de connexion (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 max-w-md mx-auto w-full glass-hero rounded-3xl p-6 sm:p-8 border border-[#2563eb]/20 shadow-warm-lg relative overflow-hidden"
          >
            {/* Deco coins */}
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#2563eb]/8 rounded-full blur-2xl pointer-events-none" />
            <div className="text-center mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] flex items-center justify-center text-white mx-auto mb-3 shadow-warm">
                <LogIn className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-[var(--color-text)]">Connexion</h2>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">Connectez-vous à votre espace apprentissage</p>
            </div>

            {/* Boutons d'Authentification Réseaux */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => loginWithGoogle()}
                type="button"
                className="py-2.5 px-4 glass-panel border border-[var(--color-border)] rounded-xl text-xs font-bold text-[var(--color-text)] flex items-center justify-center gap-2 hover:border-[#2563eb]/40 shadow-sm transition-all"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Avec Google</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => loginWithGithub()}
                type="button"
                className="py-2.5 px-4 glass-panel border border-[var(--color-border)] rounded-xl text-xs font-bold text-[var(--color-text)] flex items-center justify-center gap-2 hover:border-[#2563eb]/40 shadow-sm transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>Avec GitHub</span>
              </motion.button>
            </div>

            <div className="relative my-6 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#2563eb]/15" />
              </div>
              <span className="relative bg-[var(--color-bg-card)] px-3 text-xs font-semibold text-[var(--color-text-muted)] backdrop-blur-sm">
                Ou par Email
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2563eb] uppercase tracking-wider mb-1">
                  Adresse Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#2563eb] absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className="w-full pl-10 pr-4 py-3 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/15 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-[#1d4ed8] uppercase tracking-wider">
                    Mot de Passe
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-[#1d4ed8] hover:underline"
                  >
                    Mot de passe oublié ?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#2563eb] absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 bg-white/80 border border-[#2563eb]/30 rounded-xl focus:outline-none focus:border-[#1d4ed8] text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-[#2563eb] hover:text-[#1d4ed8]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-[var(--color-bg)] font-bold text-sm rounded-xl shadow-warm flex items-center justify-center gap-2 mt-6"
              >
                <span>{isSubmitting ? "Connexion..." : "Se Connecter"}</span>
                <Sparkles className="w-4 h-4" />
              </motion.button>
            </form>

            <div className="mt-6 text-center text-xs text-[var(--color-text)]/70">
              Nouveau sur Mi-bosy ?{' '}
              <Link to="/register" className="font-bold text-[#1d4ed8] hover:underline">
                Créer un compte
              </Link>
            </div>
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
