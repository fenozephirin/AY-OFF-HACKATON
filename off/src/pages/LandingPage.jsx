import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Coffee,
  Server,
  Container,
  Code2,
  Database,
  CheckCircle2,
  Zap,
  Users,
  Award,
  BookOpen,
  GraduationCap,
  PlayCircle,
  Layers,
  Target,
  TrendingUp,
  Sun,
  Moon,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroCanvas from '../components/3d/HeroCanvas';
import TechLogo from '../components/ui/TechLogo';
import InteractiveBackground from '../components/ui/InteractiveBackground';
import FloatingBooks from '../components/ui/FloatingBooks';
import { COURSES } from '../constants/courses';
import { useTheme } from '../context/ThemeContext';

// Mapping des icônes par nom
const iconMap = {
  Coffee: Coffee,
  Server: Server,
  Container: Container,
  Code2: Code2,
  Database: Database,
};

export default function LandingPage() {
  const navigate = useNavigate();
  const { toggleTheme, isDark } = useTheme();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] selection:bg-[#2563eb] selection:text-white transition-colors duration-300 relative overflow-x-hidden">
      <InteractiveBackground />
      <FloatingBooks />
      <Navbar />

      {/* ==================================================================== */}
      {/* HERO SECTION                                                          */}
      {/* ==================================================================== */}
      <section className="relative pt-8 pb-20 md:pt-16 md:pb-32 overflow-hidden">

        {/* Arrière-plan décoratif subtil */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#2563eb]/6 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-[#3b82f6]/4 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Texte & Call to Action Hero (7 cols) */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="lg:col-span-7 space-y-8 text-center lg:text-left z-10"
            >
              {/* Badge animé supérieur */}
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-[#2563eb]/20 shadow-warm">
                <Sparkles className="w-4 h-4 text-[#2563eb] animate-pulse" />
                <span className="text-xs font-bold text-[#2563eb] uppercase tracking-wider">
                  Plateforme d'Ingénierie & Développement
                </span>
              </motion.div>

              {/* Titre Principal */}
              <motion.h1
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1]"
              >
                Fais passer tes compétences au {' '}
                <span className="text-gradient">
                  niveau supérieur
                </span>{' '}
              </motion.h1>

              {/* Sous-titre */}
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl text-[var(--color-text-muted)] max-w-2xl font-normal leading-relaxed"
              >
                Maîtrisez <strong className="text-[var(--color-text)]">Java Spring Boot</strong>, <strong className="text-[var(--color-text)]">Ansible</strong>, <strong className="text-[var(--color-text)]">Docker/K8s</strong>, <strong className="text-[var(--color-text)]">Symfony</strong> et <strong className="text-[var(--color-text)]">Databases</strong> — en construisant de vrais systèmes, pas des tutoriels à oublier le lendemain.
              </motion.p>

              {/* Boutons CTA */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
              >
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 15px 35px -5px rgba(37, 99, 235, 0.5)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/register')}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-base rounded-2xl shadow-warm flex items-center justify-center gap-3 transition-all border border-white/20 group"
                >
                  <span>Démarrer maintenant</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </motion.button>

                <motion.a
                  href="#courses"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto px-7 py-4 glass-card text-[var(--color-text)] font-semibold text-base rounded-2xl flex items-center justify-center gap-2 hover:border-[#2563eb]/50 transition-all"
                >
                  <PlayCircle className="w-5 h-5 text-[#2563eb]" />
                  <span>Voir les parcours</span>
                </motion.a>
              </motion.div>

              {/* Proof Points */}
              <motion.div variants={itemVariants} className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-[var(--color-text-muted)] font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563eb]" />
                  <span>Projets en production réelle</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563eb]" />
                  <span>Parcours structurés par niveau</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563eb]" />
                  <span>Certifications vérifiables</span>
                </div>
              </motion.div>

              {/* Theme Toggle sur la Landing Page */}
              <motion.div variants={itemVariants} className="pt-2 flex items-center justify-center lg:justify-start">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl glass-card border border-[#2563eb]/20 text-xs font-semibold text-[var(--color-text-muted)] hover:border-[#2563eb]/40 hover:text-[var(--color-text)] transition-all"
                >
                  {isDark ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                      <span>Mode clair</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-[#2563eb]" />
                      <span>Mode sombre</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Canvas 3D Animé (5 cols) */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="lg:col-span-5 relative"
            >
              <HeroCanvas />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* STATS RAPIDES                                                         */}
      {/* ==================================================================== */}
      <section className="py-10 border-y border-[#2563eb]/10 bg-[var(--color-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '5', label: 'Parcours Tech', icon: Layers },
              { value: '94+', label: 'Modules de Formation', icon: BookOpen },
              { value: '167h', label: 'de Pratique Intensive', icon: Target },
              { value: '100%', label: 'Orienté Production', icon: TrendingUp },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-1"
              >
                <stat.icon className="w-5 h-5 text-[#2563eb] mx-auto mb-2 opacity-70" />
                <div className="text-2xl md:text-3xl font-extrabold text-[var(--color-text)]">{stat.value}</div>
                <div className="text-xs font-medium text-[var(--color-text-muted)]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION DES COURS                                                     */}
      {/* ==================================================================== */}
      <section id="courses" className="py-24 relative">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header section */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-[#2563eb] uppercase tracking-widest bg-[#2563eb]/10 px-4 py-1.5 rounded-full inline-block">
              Parcours Professionnels
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)]">
              Les 5 piliers de l'ingénierie logicielle moderne
            </h2>
            <p className="text-base text-[var(--color-text-muted)] leading-relaxed">
              Des parcours conçus pour aller directement à l'essentiel — par des ingénieurs qui ont survécu aux systèmes en production.
            </p>
          </div>

          {/* Grid des cours */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course, idx) => {
              const IconComponent = iconMap[course.iconName] || BookOpen;

              return (
                <motion.div
                  key={course.id}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.25, ease: 'easeOut' },
                  }}
                  className="glass-card rounded-3xl p-7 flex flex-col justify-between relative group border border-[var(--color-border)] hover:border-[#2563eb]/40 hover:shadow-warm transition-all"
                >
                  {/* Popular tag */}
                  {course.popular && (
                    <div className="absolute -top-3 right-6 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
                      Populaire
                    </div>
                  )}

                  <div>
                    {/* Top row: Tech Logo SVG + Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <TechLogo iconName={course.iconName} size={56} />
                      <span className="text-xs font-semibold text-[#2563eb] bg-[#2563eb]/10 px-3 py-1 rounded-lg">
                        {course.badge}
                      </span>
                    </div>

                    {/* Category & Title */}
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb]/70">
                      {course.category}
                    </span>
                    <h3 className="text-xl font-bold text-[var(--color-text)] mt-1 mb-3 group-hover:text-[#2563eb] transition-colors">
                      {course.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-6">
                      {course.description}
                    </p>
                  </div>

                  {/* Course stats & CTA */}
                  <div className="pt-4 border-t border-[var(--color-border)] space-y-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-[var(--color-text-muted)]">
                      <span>{course.modulesCount} Modules</span>
                      <span>•</span>
                      <span>{course.hoursCount}h de Pratique</span>
                      <span>•</span>
                      <span className="text-[#2563eb]">{course.level}</span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate('/register')}
                      className="w-full py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e40af] text-white font-bold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                    >
                      <span>Voir le programme</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION FONCTIONNALITÉS                                               */}
      {/* ==================================================================== */}
      <section id="features" className="py-24 bg-[var(--color-secondary)]">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-[#2563eb] uppercase tracking-widest bg-[#2563eb]/10 px-4 py-1.5 rounded-full inline-block">
              Ce que vous gagnez
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)]">
              Construit pour ceux qui veulent aller loin
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <motion.div
              whileInView={{ y: 0, opacity: 1 }}
              initial={{ y: 30, opacity: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-3xl border border-[var(--color-border)] space-y-4 hover:border-[#2563eb]/30 hover:shadow-warm transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-text)]">Apprentissage par la pratique</h3>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                Fini les slides PowerPoint interminables. Vous construisez, déployez, cassez et réparez — exactement comme en entreprise. La théorie vient après l'expérience.
              </p>
            </motion.div>

            <motion.div
              whileInView={{ y: 0, opacity: 1 }}
              initial={{ y: 30, opacity: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-3xl border border-[var(--color-border)] space-y-4 hover:border-[#2563eb]/30 hover:shadow-warm transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-text)]">Labs & Architectures Réelles</h3>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                Microservices, pipelines CI/CD, clusters Kubernetes, bases de données en production. Des environnements qui ressemblent à ce que vous trouverez dans votre prochain poste.
              </p>
            </motion.div>

            <motion.div
              whileInView={{ y: 0, opacity: 1 }}
              initial={{ y: 30, opacity: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-3xl border border-[var(--color-border)] space-y-4 hover:border-[#2563eb]/30 hover:shadow-warm transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-text)]">Certifications Vérifiables</h3>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                Des badges de compétences et des certificats qui prouvent ce que vous savez réellement faire — pas juste ce que vous avez regardé. Vos recruteurs feront la différence.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* CTA FINAL                                                             */}
      {/* ==================================================================== */}
      <section className="py-24 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl p-10 md:p-16 overflow-hidden bg-gradient-to-br from-[#1e3a8a] via-[#2563eb] to-[#1d4ed8] text-white shadow-warm-lg"
        >
          {/* Décorations d'arrière-plan */}
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-6">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Votre prochaine augmentation de salaire commence ici.
            </h2>
            <p className="text-lg text-white/85 font-medium leading-relaxed">
              Les développeurs qui maîtrisent Java, DevOps et Cloud sont recrutés en 48h. Ceux qui hésitent encore regardent leurs collègues progresser.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/register')}
                className="px-8 py-4 bg-white text-[#1d4ed8] font-extrabold text-base rounded-2xl shadow-lg flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
              >
                <span>Démarrer ma montée en compétences</span>
                <ArrowRight className="w-5 h-5 text-[#2563eb]" />
              </motion.button>
              <motion.a
                href="#courses"
                whileHover={{ scale: 1.03 }}
                className="px-7 py-4 border-2 border-white/30 text-white font-semibold text-base rounded-2xl flex items-center justify-center gap-2 hover:border-white/60 hover:bg-white/5 transition-all"
              >
                <span>Explorer les parcours</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
