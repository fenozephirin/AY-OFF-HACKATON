import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Clock, CheckCircle2, Circle, PlayCircle, ArrowRight, ShieldCheck, Sparkles, ArrowLeft } from 'lucide-react';

import Footer from '../components/layout/Footer';
import TechLogo from '../components/ui/TechLogo';
import { getCoursById } from '../firebase/coursService';
import { useProgression } from '../hooks/useProgression';

export default function CoursDetailPage() {
  const { id_cours } = useParams();
  const navigate = useNavigate();
  const [cours, setCours] = useState(null);
  const [loadingCours, setLoadingCours] = useState(true);

  const { leconsCompletees, pourcentage } = useProgression(id_cours);

  useEffect(() => {
    async function load() {
      setLoadingCours(true);
      const data = await getCoursById(id_cours);
      setCours(data);
      setLoadingCours(false);
    }
    load();
  }, [id_cours]);

  if (loadingCours) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center font-bold text-[#2563eb]">
        Chargement du cours...
      </div>
    );
  }

  if (!cours) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-[var(--color-text)]">Cours non trouvé.</h2>
        <Link to="/cours" className="mt-4 text-sm font-bold text-[#2563eb] hover:underline">
          Retour au catalogue
        </Link>
      </div>
    );
  }

  const firstUnfinishedLecon = cours.lecons?.find((l) => !leconsCompletees.includes(l.id_lecon)) || cours.lecons?.[0];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col justify-between transition-colors duration-300">

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">

        {/* Navigation retour */}
        <Link to="/cours" className="inline-flex items-center gap-2 text-xs font-bold text-[#2563eb] hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au catalogue des cours</span>
        </Link>

        {/* Hero Banner du Cours */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-card rounded-3xl p-8 sm:p-12 border border-[var(--color-border)] shadow-warm relative overflow-hidden">

          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb] bg-[#2563eb]/10 px-3.5 py-1 rounded-full">
                {cours.categorie}
              </span>
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                Niveau : <strong className="text-[var(--color-text)]">{cours.niveau}</strong>
              </span>
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                Version : <strong className="text-[var(--color-text)]">{cours.version || "v1.0"}</strong>
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">
              {cours.titre}
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed max-w-2xl">
              {cours.description}
            </p>

            {/* Global Course Progress Bar */}
            <div className="space-y-2 pt-2 max-w-md">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[var(--color-text-muted)]">Progression Globale du Cours</span>
                <span className="text-[#2563eb]">{pourcentage}%</span>
              </div>
              <div className="w-full bg-[#2563eb]/10 h-3 rounded-full overflow-hidden p-0.5 border border-[#2563eb]/20">
                <div
                  className="bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] h-full rounded-full transition-all duration-500"
                  style={{ width: `${pourcentage}%` }}
                />
              </div>
            </div>

            {/* CTA Commencer / Continuer */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(`/cours/${cours.id_cours}/lecon/${firstUnfinishedLecon?.id_lecon || cours.lecons[0]?.id_lecon}`)}
                className="px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-extrabold text-base rounded-2xl shadow-warm flex items-center justify-center gap-3 transition-all border border-white/20"
              >
                <PlayCircle className="w-5 h-5 fill-current" />
                <span>{pourcentage > 0 ? "Continuer la formation" : "Commencer la première leçon"}</span>
              </motion.button>
            </div>
          </div>

          {/* Logo officiel de la technologie (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <div className="p-6 rounded-3xl glass-panel border border-[var(--color-border)] shadow-warm flex items-center justify-center">
              <TechLogo iconName={cours.icon} size={112} />
            </div>
          </div>

        </div>

        {/* Section "Ce que vous allez maîtriser" */}
        <div className="glass-panel rounded-3xl p-8 border border-[var(--color-border)] space-y-4 shadow-warm">
          <h3 className="text-xl font-bold text-[var(--color-text)] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#2563eb]" />
            <span>Ce que vous allez maîtriser dans ce parcours</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {cours.lecons?.map((lecon, idx) => (
              <motion.div
                key={lecon.id_lecon}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-start gap-3 p-3.5 rounded-2xl glass-card border border-[var(--color-border)]"
              >
                <ShieldCheck className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-[var(--color-text)]">{lecon.titre}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Liste des Leçons */}
        <div className="space-y-6">
          <h3 className="text-2xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#2563eb]" />
            <span>Programme des {cours.lecons?.length || 5} Leçons</span>
          </h3>

          <div className="space-y-4">
            {cours.lecons?.map((lecon, idx) => {
              const isCompleted = leconsCompletees.includes(lecon.id_lecon);

              return (
                <motion.div
                  key={lecon.id_lecon}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="glass-card rounded-2xl p-6 border border-[var(--color-border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-warm hover:border-[#2563eb]/40 transition-all"
                >
                  <div className="flex items-start md:items-center gap-4">
                    {/* Statut Icon */}
                    <div className="mt-1 md:mt-0">
                      {isCompleted ? (
                        <CheckCircle2 className="w-7 h-7 text-emerald-500 fill-emerald-100 dark:fill-emerald-950" />
                      ) : (
                        <Circle className="w-7 h-7 text-[#2563eb]" />
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-[#2563eb] uppercase tracking-wider">
                          Leçon {lecon.ordre || idx + 1}
                        </span>
                        <span className="text-xs text-[var(--color-text-muted)] flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {lecon.duree_estimee_minutes || 30} min
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-[var(--color-text)]">
                        {lecon.titre}
                      </h4>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(`/cours/${cours.id_cours}/lecon/${lecon.id_lecon}`)}
                    className={`px-6 py-2.5 rounded-xl font-bold text-sm shadow-sm flex items-center gap-2 transition-all ${isCompleted
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-[#2563eb] text-white hover:bg-[#1d4ed8]'
                      }`}
                  >
                    <span>{isCompleted ? "Revoir" : "Accéder à la leçon"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                </motion.div>
              );
            })}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
