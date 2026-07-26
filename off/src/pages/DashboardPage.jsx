import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import {
  Sparkles, Flame, BookOpen, Clock, Award, CheckSquare, Square, Plus, Bell,
  ArrowRight, TrendingUp, User, Zap, Target, Video, Users, UserCheck, ShieldCheck,
  ShieldAlert, Lock, Phone
} from 'lucide-react';
import toast from 'react-hot-toast';

import Footer from '../components/layout/Footer';
import Mascot3D from '../components/3d/Mascot3D';
import TechLogo from '../components/ui/TechLogo';
import RappelObjectif from '../components/ui/RappelObjectif';
import VideoCallModal from '../components/collaboration/VideoCallModal';
import { useAuth } from '../context/AuthContext';
import { COURS_DATA } from '../constants/coursData';
import {
  getStatistiquesUtilisateur, getActiviteHebdomadaire, getObjectifsJour,
  saveObjectif, updateObjectif, getAnnonces
} from '../firebase/dashboardService';
import { getProgressionUtilisateur } from '../firebase/progressionService';
import { genererMessageMotivant } from '../services/geminiService';
import { getOnlineFriends, createRoom, getRooms, requestJoinRoom } from '../services/apiService';

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({ leconsTerminees: 0, heuresTotales: 0, scoreMoyen: 0, quizReussis: 0 });
  const [activite, setActivite] = useState([]);
  const [objectifs, setObjectifs] = useState([]);
  const [annonces, setAnnonces] = useState([]);
  const [coursEnCours, setCoursEnCours] = useState([]);
  const [messageMotivant, setMessageMotivant] = useState('');
  const [newObjectifTexte, setNewObjectifTexte] = useState('');
  const [loading, setLoading] = useState(true);

  // Visio-conférence & Amis connectés
  const [onlineFriends, setOnlineFriends] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [newRoomName, setNewRoomName] = useState('');
  const [callModalState, setCallModalState] = useState({
    isOpen: false,
    callType: 'room',
    roomId: null,
    roomName: '',
    interlocuteur: null,
  });

  const streakDays = 8; // Exemple de streak consécutif (>7 pour le badge)

  const fetchRoomsAndOnlineFriends = async () => {
    try {
      const [friends, activeRooms] = await Promise.all([
        getOnlineFriends(),
        getRooms(),
      ]);
      setOnlineFriends(friends);
      setRooms(activeRooms);
    } catch (e) {
      console.warn('[Dashboard] Erreur chargement rooms/amis:', e.message);
    }
  };

  useEffect(() => {
    fetchRoomsAndOnlineFriends();
    const interval = setInterval(fetchRoomsAndOnlineFriends, 5000);
    return () => clearInterval(interval);
  }, []);

  // Action: Créer une room vidéo
  const handleCreateRoom = async (e) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    try {
      const room = await createRoom(newRoomName.trim());
      setNewRoomName('');
      toast.success(`Room "${room.name}" créée ! Vous êtes l'hôte.`);
      setCallModalState({
        isOpen: true,
        callType: 'room',
        roomId: room.id,
        roomName: room.name,
      });
      fetchRoomsAndOnlineFriends();
    } catch (err) {
      toast.error('Erreur lors de la création de la room.');
    }
  };

  // Action: Rejoindre ou Demander à rejoindre une room
  const handleJoinRoom = async (room) => {
    if (room.isHost || room.userStatus === 'approved') {
      // Directement entrer
      setCallModalState({
        isOpen: true,
        callType: 'room',
        roomId: room.id,
        roomName: room.name,
      });
      return;
    }

    try {
      const result = await requestJoinRoom(room.id);
      if (result.status === 'approved') {
        setCallModalState({
          isOpen: true,
          callType: 'room',
          roomId: room.id,
          roomName: room.name,
        });
      } else {
        toast.success('Demande transmise à l\'hôte ! Vous entrerez automatiquement dès son approbation.', {
          style: { background: '#1e293b', color: '#60a5fa', border: '1px solid #2563eb' }
        });
      }
      fetchRoomsAndOnlineFriends();
    } catch (err) {
      toast.error(err.message || 'Erreur lors de la demande d\'accès.');
    }
  };

  // Action: Lancer un appel 1-on-1 avec un ami
  const handleCallFriend = (friend, type = 'video') => {
    setCallModalState({
      isOpen: true,
      callType: type,
      interlocuteur: friend,
    });
  };

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      if (currentUser) {
        // 1. Récupérer stats & activité
        const s = await getStatistiquesUtilisateur(currentUser.uid);
        setStats(s);

        const act = await getActiviteHebdomadaire(currentUser.uid);
        setActivite(act);

        const objs = await getObjectifsJour(currentUser.uid);
        setObjectifs(objs);

        const anns = await getAnnonces();
        setAnnonces(anns);

        // 2. Progression des cours
        const progs = await getProgressionUtilisateur(currentUser.uid);
        const activeList = COURS_DATA.map((cours) => {
          const p = progs.find((item) => item.id_cours === cours.id_cours);
          return {
            ...cours,
            pourcentage: p ? p.pourcentage : (cours.id_cours === 'java-springboot' ? 40 : 0),
            leconsDone: p ? p.lecons_completees?.length || 0 : (cours.id_cours === 'java-springboot' ? 2 : 0)
          };
        }).filter((c) => c.pourcentage > 0);

        setCoursEnCours(activeList.length > 0 ? activeList : [COURS_DATA[0]]);

        // 3. Message motivant Gemini IA
        const msg = await genererMessageMotivant(
          currentUser.displayName || currentUser.username || "Développeur",
          streakDays
        );
        setMessageMotivant(msg);
      }
      setLoading(false);
    }

    loadDashboard();
  }, [currentUser]);

  // Ajouter un objectif du jour
  const handleAddObjectif = async (e) => {
    e.preventDefault();
    if (!newObjectifTexte.trim()) return;

    const created = await saveObjectif(currentUser?.uid, newObjectifTexte.trim());
    if (created) {
      setObjectifs((prev) => [...prev, created]);
      setNewObjectifTexte('');
      toast.success("Objectif du jour ajouté !");
    }
  };

  // Cocher / Décocher un objectif
  const handleToggleObjectif = async (id, currentStatus) => {
    const nextStatus = !currentStatus;
    setObjectifs((prev) =>
      prev.map((o) => (o.id === id ? { ...o, complete: nextStatus } : o))
    );
    await updateObjectif(id, nextStatus);
    if (nextStatus) {
      toast.success("Objectif accompli ! Bravo ! 🎯");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col justify-between transition-colors duration-300">
      {/* Composant de Rappel si inactif >48h */}
      <RappelObjectif />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* ===============================================================        {/* A) CARTE DE BIENVENUE & MASCOTTE 3D                                  */}
        {/* ==================================================================== */}
        <div className="glass-hero grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl p-8 sm:p-10 relative overflow-hidden">
          {/* Déco de fond dégradée */}
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#2563eb]/8 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 left-10 w-48 h-48 bg-[#3b82f6]/6 rounded-full blur-3xl pointer-events-none" />

          <div className="lg:col-span-8 space-y-5 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/25 text-[#2563eb] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Espace Apprentissage</span>
              </div>

              {/* Streak consécutif */}
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-[#2563eb] text-xs font-extrabold">
                <Flame className="w-4 h-4 animate-pulse" />
                <span>Série de {streakDays} Jours 🔥</span>
              </div>

              {/* Badge animé si > 7 jours */}
              {streakDays >= 7 && (
                <motion.span
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="px-3 py-1 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white text-[10px] font-extrabold uppercase rounded-full shadow-warm"
                >
                  Maître de la Série 🏆
                </motion.span>
              )}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)]"
            >
              Bonjour, <span className="text-gradient">{currentUser?.displayName || currentUser?.username || "Développeur"}</span> 👋
            </motion.h1>

            {/* Message motivant — Glassmorphisme premium */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-panel rounded-2xl p-5 flex items-start gap-4 border border-[#2563eb]/20 shadow-warm relative overflow-hidden"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 animate-shimmer pointer-events-none rounded-2xl" />
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2563eb] to-[#60a5fa] flex items-center justify-center shrink-0 shadow-warm">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#2563eb] uppercase tracking-widest">Message du jour</span>
                <p className="text-sm font-medium text-[var(--color-text)] leading-relaxed italic">
                  "{messageMotivant || "Chaque ligne de code que vous écrivez aujourd'hui est un pas de plus vers l'expertise. Continuez — la constance bat le talent à chaque fois."}"
                </p>
              </div>
            </motion.div>

            <div className="pt-2 flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/cours')}
                className="px-6 py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-sm rounded-xl shadow-warm flex items-center gap-2 transition-all"
              >
                <span>Reprendre mes cours</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Mascotte 3D saluant à l'arrivée (4 cols) */}
          <div className="lg:col-span-4 hidden lg:flex flex-col items-center justify-center">
            <Mascot3D title="Mascotte Dashboard" />
          </div>

        </div>

        {/* ==================================================================== */}
        {/* C) STATISTIQUES GLOBALES (CARDS ANIMÉES)                            */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Leçons Complétées', value: stats.leconsTerminees, icon: BookOpen, unit: '' },
            { label: 'Heures de Pratique', value: stats.heuresTotales, icon: Clock, unit: 'h' },
            { label: 'Score Moyen Éval', value: stats.scoreMoyen, icon: Award, unit: '%' },
            { label: 'Quiz Audio Réussis', value: stats.quizReussis, icon: Sparkles, unit: '' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6, scale: 1.01 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-card rounded-3xl p-6 border border-[var(--color-border)] shadow-warm flex items-center justify-between group"
            >
              <div>
                <span className="text-[10px] font-bold text-[#2563eb] uppercase tracking-widest">{stat.label}</span>
                <h3 className="text-3xl font-extrabold text-[var(--color-text)] mt-1">{stat.value}{stat.unit}</h3>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#2563eb]/15 to-[#3b82f6]/10 flex items-center justify-center text-[#2563eb] border border-[#2563eb]/15 group-hover:scale-110 transition-transform">
                <stat.icon className="w-7 h-7" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* ==================================================================== */}
        {/* B) MES COURS EN COURS + D) GRAPHIQUE DE PROGRESSION                 */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* B) Cours en Cours (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#2563eb]" />
              <span>Vos Cours en Cours</span>
            </h2>

            <div className="space-y-4">
              {coursEnCours.map((cours) => (
                <motion.div
                  key={cours.id_cours}
                  whileHover={{ y: -3 }}
                  className="glass-card rounded-3xl p-6 border border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-warm"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <TechLogo iconName={cours.icon} size={52} />
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#2563eb]">{cours.categorie}</span>
                      <h4 className="text-base font-bold text-[var(--color-text)]">{cours.titre}</h4>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {cours.leconsDone || 2} leçons sur {cours.lecons?.length || 5} complétées
                      </p>
                    </div>
                  </div>

                  <div className="w-full sm:w-52 space-y-3 shrink-0">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-[var(--color-text-muted)]">Progression</span>
                        <span className="text-[#2563eb] font-extrabold">{cours.pourcentage || 40}%</span>
                      </div>
                      {/* Barre de progression stylisée */}
                      <div className="progress-track h-2.5">
                        <div className="progress-fill h-full" style={{ width: `${cours.pourcentage || 40}%` }} />
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => navigate(`/cours/${cours.id_cours}`)}
                      className="w-full py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-warm flex items-center justify-center gap-1.5 transition-all"
                    >
                      <span>Continuer</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* D) Graphique d'Activité des 7 derniers jours (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#2563eb]" />
              <span>Activité des 7 Derniers Jours</span>
            </h2>

            <div className="glass-card rounded-3xl p-6 border border-[var(--color-border)] shadow-warm h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activite}>
                  <defs>
                    <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.55} />
                      <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2563eb" strokeOpacity={0.10} />
                  <XAxis dataKey="jour" stroke="#94a3b8" tick={{ fontSize: 11, fontWeight: '600' }} />
                  <YAxis stroke="#94a3b8" tick={{ fontSize: 10 }} unit="m" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.85)',
                      backdropFilter: 'blur(12px)',
                      borderColor: 'rgba(37, 99, 235, 0.4)',
                      borderRadius: '14px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: '#f8fafc',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="minutes"
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorMinutes)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* ==================================================================== */}
        {/* E) RAPPELS D'OBJECTIFS + F) ANNONCES & NOUVEAUTÉS                     */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* E) Objectifs du jour (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
              <Target className="w-5 h-5 text-[#2563eb]" />
              <span>Mes Objectifs du Jour</span>
            </h2>

            <div className="glass-card rounded-3xl p-6 border border-[var(--color-border)] shadow-warm space-y-4">

              {/* Formulaire ajout d'objectif */}
              <form onSubmit={handleAddObjectif} className="flex gap-2">
                <input
                  type="text"
                  value={newObjectifTexte}
                  onChange={(e) => setNewObjectifTexte(e.target.value)}
                  placeholder="Ex: Finir la leçon 3 de Java..."
                  className="flex-1 px-4 py-2.5 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[#2563eb] text-xs font-semibold text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-warm flex items-center gap-1 shrink-0 hover:opacity-90 transition-opacity"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter</span>
                </button>
              </form>

              {/* Liste des objectifs */}
              <div className="space-y-2.5 pt-2">
                {objectifs.map((obj) => (
                  <motion.div
                    key={obj.id}
                    whileHover={{ scale: 1.01, x: 4 }}
                    onClick={() => handleToggleObjectif(obj.id, obj.complete)}
                    className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                      obj.complete
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300/60 dark:border-emerald-700/40 text-emerald-700 dark:text-emerald-400 line-through opacity-75'
                        : 'glass-panel border-[var(--color-border)] text-[var(--color-text)] hover:border-[#2563eb]/40'
                    }`}
                  >
                    <span className="text-xs font-semibold">{obj.texte}</span>
                    {obj.complete ? (
                      <CheckSquare className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : (
                      <Square className="w-5 h-5 text-[#2563eb] shrink-0" />
                    )}
                  </motion.div>
                ))}
              </div>

            </div>
          </div>

          {/* ── AMIS CONNECTÉS SUR MI-BOSY (6 cols) ────────────────────────── */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
              <Users className="w-5 h-5 text-[#2563eb]" />
              <span>Amis Connectés ({onlineFriends.length})</span>
            </h2>

            <div className="glass-card rounded-3xl p-6 border border-[var(--color-border)] shadow-warm space-y-3">
              {onlineFriends.length === 0 ? (
                <div className="text-center py-6 text-[var(--color-text-muted)] text-xs">
                  <UserCheck className="w-8 h-8 mx-auto mb-2 opacity-30 text-[#2563eb]" />
                  <p>Aucun ami actuellement connecté.</p>
                  <p className="text-[11px] mt-1">Ajoutez des apprenants depuis <strong className="text-[#2563eb]">Mon Espace → Amis</strong></p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {onlineFriends.map((friend) => (
                    <div key={friend.id} className="p-3 glass-panel rounded-2xl border border-[var(--color-border)] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={friend.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${friend.name}`}
                            alt={friend.name}
                            className="w-9 h-9 rounded-xl object-cover"
                          />
                          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[var(--color-bg)]" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-[var(--color-text)]">{friend.name}</h4>
                          <span className="text-[10px] text-emerald-400 font-semibold">● En ligne</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleCallFriend(friend, 'audio')}
                          className="p-2 text-[#2563eb] hover:bg-[#2563eb]/10 rounded-xl transition-colors border border-[#2563eb]/20"
                          title="Appel vocal"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleCallFriend(friend, 'video')}
                          className="p-2 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-xl shadow-warm hover:opacity-90 transition-opacity"
                          title="Appel vidéo"
                        >
                          <Video className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── ROOMS VIDÉO CONFÉRENCE (6 cols) ────────────────────────────────── */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
              <Video className="w-5 h-5 text-[#2563eb]" />
              <span>Rooms Vidéo-Conférence</span>
            </h2>

            <div className="glass-card rounded-3xl p-6 border border-[var(--color-border)] shadow-warm space-y-4">
              {/* Créer un room */}
              <form onSubmit={handleCreateRoom} className="flex gap-2">
                <input
                  type="text"
                  value={newRoomName}
                  onChange={(e) => setNewRoomName(e.target.value)}
                  placeholder="Nom de votre room (ex: Lab Spring Security)..."
                  className="flex-1 px-4 py-2.5 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[#2563eb] text-xs font-semibold text-[var(--color-text)]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-warm flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Créer Room</span>
                </button>
              </form>

              {/* Liste des rooms */}
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {rooms.length === 0 ? (
                  <div className="text-center py-6 text-[var(--color-text-muted)] text-xs">
                    <Video className="w-8 h-8 mx-auto mb-2 opacity-30 text-[#2563eb]" />
                    <p>Aucune room vidéo active pour le moment.</p>
                    <p className="text-[11px] mt-1">Créez votre propre room pour inviter vos amis !</p>
                  </div>
                ) : (
                  rooms.map((room) => {
                    const isPending = room.userStatus === 'pending';
                    const isApproved = room.userStatus === 'approved' || room.isHost;

                    return (
                      <div key={room.id} className="p-3.5 glass-panel rounded-2xl border border-[var(--color-border)] flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-extrabold text-[var(--color-text)]">{room.name}</h4>
                            {room.isHost && (
                              <span className="text-[9px] bg-[#2563eb] text-white px-2 py-0.5 rounded-full font-black">
                                Hôte
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                            Créée par <strong className="text-[#2563eb]">{room.hostName}</strong> • {room.totalParticipants} participant(s)
                          </p>
                        </div>

                        <button
                          onClick={() => handleJoinRoom(room)}
                          className={`px-3 py-2 text-xs font-bold rounded-xl shadow-warm flex items-center gap-1.5 transition-all ${
                            isApproved
                              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white'
                              : isPending
                              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 cursor-wait'
                              : 'bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white'
                          }`}
                        >
                          {isApproved ? (
                            <> <Video className="w-3.5 h-3.5" /> Rejoindre </>
                          ) : isPending ? (
                            <> <Clock className="w-3.5 h-3.5 animate-spin" /> En attente... </>
                          ) : (
                            <> <Lock className="w-3.5 h-3.5" /> Demander accès </>
                          )}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* F) Nouveautés & Annonces (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[var(--color-text)] flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#2563eb] animate-bounce" />
              <span>Nouveautés & Mises à Jour</span>
            </h2>

            <div className="space-y-3">
              {annonces.map((ann, i) => (
                <motion.div
                  key={ann.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -2 }}
                  className="glass-card rounded-2xl p-4 border border-[var(--color-border)] shadow-warm flex items-start justify-between gap-4 hover:border-[#2563eb]/30 transition-all"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-[#2563eb]/10 flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5 text-[#2563eb]" />
                      </div>
                      <span className="text-xs font-bold text-[var(--color-text)]">{ann.titre}</span>
                      {ann.isNew && (
                        <motion.span
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                          className="px-2 py-0.5 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white text-[9px] font-extrabold uppercase rounded-full shadow-warm"
                        >
                          Nouveau
                        </motion.span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)] leading-relaxed pl-8">{ann.description}</p>
                  </div>
                  <span className="text-[10px] font-bold text-[#2563eb] shrink-0 bg-[#2563eb]/10 px-2.5 py-1 rounded-xl border border-[#2563eb]/15">
                    {ann.date}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </main>

      {/* Modal d'Appel Vidéo / Vocal & Rooms de Vidéo-Conférence */}
      <VideoCallModal
        isOpen={callModalState.isOpen}
        onClose={() => setCallModalState((prev) => ({ ...prev, isOpen: false }))}
        callType={callModalState.callType}
        roomId={callModalState.roomId}
        roomName={callModalState.roomName}
        interlocuteur={callModalState.interlocuteur}
        currentUser={currentUser}
      />

      <Footer />
    </div>
  );
}
