import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, User, Mail, Lock, Calendar, Check, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Mascot3D from '../components/3d/Mascot3D';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { registerWithEmail, loginWithGoogle, loginWithGithub } = useAuth();

  // Form State
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    dateNaissance: '',
  });

  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // RegEx de validation
  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/; // min 8 caractères, 1 majuscule, 1 chiffre

  // Validation des champs
  const errors = {
    username: !formData.username ? "Le nom d'utilisateur est obligatoire." : null,
    email: !formData.email
      ? "L'adresse email est obligatoire."
      : !gmailRegex.test(formData.email)
      ? "Seules les adresses @gmail.com sont autorisées."
      : null,
    password: !formData.password
      ? "Le mot de passe est obligatoire."
      : !passwordRegex.test(formData.password)
      ? "Min. 8 caractères, 1 majuscule et 1 chiffre."
      : null,
    confirmPassword: !formData.confirmPassword
      ? "Veuillez confirmer votre mot de passe."
      : formData.password !== formData.confirmPassword
      ? "Les mots de passe ne correspondent pas."
      : null,
    dateNaissance: !formData.dateNaissance ? "La date de naissance est obligatoire." : null,
  };

  const isFormValid = !Object.values(errors).some((err) => err !== null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({
      username: true,
      email: true,
      password: true,
      confirmPassword: true,
      dateNaissance: true,
    });

    if (!isFormValid) {
      toast.error("Veuillez corriger les erreurs dans le formulaire.");
      return;
    }

    setIsSubmitting(true);
    try {
      await registerWithEmail(
        formData.email,
        formData.password,
        formData.username,
        formData.dateNaissance
      );
      toast.success("Email de vérification envoyé !", {
        style: {
          background: 'var(--color-bg)',
          color: '#26241e',
          border: '1px solid #2563eb',
          fontWeight: 'bold',
        },
      });
      navigate('/verify-email');
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        toast.error("Cette adresse email est déjà associée à un compte.");
      } else {
        toast.error(error.message || "Erreur lors de l'inscription.");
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
          
          {/* Mascotte 3D sur le côté (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 hidden lg:flex flex-col items-center justify-center space-y-4"
          >
            <Mascot3D title="Votre compagnon Mi-bosy" />
            <div className="text-center space-y-1">
              <h3 className="text-xl font-extrabold text-[var(--color-text)]">Prêt pour l'aventure ?</h3>
              <p className="text-sm text-[var(--color-text-muted)] max-w-xs">
                Rejoignez la plateforme et débloquez les parcours Java, DevOps & Cloud.
              </p>
            </div>
          </motion.div>

          {/* Formulaire d'inscription (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 max-w-xl mx-auto w-full glass-hero rounded-3xl p-6 sm:p-10 border border-[#2563eb]/20 shadow-warm-lg relative overflow-hidden"
          >
            <div className="text-center mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] flex items-center justify-center text-white mx-auto mb-3 shadow-warm">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text)]">Créer un Compte</h2>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">
                Remplissez les informations ci-dessous pour démarrer votre formation
              </p>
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
                Ou par Email (Gmail obligatoire)
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Username */}
              <div>
                <label className="block text-xs font-bold text-[#1d4ed8] uppercase tracking-wider mb-1">
                  Nom d'utilisateur *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#2563eb] absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    onBlur={() => handleBlur('username')}
                    placeholder="alex_tech"
                    className={`w-full pl-10 pr-10 py-3 bg-white/80 border rounded-xl focus:outline-none text-sm transition-all ${
                      touched.username
                        ? errors.username
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-green-500 focus:border-green-500'
                        : 'border-[#2563eb]/30 focus:border-[#1d4ed8]'
                    }`}
                  />
                  {touched.username && !errors.username && (
                    <Check className="w-4 h-4 text-green-500 absolute right-3.5 top-3.5" />
                  )}
                </div>
                <AnimatePresence>
                  {touched.username && errors.username && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-red-500 mt-1 flex items-center gap-1 font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.username}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Email Gmail */}
              <div>
                <label className="block text-xs font-bold text-[#1d4ed8] uppercase tracking-wider mb-1">
                  Adresse Email Gmail (@gmail.com) *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#2563eb] absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur('email')}
                    placeholder="votre.nom@gmail.com"
                    className={`w-full pl-10 pr-10 py-3 bg-white/80 border rounded-xl focus:outline-none text-sm transition-all ${
                      touched.email
                        ? errors.email
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-green-500 focus:border-green-500'
                        : 'border-[#2563eb]/30 focus:border-[#1d4ed8]'
                    }`}
                  />
                  {touched.email && !errors.email && (
                    <Check className="w-4 h-4 text-green-500 absolute right-3.5 top-3.5" />
                  )}
                </div>
                <AnimatePresence>
                  {touched.email && errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-red-500 mt-1 flex items-center gap-1 font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Date de naissance */}
              <div>
                <label className="block text-xs font-bold text-[#1d4ed8] uppercase tracking-wider mb-1">
                  Date de Naissance *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#2563eb] absolute left-3.5 top-3.5" />
                  <input
                    type="date"
                    name="dateNaissance"
                    value={formData.dateNaissance}
                    onChange={handleChange}
                    onBlur={() => handleBlur('dateNaissance')}
                    className={`w-full pl-10 pr-10 py-3 bg-white/80 border rounded-xl focus:outline-none text-sm transition-all ${
                      touched.dateNaissance
                        ? errors.dateNaissance
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-green-500 focus:border-green-500'
                        : 'border-[#2563eb]/30 focus:border-[#1d4ed8]'
                    }`}
                  />
                  {touched.dateNaissance && !errors.dateNaissance && (
                    <Check className="w-4 h-4 text-green-500 absolute right-3.5 top-3.5" />
                  )}
                </div>
                <AnimatePresence>
                  {touched.dateNaissance && errors.dateNaissance && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-red-500 mt-1 flex items-center gap-1 font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.dateNaissance}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-bold text-[#1d4ed8] uppercase tracking-wider mb-1">
                  Mot de Passe (Min 8 caractères, 1 Maj, 1 Chiffre) *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#2563eb] absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={() => handleBlur('password')}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-10 py-3 bg-white/80 border rounded-xl focus:outline-none text-sm transition-all ${
                      touched.password
                        ? errors.password
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-green-500 focus:border-green-500'
                        : 'border-[#2563eb]/30 focus:border-[#1d4ed8]'
                    }`}
                  />
                  {touched.password && !errors.password && (
                    <Check className="w-4 h-4 text-green-500 absolute right-3.5 top-3.5" />
                  )}
                </div>
                <AnimatePresence>
                  {touched.password && errors.password && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-red-500 mt-1 flex items-center gap-1 font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.password}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-xs font-bold text-[#1d4ed8] uppercase tracking-wider mb-1">
                  Confirmer le Mot de Passe *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#2563eb] absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onBlur={() => handleBlur('confirmPassword')}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-10 py-3 bg-white/80 border rounded-xl focus:outline-none text-sm transition-all ${
                      touched.confirmPassword
                        ? errors.confirmPassword
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-green-500 focus:border-green-500'
                        : 'border-[#2563eb]/30 focus:border-[#1d4ed8]'
                    }`}
                  />
                  {touched.confirmPassword && !errors.confirmPassword && (
                    <Check className="w-4 h-4 text-green-500 absolute right-3.5 top-3.5" />
                  )}
                </div>
                <AnimatePresence>
                  {touched.confirmPassword && errors.confirmPassword && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-red-500 mt-1 flex items-center gap-1 font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.confirmPassword}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Submit CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-extrabold text-base rounded-2xl shadow-warm flex items-center justify-center gap-2 mt-6 transition-all border border-white/20 hover:opacity-95"
              >
                <span>{isSubmitting ? "Création en cours..." : "Créer mon Compte"}</span>
                <Sparkles className="w-5 h-5" />
              </motion.button>

            </form>

            <div className="mt-6 text-center text-xs text-[var(--color-text-muted)]">
              Déjà un compte ?{' '}
              <Link to="/login" className="font-bold text-[#2563eb] hover:underline">
                Se connecter
              </Link>
            </div>

          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
