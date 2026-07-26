import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, KeyRound, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';

import Footer from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { resetPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    const success = await resetPassword(email);
    setIsSubmitting(false);

    if (success) {
      setIsSent(true);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col justify-between transition-colors duration-300">
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md glass-card rounded-3xl p-8 border border-[#2563eb]/25 shadow-warm-lg text-center space-y-6"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#1d4ed8] to-[#2563eb] flex items-center justify-center text-white mx-auto shadow-warm">
            {isSent ? <CheckCircle2 className="w-7 h-7" /> : <KeyRound className="w-7 h-7" />}
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-[var(--color-text)]">
              {isSent ? "Lien Envoyé !" : "Mot de Passe Oublié ?"}
            </h2>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
              {isSent
                ? `Un email avec les instructions a été envoyé à ${email}.`
                : "Saisissez votre adresse email pour recevoir un lien de réinitialisation."}
            </p>
          </div>

          {!isSent ? (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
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
                    className="w-full pl-10 pr-4 py-3 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[#2563eb] text-sm text-[var(--color-text)]"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-sm rounded-xl shadow-warm flex items-center justify-center gap-2 mt-4"
              >
                <span>{isSubmitting ? "Envoi..." : "Envoyer le lien de réinitialisation"}</span>
                <Sparkles className="w-4 h-4" />
              </motion.button>
            </form>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsSent(false)}
              className="w-full py-3 glass-panel border border-[#2563eb]/30 rounded-xl text-xs font-bold text-[var(--color-text)] hover:border-[#2563eb]"
            >
              Envoyer à une autre adresse
            </motion.button>
          )}

          <div className="pt-2 border-t border-[#2563eb]/20">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563eb] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Retour à la connexion</span>
            </Link>
          </div>

        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
