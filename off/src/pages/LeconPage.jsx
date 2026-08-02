import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Award,
  Volume2,
  MessageSquare,
  HelpCircle,
  Users,
  Video,
  UserPlus
} from 'lucide-react';
import toast from 'react-hot-toast';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FocusTimer from '../components/ui/FocusTimer';
import SonToggle from '../components/ui/SonToggle';
import ExercicesList from '../components/exercices/ExercicesList';
import EvaluationModal from '../components/evaluation/EvaluationModal';
import QuizFinal from '../components/quiz/QuizFinal';

import { getCoursById, getLeconById } from '../firebase/coursService';
import { useProgression } from '../hooks/useProgression';
import { useAgent } from '../context/AgentContext';
import { useAuth } from '../context/AuthContext';
import { updateCourseActuel, watchAllOnlineUsers } from '../firebase/presenceService';
import { creerSessionConference } from '../services/videoConferenceService';


export default function LeconPage() {
  const { id_cours, id_lecon } = useParams();
  const navigate = useNavigate();
  const { toggleChat } = useAgent();

  const { currentUser } = useAuth();
  const [cours, setCours] = useState(null);
  const [lecon, setLecon] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modals Phase 6 & 7
  const [isEvalOpen, setIsEvalOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);

  // Hook Progression
  const { leconsCompletees } = useProgression(id_cours);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const cData = await getCoursById(id_cours);
      const lData = await getLeconById(id_cours, id_lecon);
      setCours(cData);
      setLecon(lData);
      setLoading(false);

      setIsEvalOpen(false);
      setIsQuizOpen(false);

      if (currentUser && cData && lData) {
        updateCourseActuel(currentUser.uid, `${cData.titre} — ${lData.titre}`);
      }
    }
    load();
  }, [id_cours, id_lecon, currentUser]);

  useEffect(() => {
    const unsub = watchAllOnlineUsers((users) => {
      setOnlineUsers(users.filter((u) => u.uid !== currentUser?.uid));
    });
    return () => unsub();
  }, [currentUser]);

  const handleStartVideoWithUser = async (userId) => {
    setIsInviteModalOpen(false);
    const sessionId = await creerSessionConference(currentUser.uid, userId, cours?.titre || 'Leçon');
    if (sessionId) {
      navigate(`/video-conference/${sessionId}`);
    }
  };

  const handleMessageUser = (userId) => {
    setIsInviteModalOpen(false);
    navigate(`/messagerie?user=${userId}&cours=${id_cours}`);
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center font-bold text-[#1d4ed8]">
        Chargement de la leçon...
      </div>
    );
  }

  if (!cours || !lecon) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-[var(--color-text)]">Leçon non trouvée.</h2>
        <Link to={`/cours/${id_cours}`} className="mt-4 text-sm font-bold text-[#1d4ed8] hover:underline">
          Retour au détail du cours
        </Link>
      </div>
    );
  }

  const currentIndex = cours.lecons.findIndex((l) => l.id_lecon === id_lecon);
  const prevLecon = currentIndex > 0 ? cours.lecons[currentIndex - 1] : null;
  const nextLecon = currentIndex < cours.lecons.length - 1 ? cours.lecons[currentIndex + 1] : null;
  const isCurrentCompleted = leconsCompletees.includes(id_lecon);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col justify-between selection:bg-[#2563eb] selection:text-[var(--color-bg)]">
      <Navbar />

      <FocusTimer defaultMinutes={25} />

      {/* HEADER DE LEÇON STICKY AVEC SON TOGGLE */}
      <div className="bg-[var(--color-bg)] border-b border-[#2563eb]/20 py-4 px-4 sm:px-8 sticky top-20 z-30 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1d4ed8]">
              <Link to={`/cours/${id_cours}`} className="hover:underline flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                {cours.titre}
              </Link>
              <span>•</span>
              <span>Leçon {lecon.ordre} / {cours.lecons?.length}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] tracking-tight">
              {lecon.titre}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* SonToggle Phase 6 */}
            <SonToggle />

            {/* Bouton Inviter à étudier ensemble (Phase 7) */}
            <button
              onClick={() => setIsInviteModalOpen(true)}
              className="px-3.5 py-2 bg-[#2563eb] text-white text-xs font-bold rounded-xl shadow-warm flex items-center gap-1.5 hover:bg-[#1d4ed8] transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              <span className="hidden sm:inline">Étudier à deux</span>
            </button>

            {/* Bouton Poser une question à l'IA */}
            <button
              onClick={toggleChat}
              className="px-4 py-2 bg-[var(--color-bg)] text-[var(--color-bg)] text-xs font-bold rounded-xl shadow-warm flex items-center gap-1.5 hover:bg-[#1d4ed8] transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#2563eb]" />
              <span>Question IA</span>
            </button>

            {isCurrentCompleted ? (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-100 border border-green-300 text-green-800 rounded-full text-xs font-bold shrink-0">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>Terminée</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2563eb]/15 border border-[#2563eb]/30 text-[#1d4ed8] rounded-full text-xs font-bold shrink-0">
                <Clock className="w-4 h-4 animate-spin-slow" />
                <span>En cours</span>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* CONTENU PRINCIPAL PAR ORDRE : CONTENU -> EXERCICES -> ÉVALUATION -> QUIZ */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 space-y-10">
            
            {/* 1. CONTENU DE LA LEÇON */}
            <motion.article
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-3xl p-6 sm:p-10 border border-[#2563eb]/30 shadow-warm space-y-6 text-[var(--color-text)]"
            >
              <div
                dangerouslySetInnerHTML={{ __html: lecon.contenu }}
                className="space-y-4 leading-relaxed font-normal [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-[var(--color-text)] [&_h2]:mt-6 [&_h2]:mb-3 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#1d4ed8] [&_h3]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_code]:bg-[#2563eb]/15 [&_code]:text-[#1d4ed8] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:font-mono [&_code]:text-sm"
              />

              <div className="mt-8 space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#1d4ed8] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#2563eb]" />
                  <span>Code de Démonstration</span>
                </h4>
                <div className="rounded-2xl overflow-hidden shadow-lg border border-[#2563eb]/30">
                  <SyntaxHighlighter
                    language={id_cours.includes('java') ? 'java' : id_cours.includes('php') ? 'php' : id_cours.includes('docker') ? 'dockerfile' : 'yaml'}
                    style={vscDarkPlus}
                    customStyle={{ margin: 0, padding: '1.25rem', fontSize: '0.875rem' }}
                  >
                    {lecon.contenu.match(/<pre><code>([\s\S]*?)<\/code><\/pre>/)?.[1]?.replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim() ||
                      `// Code démonstration
public class MiBosy {
    public static void main(String[] args) {
        System.out.println("Phase 6 Validée avec succès !");
    }
}`}
                  </SyntaxHighlighter>
                </div>
              </div>
            </motion.article>

            {/* 2. EXERCICES PRATIQUES (ExercicesList Phase 6) */}
            <ExercicesList exercices={lecon.exercices || []} />

            {/* 3. ÉVALUATION ET 4. QUIZ FINAL */}
            <div className="glass-panel rounded-3xl p-8 border border-[#2563eb]/40 shadow-warm text-center space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#1d4ed8] to-[#2563eb] flex items-center justify-center text-[var(--color-bg)] mx-auto shadow-warm">
                <Award className="w-7 h-7" />
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-extrabold text-[var(--color-text)]">Validation & Certification de la Leçon</h3>
                <p className="text-sm text-[var(--color-text)]/70 max-w-md mx-auto">
                  Passez l'évaluation officielle pour valider la leçon, puis débloquez le Quiz Final interactif avec mascotte 3D.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEvalOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-[var(--color-bg)] font-extrabold text-base rounded-2xl shadow-warm flex items-center justify-center gap-2 border border-white/20"
                >
                  <Award className="w-5 h-5" />
                  <span>3. Passer l'Évaluation Certifiante</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsQuizOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 bg-[var(--color-bg)] text-[var(--color-bg)] font-extrabold text-base rounded-2xl shadow-warm flex items-center justify-center gap-2 border border-[#2563eb]/40"
                >
                  <Sparkles className="w-5 h-5 text-[#2563eb]" />
                  <span>4. Lancer le Quiz Final (Mascotte 3D)</span>
                </motion.button>
              </div>
            </div>

            {/* NAVIGATION INTER-LEÇONS */}
            <div className="flex items-center justify-between pt-6 border-t border-[#2563eb]/20">
              {prevLecon ? (
                <button
                  onClick={() => navigate(`/cours/${id_cours}/lecon/${prevLecon.id_lecon}`)}
                  className="px-5 py-3 glass-card text-xs font-bold text-[var(--color-text)] rounded-2xl flex items-center gap-2 hover:border-[#2563eb] transition-all"
                >
                  <ArrowLeft className="w-4 h-4 text-[#2563eb]" />
                  <span>Leçon précédente</span>
                </button>
              ) : (
                <div />
              )}

              {nextLecon ? (
                <button
                  onClick={() => navigate(`/cours/${id_cours}/lecon/${nextLecon.id_lecon}`)}
                  className="px-6 py-3 bg-[#2563eb] text-[var(--color-bg)] text-xs font-bold rounded-2xl shadow-warm flex items-center gap-2 hover:bg-[#1d4ed8] transition-all"
                >
                  <span>Leçon suivante</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => navigate(`/cours/${id_cours}`)}
                  className="px-6 py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-[var(--color-bg)] text-xs font-extrabold rounded-2xl shadow-warm"
                >
                  Voir le diplôme 🎉
                </button>
              )}
            </div>

          </div>

          {/* SIDEBAR NAVIGATION DROITE */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card rounded-3xl p-6 border border-[#2563eb]/30 shadow-warm sticky top-36 space-y-4">
              
              <div className="flex items-center justify-between border-b border-[#2563eb]/20 pb-3">
                <h3 className="text-base font-extrabold text-[var(--color-text)]">Leçons du cours</h3>
                <span className="text-xs font-bold text-[#1d4ed8]">
                  {leconsCompletees.length} / {cours.lecons?.length} Faites
                </span>
              </div>

              <div className="space-y-2">
                {cours.lecons?.map((l, idx) => {
                  const isCurrent = l.id_lecon === id_lecon;
                  const isDone = leconsCompletees.includes(l.id_lecon);

                  return (
                    <button
                      key={l.id_lecon}
                      onClick={() => navigate(`/cours/${id_cours}/lecon/${l.id_lecon}`)}
                      className={`w-full text-left p-3.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-between border ${
                        isCurrent
                          ? 'bg-[#2563eb] text-[var(--color-bg)] border-[#2563eb] shadow-warm'
                          : isDone
                          ? 'bg-green-50 text-green-800 border-green-200 hover:border-green-400'
                          : 'glass-panel text-[var(--color-text)]/80 hover:border-[#2563eb]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="truncate max-w-[160px] sm:max-w-xs">{l.titre}</span>
                      </div>

                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 opacity-40 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* MODAL ÉVALUATION CERTIFIANTE */}
      <EvaluationModal
        isOpen={isEvalOpen}
        onClose={() => setIsEvalOpen(false)}
        coursId={id_cours}
        leconObj={lecon}
        onPassed={() => toast.success("Évaluation réussie avec succès !")}
      />

      {/* MODAL QUIZ FINAL 3D */}
      <QuizFinal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        coursId={id_cours}
        leconObj={lecon}
        onReviewLesson={() => setIsQuizOpen(false)}
      />

      {/* MODAL INVITATION COLLABORATION (Phase 7) */}
      <AnimatePresence>
        {isInviteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-[#2563eb]/30"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#2563eb]" />
                  Étudier cette leçon à deux
                </h3>
                <button
                  onClick={() => setIsInviteModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 font-bold"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-gray-500 mb-4">
                Choisis un camarade en ligne pour réviser <span className="font-semibold text-gray-700">{lecon?.titre}</span> via appel vidéo ou messagerie.
              </p>

              {onlineUsers.length === 0 ? (
                <div className="p-6 text-center bg-gray-50 rounded-2xl border border-dashed text-xs text-gray-400">
                  Aucun camarade n'est actuellement en ligne.
                </div>
              ) : (
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {onlineUsers.map((u) => (
                    <div
                      key={u.uid}
                      className="p-3 bg-[var(--color-bg)]/60 hover:bg-[#2563eb]/10 rounded-2xl border border-gray-100 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={u.photo_profil_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                          alt={u.username}
                          className="w-9 h-9 rounded-full object-cover border border-[#2563eb]/30"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-gray-800 truncate">{u.username || 'Camarade'}</p>
                          <p className="text-[10px] text-green-600 font-medium">En ligne</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleStartVideoWithUser(u.uid)}
                          className="px-2.5 py-1.5 bg-[#2563eb] text-white text-[11px] font-bold rounded-xl hover:bg-[#1d4ed8] transition-colors flex items-center gap-1"
                        >
                          <Video className="w-3.5 h-3.5" />
                          Vidéo
                        </button>
                        <button
                          onClick={() => handleMessageUser(u.uid)}
                          className="px-2.5 py-1.5 bg-gray-800 text-white text-[11px] font-bold rounded-xl hover:bg-gray-900 transition-colors flex items-center gap-1"
                        >
                          Message
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
