import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';

import Footer from '../components/layout/Footer';
import TechLogo from '../components/ui/TechLogo';
import { getAllCours } from '../firebase/coursService';
import { getProgressionUtilisateur } from '../firebase/progressionService';
import { useAuth } from '../context/AuthContext';

export default function CoursPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [coursList, setCoursList] = useState([]);
  const [userProgressMap, setUserProgressMap] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('Tous');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const data = await getAllCours();
      setCoursList(data);

      if (currentUser) {
        const progs = await getProgressionUtilisateur(currentUser.uid);
        const map = {};
        progs.forEach((p) => {
          map[p.id_cours] = p.pourcentage || 0;
        });
        setUserProgressMap(map);
      }
      setLoading(false);
    }
    fetchData();
  }, [currentUser]);

  // Filtrage des cours
  const filteredCours = coursList.filter((cours) => {
    const matchesSearch =
      cours.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cours.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cours.categorie.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLevel =
      selectedLevel === 'Tous' ||
      cours.niveau.toLowerCase().includes(selectedLevel.toLowerCase());

    return matchesSearch && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col justify-between transition-colors duration-300">

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Header de la page */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-[#2563eb]/20 shadow-warm"
          >
            <Sparkles className="w-4 h-4 text-[#2563eb]" />
            <span className="text-xs font-bold text-[#2563eb] uppercase tracking-wider">
              Parcours Professionnels
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight"
          >
            Les 5 piliers de l'architecture <span className="text-gradient">logicielle moderne</span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-base text-[var(--color-text-muted)]"
          >
            Des parcours intensifs avec projets concrets pour maîtriser les technologies backend, cloud et databases recherchées.
          </motion.p>
        </div>

        {/* Barre de Recherche & Filtres */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-4 border border-[var(--color-border)] flex flex-col md:flex-row items-center justify-between gap-4 shadow-warm"
        >
          {/* Recherche */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-[#2563eb] absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher un cours (Java, Docker, Ansible...)"
              className="w-full pl-10 pr-4 py-2.5 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[#2563eb] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
            />
          </div>

          {/* Filtres par Niveau */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <Filter className="w-4 h-4 text-[#2563eb] shrink-0" />
            <span className="text-xs font-bold text-[var(--color-text)] shrink-0">Niveau :</span>
            {['Tous', 'Débutant', 'Intermédiaire', 'Avancé'].map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  selectedLevel === level
                    ? 'bg-[#2563eb] text-white shadow-warm'
                    : 'glass-panel text-[var(--color-text)] hover:border-[#2563eb]/40'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grille des 5 cours */}
        {loading ? (
          <div className="text-center py-16 text-[#2563eb] font-bold">Chargement des parcours...</div>
        ) : filteredCours.length === 0 ? (
          <div className="text-center py-16 glass-card rounded-3xl p-8 space-y-2 border border-[var(--color-border)]">
            <p className="text-lg font-bold text-[var(--color-text)]">Aucun cours ne correspond à votre recherche.</p>
            <p className="text-xs text-[var(--color-text-muted)]">Essayez un autre mot-clé ou réinitialisez les filtres.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredCours.map((cours, idx) => {
                const userProgress = userProgressMap[cours.id_cours] || 0;
                const isStarted = userProgress > 0;

                return (
                  <motion.div
                    key={cours.id_cours}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={{
                      y: -8,
                      scale: 1.01,
                      transition: { duration: 0.2 },
                    }}
                    className="glass-card rounded-3xl p-7 flex flex-col justify-between border border-[var(--color-border)] hover:border-[#2563eb]/40 shadow-warm hover:shadow-warm-lg transition-all group"
                  >
                    <div>
                      {/* Top Row: Logo Techno SVG + Badge Niveau */}
                      <div className="flex items-center justify-between mb-5">
                        <TechLogo iconName={cours.icon} size={56} />
                        <span className="text-xs font-bold text-[#2563eb] bg-[#2563eb]/10 px-3 py-1 rounded-full">
                          {cours.niveau}
                        </span>
                      </div>

                      {/* Categorie & Titre */}
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb]">
                        {cours.categorie}
                      </span>
                      <h3 className="text-xl font-bold text-[var(--color-text)] mt-1 mb-3 group-hover:text-[#2563eb] transition-colors">
                        {cours.titre}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-6">
                        {cours.description}
                      </p>
                    </div>

                    {/* Progression & Actions */}
                    <div className="pt-4 border-t border-[var(--color-border)] space-y-4">
                      
                      {/* Barre de progression de l'utilisateur si commencé */}
                      {isStarted && (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-[var(--color-text-muted)]">Votre Progression</span>
                            <span className="text-[#2563eb]">{userProgress}%</span>
                          </div>
                          <div className="w-full bg-[#2563eb]/10 h-2 rounded-full overflow-hidden">
                            <div
                              className="bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] h-full rounded-full transition-all duration-500"
                              style={{ width: `${userProgress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-xs font-medium text-[var(--color-text-muted)]">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-[#2563eb]" />
                          {cours.lecons?.length || 5} Leçons
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#2563eb]" />
                          ~3 Horaires
                        </span>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate(`/cours/${cours.id_cours}`)}
                        className="w-full py-3.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e40af] text-white font-bold text-sm rounded-2xl shadow-warm flex items-center justify-center gap-2 transition-all"
                      >
                        <span>{isStarted ? "Continuer le cours" : "Commencer le cours"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>

                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
