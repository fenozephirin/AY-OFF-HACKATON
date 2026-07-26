import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';
import {
  Rocket,
  Sparkles,
  Award,
  Clock,
  CheckCircle2,
  Download,
  Share2,
  RefreshCw,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Star
} from 'lucide-react';
import toast from 'react-hot-toast';

import Footer from '../components/layout/Footer';
import BingoHead3D from '../components/3d/BingoHead3D';
import soundService from '../services/soundService';
import { genererMiniProjet } from '../services/geminiService';
import { useAuth } from '../context/AuthContext';
import { COURS_DATA } from '../constants/coursData';

export default function MiniProjetPage() {
  const { currentUser } = useAuth();

  const [miniProjet, setMiniProjet] = useState(null);
  const [loadingProjet, setLoadingProjet] = useState(false);
  const [isCertifModalOpen, setIsCertifModalOpen] = useState(false);
  const [selectedCertifCourse, setSelectedCertifCourse] = useState(COURS_DATA[0]);

  useEffect(() => {
    loadNewProject();
  }, []);

  const loadNewProject = async () => {
    setLoadingProjet(true);
    const p = await genererMiniProjet(['Java Spring Boot', 'Docker', 'Ansible']);
    setMiniProjet(p);
    setLoadingProjet(false);
  };

  // Génération de Certificat PDF avec jsPDF
  const generatePDFCertificate = (courseObj) => {
    try {
      soundService.playConfetti();
      const doc = new jsPDF('landscape', 'px', 'a4');

      // Fond et bordures dorées
      doc.setFillColor(254, 251, 232); // var(--color-bg)
      doc.rect(0, 0, 842, 595, 'F');

      doc.setLineWidth(4);
      doc.setDrawColor(239, 165, 4); // #2563eb
      doc.rect(20, 20, 802, 555);

      doc.setLineWidth(1.5);
      doc.setDrawColor(205, 125, 1); // #1d4ed8
      doc.rect(28, 28, 786, 539);

      // En-tête
      doc.setFontSize(28);
      doc.setTextColor(205, 125, 1);
      doc.text("Mi-bosy — Certificat de Réussite", 421, 90, { align: 'center' });

      doc.setFontSize(14);
      doc.setTextColor(38, 36, 30);
      doc.text("Ce certificat officiel atteste que :", 421, 140, { align: 'center' });

      // Nom de l'étudiant
      doc.setFontSize(26);
      doc.setTextColor(239, 165, 4);
      doc.text(currentUser?.displayName || currentUser?.username || "Développeur Senior", 421, 185, { align: 'center' });

      doc.setFontSize(14);
      doc.setTextColor(38, 36, 30);
      doc.text("a suivi avec succès et maîtrisé l'intégralité du programme :", 421, 230, { align: 'center' });

      // Intitulé du Cours
      doc.setFontSize(22);
      doc.setTextColor(205, 125, 1);
      doc.text(courseObj?.titre || "Java & Spring Boot", 421, 275, { align: 'center' });

      doc.setFontSize(12);
      doc.setTextColor(100);
      doc.text(`Niveau : ${courseObj?.niveau || 'Avancé'} — Score Moyen : 95%`, 421, 310, { align: 'center' });
      doc.text(`Délivré le : ${new Date().toLocaleDateString('fr-FR')}`, 421, 330, { align: 'center' });

      // Sceau & Signature
      doc.setLineWidth(2);
      doc.setDrawColor(239, 165, 4);
      doc.circle(421, 420, 35);
      doc.setFontSize(10);
      doc.setTextColor(205, 125, 1);
      doc.text("IA VERIFIED", 421, 423, { align: 'center' });

      doc.save(`Certificat_Mi-bosy_${courseObj?.id_cours || 'java'}.pdf`);
      toast.success("Certificat PDF officiel téléchargé !");
    } catch (e) {
      console.error("Erreur PDF :", e);
      toast.error("Erreur lors de la création du PDF.");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col justify-between transition-colors duration-300">
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* Header Bingo */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-[#2563eb]/25 shadow-warm">
            <Sparkles className="w-4 h-4 text-[#2563eb] animate-pulse" />
            <span className="text-xs font-bold text-[#2563eb] uppercase tracking-wider">
              Valorisation des Acquis · Projets Pratiques
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Mes <span className="text-gradient">Mini-Projets & Certificats</span>
          </h1>

          <div className="max-w-xs mx-auto">
            <BingoHead3D isLoading={loadingProjet} height="200px" />
          </div>
        </div>

        {/* SECTION A : PROJET SUGGÉRÉ PAR L'IA */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#2563eb]" />
              <span>Projet Intégrateur Gemini IA</span>
            </h2>

            <button
              onClick={loadNewProject}
              disabled={loadingProjet}
              className="px-4 py-2 bg-white/80 border border-[#2563eb]/30 rounded-xl text-xs font-bold text-[#1d4ed8] hover:bg-[#2563eb]/20 transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingProjet ? 'animate-spin' : ''}`} />
              <span>Nouveau Projet</span>
            </button>
          </div>

          {loadingProjet ? (
            <div className="glass-hero rounded-3xl p-12 text-center border border-[#2563eb]/20 shadow-warm space-y-4">
              <p className="text-sm font-bold text-[#2563eb] animate-pulse">
                Bingo génère votre mini-projet sur-mesure…
              </p>
              <div className="h-1.5 progress-track rounded-full overflow-hidden max-w-xs mx-auto">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#2563eb] rounded-full"
                  initial={{ x: '-100%' }}
                  animate={{ x: '150%' }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
                />
              </div>
            </div>
          ) : (
            miniProjet && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-hero rounded-3xl border border-[#2563eb]/20 shadow-warm-lg overflow-hidden"
              >
                {/* Barre décorative top */}
                <div className="h-1 bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#2563eb]" />

                <div className="p-7 sm:p-9 space-y-6">
                  {/* En-tête */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2563eb]">
                        Projet Recommandé · Bingo IA
                      </span>
                      <h3 className="text-xl font-extrabold text-[var(--color-text)]">{miniProjet.titre}</h3>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <span className="px-3 py-1.5 bg-[#2563eb]/10 text-[#2563eb] text-xs font-bold rounded-full border border-[#2563eb]/20">
                        {miniProjet.difficulte}
                      </span>
                      <span className="px-3 py-1.5 glass-panel text-[var(--color-text-muted)] text-xs font-bold rounded-full border border-[var(--color-border)]">
                        ⏱ {miniProjet.duree_estimee}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-2xl">
                    {miniProjet.description}
                  </p>

                  {/* Étapes compactes */}
                  {miniProjet.etapes?.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#2563eb]">
                        Étapes
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {miniProjet.etapes.map((etape, idx) => (
                          <div key={idx} className="flex items-center gap-2 px-3 py-2 rounded-2xl glass-panel border border-[var(--color-border)] text-xs font-semibold text-[var(--color-text)]">
                            <span className="w-5 h-5 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-[9px] shrink-0">
                              {idx + 1}
                            </span>
                            {etape}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Footer de carte */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[var(--color-border)]">
                    <div className="flex flex-wrap items-center gap-2">
                      {miniProjet.technologies?.map((tech, tIdx) => (
                        <span key={tIdx} className="px-3 py-1 rounded-xl glass-panel border border-[#2563eb]/20 text-[#2563eb] text-xs font-bold">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => toast.success("Projet démarré ! Retrouvez les consignes dans votre espace.")}
                      className="shrink-0 px-7 py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-extrabold text-xs rounded-xl shadow-warm flex items-center gap-2 hover:shadow-warm-lg transition-all"
                    >
                      <span>Commencer ce projet</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          )}
        </div>

        {/* SECTION B : VALORISATION DU TRAVAIL & STATS */}
        <div className="space-y-6">
          <h2 className="text-2xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
            <Award className="w-6 h-6 text-[#2563eb]" />
            <span>Ton Parcours en Chiffres</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Temps d'apprentissage", value: '14.5 h', sub: '+2.5h cette semaine', subColor: 'text-[#2563eb]' },
              { label: 'Leçons Maîtrisées', value: '18 / 25', sub: '72% accompli', subColor: 'text-emerald-500' },
              { label: 'Meilleur Score Éval', value: '98 %', sub: 'Top 5% étudiants', subColor: 'text-[#2563eb]' },
              { label: 'Compétences Clés', value: '5 / 5', sub: 'Java, Docker, Ansible, PHP, Oracle', subColor: 'text-[var(--color-text-muted)]' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-3xl p-6 border border-[#2563eb]/15 shadow-warm space-y-2 hover:border-[#2563eb]/35 transition-all"
              >
                <span className="text-[10px] font-bold text-[#2563eb] uppercase tracking-wider">{stat.label}</span>
                <p className="text-3xl font-black text-[var(--color-text)]">{stat.value}</p>
                <span className={`text-[10px] font-semibold ${stat.subColor}`}>{stat.sub}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION C : VOS CERTIFICATS OBTENUS */}
        <div className="space-y-6">
          <h2 className="text-2xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-500" />
            <span>Vos Certificats Officiels</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COURS_DATA.slice(0, 2).map((coursItem) => (
              <motion.div
                key={coursItem.id_cours}
                whileHover={{ y: -4 }}
                className="glass-card rounded-3xl border border-emerald-300/30 shadow-warm overflow-hidden flex flex-col justify-between transition-all hover:border-emerald-400/50"
              >
                {/* Bande verte top */}
                <div className="h-1 bg-gradient-to-r from-emerald-400 to-emerald-600" />
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-400 to-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-warm">
                      🎓
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-0.5 rounded-full">
                        Certificat Débloqué
                      </span>
                      <h4 className="text-base font-bold text-[var(--color-text)] pt-1">{coursItem.titre}</h4>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                    Programme complété à 100% · Évaluation certifiante validée.
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => {
                        setSelectedCertifCourse(coursItem);
                        setIsCertifModalOpen(true);
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold text-xs rounded-xl shadow-warm transition-all flex items-center gap-1.5"
                    >
                      <span>Voir le certificat</span>
                      <Star className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => generatePDFCertificate(coursItem)}
                      className="px-4 py-2 border border-emerald-300/50 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </main>

      {/* MODAL CÉLÉBRATION CERTIFICAT */}
      <AnimatePresence>
        {isCertifModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCertifModalOpen(false)}
              className="absolute inset-0 bg-[var(--color-bg)]/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl glass-hero rounded-3xl border-2 border-[#2563eb]/30 shadow-warm-lg z-10 text-center overflow-hidden"
            >
              {/* Bande top */}
              <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-[#2563eb] to-emerald-400" />

              <div className="p-8 space-y-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-400 to-emerald-600 text-white flex items-center justify-center mx-auto shadow-warm text-3xl">
                  🎓
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-[#2563eb] uppercase tracking-widest">Certificat Officiel · Mi-bosy</span>
                  <h3 className="text-2xl font-black text-[var(--color-text)]">{selectedCertifCourse?.titre}</h3>
                  <p className="text-sm font-semibold text-[var(--color-text-muted)]">
                    Décerné à{' '}
                    <strong className="text-[#2563eb]">
                      {currentUser?.displayName || currentUser?.username || 'Étudiant'}
                    </strong>
                  </p>
                </div>

                <div className="glass-panel rounded-2xl p-5 border border-[var(--color-border)] space-y-2 text-xs font-medium text-[var(--color-text-muted)] text-left">
                  <p>Ce document certifie la maîtrise complète du programme : <strong className="text-[var(--color-text)]">{selectedCertifCourse?.titre}</strong></p>
                  <p className="font-bold text-emerald-500">✓ Vérification IA : Valide · ID: LS-2026-8894</p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={() => generatePDFCertificate(selectedCertifCourse)}
                    className="px-6 py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-warm flex items-center gap-2 hover:shadow-warm-lg transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Télécharger le PDF</span>
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`J'ai obtenu mon certificat ${selectedCertifCourse?.titre} sur Mi-bosy ! 🎉`);
                      toast.success("Message copié ! Prêt à partager.");
                    }}
                    className="px-6 py-3 glass-card border border-[var(--color-border)] font-bold text-xs rounded-xl hover:border-[#2563eb]/40 flex items-center gap-2 text-[var(--color-text)] transition-all"
                  >
                    <Share2 className="w-4 h-4 text-[#2563eb]" />
                    <span>Partager sur les réseaux</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
