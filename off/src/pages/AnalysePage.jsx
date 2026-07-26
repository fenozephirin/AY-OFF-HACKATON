import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from 'recharts';
import {
  CheckCircle2,
  Target,
  Sparkles,
  ArrowRight,
  Lightbulb,
  Rocket,
  BookOpen,
  Compass,
  Bot,
  BarChart2,
} from 'lucide-react';

import Footer from '../components/layout/Footer';
import BingoHead3D from '../components/3d/BingoHead3D';
import TechLogo from '../components/ui/TechLogo';
import { useAnalyseIA } from '../hooks/useAnalyseIA';
import soundService from '../services/soundService';

// ── Tooltip radar personnalisé ─────────────────────────────────────────────────
function RadarTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { subject, score } = payload[0]?.payload || {};
  return (
    <div className="glass-hero rounded-2xl px-4 py-3 border border-[#2563eb]/25 shadow-warm-lg text-sm">
      <p className="font-extrabold text-[var(--color-text)]">{subject}</p>
      <p className="text-[#2563eb] font-bold">{score}%</p>
    </div>
  );
}

// ── Son de chargement IA (au mont de la page) ─────────────────────────────────
function useAnalyseSounds(loading) {
  const hasPlayedThinking = useRef(false);
  const hasPlayedSuccess = useRef(false);

  useEffect(() => {
    if (loading && !hasPlayedThinking.current) {
      hasPlayedThinking.current = true;
      soundService.playThinking();
    }
    if (!loading && hasPlayedThinking.current && !hasPlayedSuccess.current) {
      hasPlayedSuccess.current = true;
      soundService.playSuccess();
    }
  }, [loading]);
}

// ── Mapper id_cours → iconName TechLogo ───────────────────────────────────────
function getTechIcon(idCours = '') {
  const id = idCours.toLowerCase();
  if (id.includes('java') || id.includes('spring')) return 'Coffee';
  if (id.includes('ansible')) return 'Server';
  if (id.includes('docker') || id.includes('kubernetes')) return 'Container';
  if (id.includes('php') || id.includes('symfony')) return 'Code2';
  if (id.includes('oracle') || id.includes('sql')) return 'Database';
  return 'Coffee'; // fallback Spring
}

// ── Écran de chargement ───────────────────────────────────────────────────────
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col items-center justify-center gap-6 relative overflow-hidden transition-colors duration-300">
      {/* Halo de fond Bleu Royal */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2563eb]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-56 h-56 bg-[#60a5fa]/10 rounded-full blur-2xl pointer-events-none" />

      <BingoHead3D isLoading={true} height="300px" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-hero rounded-3xl px-8 py-5 border border-[#2563eb]/20 shadow-warm-lg text-center max-w-sm space-y-3"
      >
        <div className="flex items-center justify-center gap-2">
          <Bot className="w-5 h-5 text-[#2563eb]" />
          <span className="text-sm font-extrabold text-[var(--color-text)]">Bingo analyse votre profil</span>
        </div>
        <p className="text-xs text-[var(--color-text-muted)] font-medium">
          Cartographie de vos compétences en cours · calcul des axes prioritaires...
        </p>
        {/* Barre de chargement */}
        <div className="h-1.5 progress-track rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#f59e0b] via-[#2563eb] to-[#60a5fa] rounded-full"
            initial={{ x: '-100%' }}
            animate={{ x: '150%' }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </div>
  );
}

// ── Page principale ────────────────────────────────────────────────────────────
export default function AnalysePage() {
  const navigate = useNavigate();
  const {
    radarData,
    pointsForts,
    axesAmelioration,
    suggestions,
    miniProjet,
    resumeGlobal,
    loading,
  } = useAnalyseIA();

  // Sons de chargement et résultats
  useAnalyseSounds(loading);

  if (loading) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col justify-between transition-colors duration-300">
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">

        {/* ── HEADER ── */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-[#2563eb]/25 shadow-warm"
          >
            <Sparkles className="w-4 h-4 text-[#2563eb] animate-pulse" />
            <span className="text-xs font-bold text-[#2563eb] uppercase tracking-wider">
              Bilan Pédagogique Intelligent · Bingo IA
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight"
          >
            <span className="text-gradient">Bingo</span>, votre meilleur allié
          </motion.h1>

          {/* Tête 3D satisfaite */}
          <BingoHead3D isLoading={false} height="260px" />
        </div>

        {/* ── RÉSUMÉ IA BINGO ── */}
        {resumeGlobal && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-hero rounded-3xl p-6 sm:p-8 border border-[#2563eb]/20 shadow-warm-lg flex flex-col sm:flex-row items-start gap-5 relative overflow-hidden"
          >
            {/* Halo déco */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#2563eb]/8 rounded-full blur-2xl pointer-events-none" />

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] flex items-center justify-center text-white shrink-0 shadow-warm">
              <Bot className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold text-[#2563eb] uppercase tracking-widest">
                Synthèse Bingo IA
              </h3>
              <p className="text-base font-medium text-[var(--color-text)] leading-relaxed italic">
                "{resumeGlobal}"
              </p>
            </div>
          </motion.div>
        )}

        {/* ── A) RADAR — Cartographie moderne ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/20 text-[#2563eb] text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Cartographie Technologique</span>
            </div>
            <h2 className="text-2xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
              <BarChart2 className="w-6 h-6 text-[#2563eb]" />
              <span>Vos Compétences</span>
            </h2>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
              Ce graphique interactif évalue vos maîtrises sur les piliers de la plateforme,
              calculées par Bingo IA en temps réel.
            </p>
            {/* Légende scores */}
            <div className="flex flex-wrap gap-2 pt-1">
              {radarData.map((d, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-card border border-[var(--color-border)] text-xs font-semibold"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: `hsl(${220 + i * 20}, 80%, ${55 + i * 4}%)` }}
                  />
                  {d.subject}: <strong className="text-[#2563eb]">{d.score}%</strong>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 glass-card rounded-3xl p-6 border border-[var(--color-border)] shadow-warm-lg h-[360px] relative overflow-hidden">
            {/* Halo intérieur */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#2563eb]/4 to-transparent pointer-events-none rounded-3xl" />
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="72%" data={radarData}>
                <defs>
                  <radialGradient id="radarFill" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0.1} />
                  </radialGradient>
                </defs>
                <PolarGrid
                  stroke="rgba(37,99,235,0.12)"
                  gridType="polygon"
                />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{
                    fontSize: 12,
                    fontWeight: '700',
                    fill: 'var(--color-text)',
                  }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: 'rgba(100,116,139,0.8)' }}
                  axisLine={false}
                />
                <Radar
                  name="Mon Niveau"
                  dataKey="score"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fill="url(#radarFill)"
                  dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, fill: '#2563eb', stroke: '#fff', strokeWidth: 2 }}
                />
                <Tooltip content={<RadarTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── B & C) POINTS FORTS / AXES ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Points Forts */}
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              <span>Points Forts Identifiés</span>
            </h2>
            <div className="space-y-3">
              {pointsForts.map((pt, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="glass-card rounded-2xl p-5 border border-emerald-300/35 dark:border-emerald-700/35 shadow-warm space-y-3 hover:border-emerald-400/60 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm text-emerald-700 dark:text-emerald-300">
                      {pt.competence}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-xs shadow-sm">
                        {pt.score}%
                      </span>
                    </div>
                  </div>
                  {/* Mini barre de progression */}
                  <div className="h-1.5 progress-track rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${pt.score}%`,
                        background: 'linear-gradient(90deg, #10b981, #34d399)',
                        boxShadow: '0 0 8px rgba(16,185,129,0.4)',
                      }}
                    />
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] font-medium leading-relaxed">
                    {pt.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Axes d'Amélioration */}
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#2563eb] flex items-center gap-2">
              <Target className="w-6 h-6 text-[#2563eb]" />
              <span>Axes à Renforcer</span>
            </h2>
            <div className="space-y-3">
              {axesAmelioration.map((ax, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="glass-card rounded-2xl p-5 border border-[var(--color-border)] shadow-warm space-y-3 hover:border-[#2563eb]/40 transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm text-[var(--color-text)]">
                      {ax.competence}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#2563eb] text-white font-extrabold text-xs shadow-sm">
                      {ax.score}%
                    </span>
                  </div>
                  {/* Mini barre */}
                  <div className="h-1.5 progress-track rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${ax.score}%`,
                        background: 'linear-gradient(90deg, #2563eb, #60a5fa)',
                        boxShadow: '0 0 8px rgba(37,99,235,0.4)',
                      }}
                    />
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] font-medium leading-relaxed">
                    {ax.conseil}
                  </p>
                  <button
                    onClick={() => navigate('/cours')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563eb] hover:gap-2.5 transition-all pt-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Revoir cette leçon</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ── D) SUGGESTIONS BINGO ── */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] flex items-center justify-center text-white font-bold shadow-warm">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[var(--color-text)]">
                Bingo vous recommande…
              </h2>
              <p className="text-xs text-[var(--color-text-muted)]">
                Parcours ciblés sur vos besoins réels
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {suggestions.map((sug, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass-card rounded-3xl p-6 border border-[var(--color-border)] shadow-warm flex flex-col justify-between gap-5 hover:border-[#2563eb]/35 transition-all group"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase text-[#2563eb] bg-[#2563eb]/10 px-2.5 py-1 rounded-full border border-[#2563eb]/15">
                      Priorité {sug.priorite}
                    </span>
                    <div className="shrink-0">
                      <TechLogo iconName={sug.icon || getTechIcon(sug.id_cours)} size={38} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-base font-bold text-[var(--color-text)]">
                      {sug.id_cours}
                    </h4>
                    <p className="text-xs text-[var(--color-text-muted)] leading-relaxed line-clamp-3">
                      {sug.raison}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate(`/cours/${sug.id_cours}`)}
                  className="w-full py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-warm transition-all flex items-center justify-center gap-1.5 group-hover:shadow-warm-lg"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Commencer la révision</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── E) MINI-PROJET SUGGÉRÉ — Carte moderne & aérée ── */}
        {miniProjet && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] flex items-center justify-center text-white shadow-warm">
                <Rocket className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-[var(--color-text)]">
                  Mini-Projet Suggéré
                </h2>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Conçu par Bingo d'après votre profil de compétences
                </p>
              </div>
            </div>

            {/* ── Carte raffinée ── */}
            <div className="glass-hero rounded-3xl border border-[#2563eb]/20 shadow-warm-lg overflow-hidden relative">
              {/* Bande décorative supérieure */}
              <div className="h-1.5 bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#2563eb]" />

              <div className="p-7 sm:p-9 space-y-7">

                {/* En-tête de carte */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#2563eb]">
                      Projet Intégrateur · Bingo IA
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)]">
                      {miniProjet.titre}
                    </h3>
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

                {/* Description concise */}
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-2xl">
                  {miniProjet.description}
                </p>

                {/* Étapes — Timeline horizontale */}
                {miniProjet.etapes?.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#2563eb]">
                      Étapes Clés
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {miniProjet.etapes.map((etape, eIdx) => (
                        <div
                          key={eIdx}
                          className="flex items-center gap-2 px-4 py-2 rounded-2xl glass-panel border border-[var(--color-border)] text-xs font-semibold text-[var(--color-text)]"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-[9px] shrink-0">
                            {eIdx + 1}
                          </span>
                          <span>{etape}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Pied de carte */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[var(--color-border)]">
                  {/* Tech badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    {miniProjet.technologies?.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-xl glass-panel border border-[#2563eb]/20 text-[#2563eb] text-xs font-bold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => navigate('/miniprojet')}
                    className="px-7 py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-extrabold text-xs rounded-xl shadow-warm flex items-center gap-2 hover:shadow-warm-lg hover:opacity-95 transition-all shrink-0"
                  >
                    <span>Lancer ce projet</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

      </main>

      <Footer />
    </div>
  );
}
