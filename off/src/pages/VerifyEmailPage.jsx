import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, CheckCircle2, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/apiService';

export default function VerifyEmailPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { currentUser } = useAuth();

  const [cooldown, setCooldown] = useState(0);
  const [checking, setChecking] = useState(false);
  const [activated, setActivated] = useState(false);

  const tokenParam = searchParams.get('token');
  const emailParam = searchParams.get('email');

  // Traitement automatique de l'activation si token dans l'URL
  useEffect(() => {
    async function activateAccount() {
      if (!tokenParam) return;
      setChecking(true);
      try {
        const { data, error } = await api.get(`/auth/verify-email?token=${tokenParam}${emailParam ? `&email=${encodeURIComponent(emailParam)}` : ''}`);
        if (data?.success) {
          setActivated(true);
          toast.success(data.message || "Félicitations ! Votre compte est activé. Bienvenue sur le Dashboard !", {
            style: { background: '#10b981', color: '#ffffff', fontWeight: 'bold' }
          });
          setTimeout(() => navigate('/dashboard'), 2500);
        } else {
          toast.error(error || "Le lien de vérification est invalide ou expiré.");
        }
      } catch (err) {
        console.error("Erreur d'activation :", err);
        toast.error("Erreur lors de la vérification du compte.");
      } finally {
        setChecking(false);
      }
    }

    activateAccount();
  }, [tokenParam, emailParam, navigate]);

  // Cooldown timer (60s)
  useEffect(() => {
    let timer;
    if (cooldown > 0) {
      timer = setInterval(() => {
        setCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cooldown]);

  // Action: Renvoi de l'email via API Backend (SMTP mrfloum@gmail.com)
  const handleResendEmail = async () => {
    if (cooldown > 0) return;
    try {
      const { data, error } = await api.post('/auth/resend-verification');
      if (data?.success) {
        toast.success(data.message || `Email d'activation renvoyé !`);
        setCooldown(60);
      } else {
        toast.error(error || "Erreur lors de l'envoi de l'email.");
      }
    } catch (err) {
      toast.error("Impossible de renvoyer l'email pour le moment.");
    }
  };

  // Action: Vérification manuelle (appel profil /me)
  const handleCheckVerification = async () => {
    setChecking(true);
    try {
      const { data } = await api.get('/auth/me');
      if (data?.emailVerified) {
        setActivated(true);
        toast.success("Votre compte est activé ! Bienvenue sur Mi-bosy !", {
          style: { background: '#2563eb', color: '#ffffff', fontWeight: 'bold' }
        });
        setTimeout(() => navigate('/dashboard'), 1500);
        return;
      }
      toast.error("Votre adresse email n'a pas encore été vérifiée. Cliquez sur le lien reçu par mail.", {
        style: { background: '#1e293b', color: '#ef4444', border: '1px solid #ef4444' }
      });
    } catch (error) {
      toast.error("Erreur lors de la vérification de statut.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="w-full max-w-lg glass-card rounded-3xl p-8 sm:p-10 border border-[#2563eb]/30 shadow-warm text-center space-y-6"
        >
          {/* Enveloppe / Badge de succès */}
          <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
            <div className={`absolute inset-0 rounded-full blur-xl animate-pulse ${activated ? 'bg-emerald-500/20' : 'bg-[#2563eb]/20'}`} />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className={`w-20 h-20 rounded-2xl flex items-center justify-center text-white shadow-warm relative z-10 ${
                activated ? 'bg-gradient-to-tr from-emerald-600 to-teal-500' : 'bg-gradient-to-tr from-[#2563eb] to-[#1d4ed8]'
              }`}
            >
              {activated ? <CheckCircle2 className="w-10 h-10" /> : <Mail className="w-10 h-10" />}
            </motion.div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text)]">
              {activated ? "Compte Activé avec Succès !" : "Vérification de votre Email"}
            </h2>
            <p className="text-sm text-[var(--color-text-muted)] max-w-sm mx-auto leading-relaxed">
              {activated
                ? "Votre adresse email est confirmée. Redirection vers votre Dashboard en cours..."
                : `Un lien d'activation automatique a été transmis à ${currentUser?.email || emailParam || "votre boîte mail"}.`}
            </p>
          </div>

          {!activated && (
            <div className="pt-4 space-y-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCheckVerification}
                disabled={checking}
                className="w-full py-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-base rounded-2xl shadow-warm flex items-center justify-center gap-2 transition-all border border-white/20"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>{checking ? "Vérification..." : "J'ai vérifié mon email"}</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: cooldown === 0 ? 1.02 : 1 }}
                whileTap={{ scale: cooldown === 0 ? 0.98 : 1 }}
                onClick={handleResendEmail}
                disabled={cooldown > 0}
                className={`w-full py-3 text-sm font-semibold rounded-xl border flex items-center justify-center gap-2 transition-all ${
                  cooldown > 0
                    ? 'bg-gray-800 text-gray-500 border-gray-700 cursor-not-allowed'
                    : 'glass-card text-[var(--color-text)] border-[#2563eb]/30 hover:border-[#2563eb]'
                }`}
              >
                <RefreshCw className={`w-4 h-4 text-[#2563eb] ${cooldown > 0 ? 'animate-spin' : ''}`} />
                <span>
                  {cooldown > 0 ? `Renvoyer dans ${cooldown}s` : "Renvoyer l'email d'activation"}
                </span>
              </motion.button>
            </div>
          )}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
