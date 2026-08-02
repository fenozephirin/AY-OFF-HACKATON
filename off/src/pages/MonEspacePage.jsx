import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, Rocket, Users, MessageSquare, Layers, Globe, Terminal, Play,
  Search, UserPlus, Trash2, Send, ArrowRight, Sparkles,
  Download, RefreshCw, Paperclip, MoreVertical, Phone, Video,
  Flame, Share2, MessageCircle, UserCheck, XCircle, Clock, CheckCheck
} from 'lucide-react';
import VideoCallModal from '../components/collaboration/VideoCallModal';
import { useAuth } from '../context/AuthContext';
import {
  getMesCoursSuivis, getProjetsUtilisateur, simulerExecutionConsole,
  getRessourcesPartagees, getPostsCommunaute, getListeAmis, ajouterAmi, supprimerAmi,
  rechercherUtilisateurs, envoyerMessage, getMessages, ecouterMessages, publierPost, publierRessource
} from '../firebase/espaceService';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db, storage } from '../firebase/config';
import { ref as storageRef, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import soundService from '../services/soundService';
import toast from 'react-hot-toast';

// ─── Avatar généré automatiquement ─────────────────────────────────────────
const AvatarAuto = ({ user, size = 10 }) => {
  const letter = (user?.displayName || user?.nom || user?.email || 'A')[0].toUpperCase();
  if (user?.avatar && !user.avatar.includes('dicebear')) {
    return <img src={user.avatar} alt={user.nom} className={`w-${size} h-${size} rounded-xl object-cover`} />;
  }
  const colors = ['from-[#2563eb] to-[#1d4ed8]', 'from-purple-600 to-purple-800', 'from-emerald-500 to-emerald-700', 'from-rose-500 to-rose-700'];
  const idx = (user?.uid || user?.id || 'a').charCodeAt(0) % colors.length;
  return (
    <div className={`w-${size} h-${size} rounded-xl bg-gradient-to-tr ${colors[idx]} flex items-center justify-center text-white font-extrabold text-sm shrink-0`}>
      {letter}
    </div>
  );
};

export default function MonEspacePage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  const [activeTab, setActiveTab] = useState('cours');

  // ─── Données ────────────────────────────────────────────────────────────
  const [cours, setCours] = useState([]);
  const [projets, setProjets] = useState([]);
  const [projetActif, setProjetActif] = useState(null);
  const [codeEdite, setCodeEdite] = useState('');
  const [consoleOutput, setConsoleOutput] = useState('');
  const [isCompiling, setIsCompiling] = useState(false);
  const [ressources, setRessources] = useState([]);
  const [posts, setPosts] = useState([]);
  const [nouveauPostText, setNouveauPostText] = useState('');

  // ─── Amis (vrais comptes Firebase) ──────────────────────────────────────
  const [amis, setAmis] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isAdding, setIsAdding] = useState({});

  // ─── Messagerie directe  // Messagerie Pro (Simulateur WhatsApp / Telegram)
  const [discussionActive, setDiscussionActive] = useState(null);
  const [messagesChat, setMessagesChat] = useState([]);
  const [pendingMessages, setPendingMessages] = useState([]);
  const [inputMessageVal, setInputMessageVal] = useState('');
  const fileInputRef = useRef(null);
  const [fileUploading, setFileUploading] = useState(false);
  const FILE_MESSAGE_PREFIX = '__FILE_MSG__::';
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB pour l'envoi de fichiers
  const ALLOWED_PREFIXES = ['image/', 'audio/', 'video/', 'text/'];
  const ALLOWED_EXACT = ['application/pdf', 'application/zip', 'application/json', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];

  // Modal d'appel Vidéo / Vocal
  const [callModalState, setCallModalState] = useState({
    isOpen: false,
    callType: 'video',
    interlocuteur: null,
  });

  const startCall = (type) => {
    soundService.playClick();
    setCallModalState({
      isOpen: true,
      callType: type,
      interlocuteur: discussionActive,
    });
  };

  // ─── Canvas Drag & Drop ─────────────────────────────────────────────────
  const [draggedComponents] = useState([
    { id: 'c1', name: 'Spring Auth Service', type: 'Backend', status: 'Actif' },
    { id: 'c2', name: 'PostgreSQL Database', type: 'BDD', status: 'Running' },
    { id: 'c3', name: 'Ansible Worker', type: 'DevOps', status: 'Ready' },
  ]);

  // ─── Chargement initial ─────────────────────────────────────────────────
  useEffect(() => {
    async function loadAll() {
      const [c, p, r, po, a] = await Promise.all([
        getMesCoursSuivis(currentUser?.uid),
        getProjetsUtilisateur(currentUser?.uid),
        getRessourcesPartagees(),
        getPostsCommunaute(),
        getListeAmis(currentUser?.uid),
      ]);
      setCours(c);
      setProjets(p);
      if (p.length > 0) { setProjetActif(p[0]); setCodeEdite(p[0]?.fichiers?.[0]?.code || ''); }
      setRessources(r);
      setPosts(po);
      setAmis(a);
      if (a.length > 0 && !discussionActive) setDiscussionActive(a[0]);
    }
    if (currentUser?.uid) loadAll();
  }, [currentUser]);

  // ─── Écoute temps réel des messages ─────────────────────────────────────
  useEffect(() => {
    if (!currentUser?.uid || !discussionActive?.uid) return;
    // Charger messages initiaux
    refreshConversationMessages();

    // Écouter en temps réel
    const unsub = ecouterMessages(currentUser.uid, discussionActive.uid, (msgs) => {
      setMessagesChat(enrichMessages(msgs));
    });
    return () => unsub && unsub();
  }, [currentUser, discussionActive]);

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messagesChat, pendingMessages]);

  const parseFileMessageText = (text) => {
    if (typeof text !== 'string' || !text.startsWith(FILE_MESSAGE_PREFIX)) {
      return null;
    }
    try {
      return JSON.parse(text.slice(FILE_MESSAGE_PREFIX.length));
    } catch {
      return null;
    }
  };

  const buildFileMessageText = (meta) => `${FILE_MESSAGE_PREFIX}${JSON.stringify(meta)}`;

  const dedupeMessagesById = (msgs) => {
    const seen = new Set();
    return msgs.filter((msg) => {
      if (!msg?.id) return true;
      if (seen.has(msg.id)) return false;
      seen.add(msg.id);
      return true;
    });
  };

  const mergeMessagesUnique = (current, incoming) => dedupeMessagesById([...current, ...incoming]);

  const enrichMessages = (msgs) => msgs.map((msg) => {
    const fileMeta = parseFileMessageText(msg.texte || msg.text);
    if (fileMeta?.type === 'file') {
      const enrichedText = msg.texte || msg.text;
      return {
        ...msg,
        file_url: fileMeta.url,
        file_name: fileMeta.name,
        file_type: fileMeta.mimeType,
        file_size: fileMeta.size,
        fileMessage: true,
        texte: enrichedText,
        text: enrichedText,
      };
    }
    return msg;
  });

  const updatePendingMessage = (id, patch) => {
    setPendingMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const createFileMessageUI = (sentMessage, meta) => {
    const enriched = enrichMessages([sentMessage])[0];
    const finalText = enriched.texte || enriched.text;
    return {
      ...enriched,
      file_url: meta.url,
      file_name: meta.name,
      file_type: meta.mimeType,
      file_size: meta.size,
      texte: finalText,
      text: finalText,
      uploading: false,
      uploadError: false,
    };
  };

  // ─── Recherche utilisateurs Firebase ────────────────────────────────────
  useEffect(() => {
    if (!searchQuery || searchQuery.trim().length < 2) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setIsSearching(true);
      const results = await rechercherUtilisateurs(searchQuery, currentUser?.uid);
      setSearchResults(results);
      setIsSearching(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // ─── Ajouter un ami réel ─────────────────────────────────────────────────
  const handleAjouterAmi = async (userToAdd) => {
    setIsAdding((prev) => ({ ...prev, [userToAdd.uid || userToAdd.id]: true }));
    soundService.playClick();

    const result = await ajouterAmi(currentUser.uid, userToAdd);
    if (result?.success) {
      setAmis((prev) => [...prev, result.ami]);
      setSearchResults((prev) => prev.filter((u) => (u.uid || u.id) !== (userToAdd.uid || userToAdd.id)));
      toast.success(`${userToAdd.displayName || userToAdd.email} ajouté à votre réseau !`);
      if (!discussionActive) setDiscussionActive(result.ami);
    } else if (result?.message) {
      toast.error(result.message);
    }
    setIsAdding((prev) => ({ ...prev, [userToAdd.uid || userToAdd.id]: false }));
  };

  // ─── Supprimer un ami ─────────────────────────────────────────────────
  const handleSupprimerAmi = async (ami) => {
    soundService.playClick();
    await supprimerAmi(currentUser.uid, ami.uid || ami.id);
    setAmis((prev) => prev.filter((a) => (a.uid || a.id) !== (ami.uid || ami.id)));
    if (discussionActive?.uid === ami.uid) setDiscussionActive(amis.find((a) => (a.uid || a.id) !== (ami.uid || ami.id)) || null);
    toast.success(`${ami.nom} retiré de votre réseau.`);
  };

  const refreshConversationMessages = async () => {
    if (!currentUser?.uid || !discussionActive?.uid) return null;
    try {
      const msgs = await getMessages(currentUser.uid, discussionActive.uid);
      const enriched = enrichMessages(msgs);
      setMessagesChat(enriched);
      return enriched;
    } catch (e) {
      console.error('Erreur rafraîchissement messages :', e);
      return null;
    }
  };

  const mergedMessages = dedupeMessagesById([...messagesChat, ...pendingMessages]);

  useEffect(() => {
    setPendingMessages([]);
  }, [discussionActive?.uid]);

  // ─── Envoyer un message réel ─────────────────────────────────────────────────
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessageVal.trim() || !discussionActive) return;
    const content = inputMessageVal.trim();
    const receiverId = discussionActive.uid || discussionActive.id;

    const pendingMessage = {
      id: `pending-text-${Date.now()}`,
      senderId: currentUser.uid,
      isMe: true,
      texte: content,
      text: content,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      lu: false,
    };

    setPendingMessages((prev) => [...prev, pendingMessage]);
    setInputMessageVal('');
    soundService.playClick();

    try {
      const sentMessage = await envoyerMessage(currentUser.uid, receiverId, content);
      setMessagesChat((prev) => mergeMessagesUnique(prev, enrichMessages([sentMessage])));
      await refreshConversationMessages();
      setPendingMessages((prev) => prev.filter((m) => m.id !== pendingMessage.id));
    } catch (err) {
      console.error('Erreur envoi message :', err);
      setPendingMessages((prev) => prev.map((m) => (m.id === pendingMessage.id ? { ...m, uploadError: true, uploading: false } : m)));
      toast.error('Impossible d’envoyer le message.');
    }
  };

  // ─── Console virtuelle ────────────────────────────────────────────────
  const uploadFileToStorage = async (file, receiverId, tempId) => {
    const filePath = `mes_espace_messages/${currentUser.uid}_${receiverId}/${Date.now()}_${file.name}`;
    const storageReference = storageRef(storage, filePath);
    const uploadTask = uploadBytesResumable(storageReference, file);

    return new Promise((resolve, reject) => {
      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          updatePendingMessage(tempId, {
            progress,
            uploading: true,
            uploadError: false,
          });
        },
        (error) => {
          updatePendingMessage(tempId, {
            uploading: false,
            uploadError: true,
          });
          reject(error);
        },
        async () => {
          try {
            const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
            updatePendingMessage(tempId, {
              progress: 100,
              uploading: false,
              file_url: downloadUrl,
              uploadError: false,
            });
            resolve(downloadUrl);
          } catch (error) {
            updatePendingMessage(tempId, {
              uploading: false,
              uploadError: true,
            });
            reject(error);
          }
        }
      );
    });
  };

  const handleFileSelected = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = null;
    await handleFileUpload(file);
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = async (file) => {
    if (!file || !currentUser || !discussionActive) return;
    const receiverId = discussionActive.uid || discussionActive.id;

    const isAllowedType = ALLOWED_EXACT.includes(file.type) || ALLOWED_PREFIXES.some((p) => file.type.startsWith(p));
    if (!isAllowedType) {
      toast.error('Type de fichier non supporté. (images, audio, vidéo, texte, PDF, ZIP)');
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.error(`Fichier trop volumineux (max ${Math.round(MAX_FILE_SIZE / 1024 / 1024)} MB)`);
      return;
    }

    setFileUploading(true);
    const tempId = `uploading-${Date.now()}`;
    const tempMessage = {
      id: tempId,
      senderId: currentUser.uid,
      isMe: true,
      uploading: true,
      progress: 0,
      file_name: file.name,
      file_type: file.type || 'application/octet-stream',
      file_size: file.size,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      lu: false,
    };
    setPendingMessages((prev) => [...prev, tempMessage]);
    soundService.playClick();

    try {
      const downloadUrl = await uploadFileToStorage(file, receiverId, tempId);
      const fileMeta = {
        type: 'file',
        url: downloadUrl,
        name: file.name,
        mimeType: file.type || 'application/octet-stream',
        size: file.size,
      };
      updatePendingMessage(tempId, {
        progress: 100,
        uploading: false,
        file_url: downloadUrl,
        uploadError: false,
      });

      const payload = buildFileMessageText(fileMeta);
      const sentMessage = await envoyerMessage(currentUser.uid, receiverId, payload);
      const sentFileMessage = createFileMessageUI(sentMessage, fileMeta);
      setMessagesChat((prev) => mergeMessagesUnique(prev, [sentFileMessage]));
      await refreshConversationMessages();
      setPendingMessages((prev) => prev.filter((m) => m.id !== tempId));
      toast.success('Fichier envoyé avec succès.');
    } catch (err) {
      console.error('Erreur envoi fichier :', err);
      setPendingMessages((prev) => prev.map((m) => (m.id === tempId ? { ...m, uploading: false, uploadError: true } : m)));
      toast.error('Échec de l’envoi du fichier.');
    } finally {
      setFileUploading(false);
    }
  };

  const handleRunConsole = () => {
    soundService.playClick();
    setIsCompiling(true);
    setTimeout(() => {
      setConsoleOutput(simulerExecutionConsole(codeEdite, projetActif?.langage || 'java'));
      setIsCompiling(false);
      soundService.playSuccess();
    }, 1000);
  };

  // ─── Publier un post ──────────────────────────────────────────────────
  const handleCreerPost = async () => {
    if (!nouveauPostText.trim()) return;
    soundService.playClick();
    const newPost = await publierPost(currentUser.uid, {
      auteur: currentUser.displayName || currentUser.username || 'Apprenant',
      avatar: currentUser.photo_profil_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.uid}`,
      titre: 'Nouveau sujet',
      contenu: nouveauPostText.trim(),
      tags: ['Apprentissage'],
    });
    if (newPost) setPosts((prev) => [newPost, ...prev]);
    setNouveauPostText('');
    toast.success('Publication partagée avec la communauté !');
  };

  const tabs = [
    { id: 'cours', label: 'Mes Cours', icon: BookOpen, badge: cours.length },
    { id: 'projets', label: 'Workspace', icon: Rocket },
    { id: 'partage', label: 'Espace Partagé', icon: Share2 },
    { id: 'messagerie', label: 'Messagerie', icon: MessageSquare },
    { id: 'communaute', label: 'Communauté', icon: Globe },
    { id: 'amis', label: 'Amis & Réseau', icon: Users, badge: amis.length },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* ── EN-TÊTE ─────────────────────────────────────────────────────── */}
        <header className="glass-hero p-8 rounded-3xl shadow-warm-lg border border-[#2563eb]/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 z-10">
            <div className="flex items-center gap-2 text-xs font-bold text-[#2563eb] uppercase tracking-widest">
              <Layers className="w-4 h-4" />
              <span>Espace Personnel & Collaboratif</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[var(--color-text)]">
              Mon Espace <span className="text-[#2563eb]">Mi-bosy</span>
            </h1>
            <p className="text-sm text-[var(--color-text-muted)] max-w-xl">
              Bonjour <strong className="text-[#2563eb]">{currentUser?.displayName || currentUser?.username || 'Apprenant'}</strong> — Votre espace personnel et réseau collaboratif.
            </p>
          </div>
          <button
            onClick={() => navigate('/cours')}
            className="px-5 py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-xs rounded-2xl shadow-warm flex items-center gap-2 z-10"
          >
            <BookOpen className="w-4 h-4" />
            Explorer les Cours
          </button>
        </header>

        {/* ── ONGLETS ──────────────────────────────────────────────────────── */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar p-2 glass-panel rounded-2xl border border-[var(--color-border)]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { soundService.playClick(); setActiveTab(tab.id); }}
                className={`relative flex items-center gap-2.5 px-5 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  active ? 'bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white shadow-warm' : 'text-[var(--color-text-muted)] hover:text-[#2563eb] hover:bg-[#2563eb]/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge > 0 && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${active ? 'bg-white/20 text-white' : 'bg-[#2563eb]/15 text-[#2563eb]'}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ============================================================= */}
        {/* 1. MES COURS                                                   */}
        {/* ============================================================= */}
        {activeTab === 'cours' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cours.map((c) => (
              <div key={c.id_cours} className="glass-card rounded-3xl p-6 border border-[var(--color-border)] shadow-warm flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="h-36 rounded-2xl overflow-hidden border border-[#2563eb]/15 relative">
                    <img src={c.image} alt={c.titre} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 px-2.5 py-1 bg-black/70 text-[#60a5fa] font-bold text-[10px] uppercase rounded-xl backdrop-blur-md">
                      {c.categorie}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[var(--color-text)]">{c.titre}</h3>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1 text-[var(--color-text-muted)]">
                      <span>Progression</span><span className="text-[#2563eb]">{c.progression}%</span>
                    </div>
                    <div className="h-2 w-full bg-[#2563eb]/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#2563eb] to-[#60a5fa]" style={{ width: `${c.progression}%` }} />
                    </div>
                  </div>
                  <div className="p-3 glass-panel rounded-xl border border-[var(--color-border)] text-xs">
                    <span className="text-[10px] font-bold text-[#2563eb] uppercase">Dernière Leçon</span>
                    <p className="font-semibold text-[var(--color-text)] truncate mt-0.5">{c.titreDerniereLecon}</p>
                  </div>
                </div>
                <button
                  onClick={() => { soundService.playClick(); navigate(`/cours/${c.id_cours}/lecon/${c.derniereLecon}`); }}
                  className="w-full py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-warm flex items-center justify-center gap-2"
                >
                  Reprendre <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </motion.div>
        )}

        {/* ============================================================= */}
        {/* 2. WORKSPACE (PROJETS + CONSOLE VIRTUELLE)                     */}
        {/* ============================================================= */}
        {activeTab === 'projets' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sidebar projets */}
            <div className="lg:col-span-4 space-y-4">
              <div className="glass-card rounded-3xl p-5 border border-[var(--color-border)] space-y-3">
                <h3 className="font-extrabold text-sm text-[var(--color-text)] flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-[#2563eb]" /> Vos Projets
                </h3>
                {projets.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => { soundService.playClick(); setProjetActif(p); setCodeEdite(p.fichiers?.[0]?.code || ''); }}
                    className={`p-3 rounded-2xl border cursor-pointer transition-all ${
                      projetActif?.id === p.id ? 'bg-[#2563eb]/15 border-[#2563eb]' : 'glass-panel border-[var(--color-border)] hover:border-[#2563eb]/30'
                    }`}
                  >
                    <div className="flex justify-between">
                      <h4 className="font-bold text-xs text-[var(--color-text)]">{p.nom}</h4>
                      <span className="text-[10px] bg-[#2563eb]/15 text-[#2563eb] px-2 py-0.5 rounded-md font-bold">{p.langage}</span>
                    </div>
                    <p className="text-[11px] text-[var(--color-text-muted)] truncate mt-0.5">{p.description}</p>
                  </div>
                ))}
              </div>

              {/* Canvas Drag & Drop */}
              <div className="glass-card rounded-3xl p-5 border border-[var(--color-border)] space-y-3">
                <h3 className="font-bold text-xs text-[var(--color-text)] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#2563eb]" /> Canvas (Drag & Drop)
                </h3>
                {draggedComponents.map((c) => (
                  <div key={c.id} draggable onDragStart={() => soundService.playClick()}
                    className="p-3 glass-panel rounded-xl border border-[var(--color-border)] flex justify-between items-center cursor-grab active:cursor-grabbing hover:border-[#2563eb]/40"
                  >
                    <div>
                      <p className="text-xs font-bold text-[var(--color-text)]">{c.name}</p>
                      <span className="text-[10px] text-[var(--color-text-muted)]">{c.type}</span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">{c.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Éditeur + Console */}
            <div className="lg:col-span-8 space-y-4">
              <div className="glass-card rounded-3xl p-6 border border-[var(--color-border)] space-y-4">
                <div className="flex justify-between border-b border-[var(--color-border)] pb-4">
                  <div>
                    <h3 className="font-extrabold text-[var(--color-text)]">{projetActif?.nom || 'Éditeur'}</h3>
                    <p className="text-xs text-[var(--color-text-muted)]">{projetActif?.fichiers?.[0]?.nom}</p>
                  </div>
                  <button onClick={handleRunConsole} disabled={isCompiling}
                    className="px-5 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-xs rounded-xl flex items-center gap-2 disabled:opacity-50"
                  >
                    {isCompiling ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
                    Exécuter
                  </button>
                </div>
                <textarea
                  value={codeEdite}
                  onChange={(e) => setCodeEdite(e.target.value)}
                  rows={12}
                  className="w-full p-4 bg-[#1e1e1e] text-emerald-400 font-mono text-xs rounded-2xl border border-white/10 focus:outline-none focus:border-[#2563eb] leading-relaxed"
                />
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2563eb] mb-2">
                    <Terminal className="w-4 h-4" /> Console Native
                  </div>
                  <div className="p-4 bg-[#0a0f1e] text-slate-200 font-mono text-xs rounded-2xl border border-[#2563eb]/15 h-40 overflow-y-auto whitespace-pre-line">
                    {consoleOutput || '$ Prêt pour l\'exécution...'}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ============================================================= */}
        {/* 3. ESPACE PARTAGÉ                                              */}
        {/* ============================================================= */}
        {activeTab === 'partage' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ressources.map((r) => (
              <div key={r.id} className="glass-card rounded-3xl p-6 border border-[var(--color-border)] space-y-4">
                <div className="flex justify-between">
                  <div>
                    <span className="px-2.5 py-1 bg-[#2563eb]/20 text-[#2563eb] font-bold text-[10px] uppercase rounded-lg">{r.categorie}</span>
                    <h3 className="font-extrabold text-sm text-[var(--color-text)] mt-2">{r.titre}</h3>
                    <p className="text-xs text-[var(--color-text-muted)]">Par {r.auteur} • {r.date}</p>
                  </div>
                  <button onClick={() => { soundService.playSuccess(); toast.success(`"${r.titre}" téléchargé !`); }}
                    className="p-3 rounded-2xl bg-[#2563eb]/10 text-[#2563eb] hover:bg-[#2563eb] hover:text-white border border-[#2563eb]/20 transition-all"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>
                <pre className="p-4 bg-[#1e1e1e] text-slate-300 font-mono text-xs rounded-2xl overflow-x-auto border border-white/10 leading-relaxed">
                  <code>{r.codeSnippet}</code>
                </pre>
              </div>
            ))}
          </motion.div>
        )}

        {/* ============================================================= */}
        {/* 4. MESSAGERIE DIRECTE ENTRE UTILISATEURS                       */}
        {/* ============================================================= */}
        {activeTab === 'messagerie' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            className="h-[650px] glass-card rounded-3xl border border-[var(--color-border)] overflow-hidden grid md:grid-cols-12 shadow-warm-lg"
          >
            {/* Liste discussions */}
            <div className="md:col-span-4 border-r border-[var(--color-border)] flex flex-col glass-panel">
              <div className="p-4 border-b border-[var(--color-border)]">
                <h3 className="font-extrabold text-sm text-[var(--color-text)] flex items-center gap-2 mb-3">
                  <MessageSquare className="w-4 h-4 text-[#2563eb]" /> Messages Directs
                </h3>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[var(--color-text-muted)] absolute left-3 top-2.5" />
                  <input type="text" placeholder="Rechercher..." className="w-full pl-8 pr-3 py-2 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl text-xs focus:outline-none focus:border-[#2563eb]" />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {amis.length === 0 ? (
                  <div className="text-center py-10 text-[var(--color-text-muted)] text-xs">
                    <Users className="w-8 h-8 mx-auto mb-2 opacity-40 text-[#2563eb]" />
                    <p>Ajoutez des amis pour démarrer une discussion</p>
                  </div>
                ) : (
                  amis.map((a) => (
                    <div
                      key={a.uid || a.id}
                      onClick={() => { soundService.playClick(); setDiscussionActive(a); }}
                      className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                        discussionActive?.uid === (a.uid || a.id) ? 'bg-[#2563eb]/15 border-[#2563eb]' : 'glass-card border-[var(--color-border)] hover:bg-[#2563eb]/5'
                      }`}
                    >
                      <div className="relative">
                        <AvatarAuto user={a} size={10} />
                        <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[var(--color-bg)] ${a.enLigne ? 'bg-emerald-400' : 'bg-gray-500'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-xs text-[var(--color-text)] truncate">{a.nom}</h4>
                        <p className="text-[11px] text-[var(--color-text-muted)] truncate">{a.role}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Zone de chat */}
            <div className="md:col-span-8 flex flex-col bg-[var(--color-bg)]">
              {discussionActive ? (
                <>
                  {/* Header */}
                  <div className="p-4 border-b border-[var(--color-border)] flex items-center justify-between glass-panel">
                    <div className="flex items-center gap-3">
                      <AvatarAuto user={discussionActive} size={9} />
                      <div>
                        <h4 className="text-xs font-extrabold text-[var(--color-text)]">{discussionActive.nom}</h4>
                        <span className={`text-[10px] font-semibold ${discussionActive.enLigne ? 'text-emerald-400' : 'text-[var(--color-text-muted)]'}`}>
                          {discussionActive.enLigne ? '● En ligne' : '○ Hors ligne'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => startCall('audio')}
                        className="p-2 text-[#2563eb] hover:bg-[#2563eb]/10 rounded-xl transition-all border border-[#2563eb]/20"
                        title="Démarrer un appel vocal"
                      >
                        <Phone className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => startCall('video')}
                        className="p-2 text-white bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:opacity-90 rounded-xl transition-all shadow-warm"
                        title="Démarrer un appel vidéo"
                      >
                        <Video className="w-4 h-4" />
                      </button>
                      <MoreVertical className="w-4 h-4 text-[var(--color-text-muted)]" />
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {mergedMessages.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-[var(--color-text-muted)] text-xs text-center">
                        <MessageSquare className="w-10 h-10 mb-2 opacity-30 text-[#2563eb]" />
                        <p>Commencez une conversation avec <strong>{discussionActive.nom}</strong></p>
                      </div>
                    ) : mergedMessages.map((m) => {
                      const isMe = m.senderId === currentUser?.uid || m.isMe;
                      return (
                        <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-xs font-semibold leading-relaxed ${
                            isMe
                              ? 'bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-br-none'
                              : 'glass-card text-[var(--color-text)] rounded-bl-none border border-[var(--color-border)]'
                          }`}>
                            {!m.file_url && !m.uploading && (
                              <p className="whitespace-pre-wrap break-words">{m.texte || m.text}</p>
                            )}

                            {m.uploading && (
                              <div className="mt-2 rounded-2xl border border-[#2563eb]/20 bg-white p-3 text-left text-[13px] text-gray-800">
                                <div className="flex items-center justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className="truncate font-semibold">{m.file_name || 'Fichier en cours...'}</p>
                                    <p className="text-[11px] text-gray-500">Téléversement en cours...</p>
                                  </div>
                                  <span className="text-[11px] text-[#2563eb]">{m.progress ?? 0}%</span>
                                </div>
                                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#e5e7eb]">
                                  <div className="h-full rounded-full bg-[#2563eb] transition-all duration-200" style={{ width: `${m.progress ?? 0}%` }} />
                                </div>
                              </div>
                            )}

                            {m.file_url && (
                              <a
                                href={m.file_url}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-2 block rounded-2xl border border-[#2563eb]/20 bg-white p-3 text-left text-[13px] text-gray-800 transition hover:bg-[#eff6ff]"
                              >
                                <div className="flex items-center justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className="truncate font-semibold text-gray-900">{m.file_name || 'Fichier joint'}</p>
                                    <p className="text-[11px] text-gray-500 truncate">
                                      {m.file_type || 'Fichier'}{m.file_size ? ` · ${Math.round(m.file_size / 1024)} KB` : ''}
                                    </p>
                                  </div>
                                  <span className="text-[11px] font-semibold text-[#2563eb]">Ouvrir</span>
                                </div>
                              </a>
                            )}

                            {m.uploadError && (
                              <div className="mt-2 text-[11px] text-red-600">Échec de l’envoi du fichier, réessayez.</div>
                            )}

                            <span className="text-[9px] opacity-60 block text-right mt-1 font-mono">{m.time}</span>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Champ de saisie */}
                  <form onSubmit={handleSendMessage} className="p-3 border-t border-[var(--color-border)] flex items-center gap-2 glass-panel">
                    <input ref={fileInputRef} type="file" onChange={handleFileSelected} className="hidden" />
                    <button
                      type="button"
                      onClick={openFilePicker}
                      className="p-2 text-[var(--color-text-muted)] hover:text-[#2563eb]"
                      title="Joindre un fichier"
                    >
                      <Paperclip className="w-4 h-4" />
                    </button>
                    <input
                      type="text"
                      value={inputMessageVal}
                      onChange={(e) => setInputMessageVal(e.target.value)}
                      placeholder={`Message à ${discussionActive.nom}...`}
                      className="flex-1 px-3 py-2 bg-transparent text-xs font-medium focus:outline-none text-[var(--color-text)]"
                    />
                    <button type="submit" className="p-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-xl shadow-warm">
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-[var(--color-text-muted)] text-sm text-center p-8">
                  <MessageSquare className="w-16 h-16 mb-4 opacity-20 text-[#2563eb]" />
                  <p className="font-semibold">Sélectionnez un ami pour démarrer une conversation</p>
                  <p className="text-xs mt-2">Ajoutez des apprenants depuis l'onglet <strong>Amis & Réseau</strong></p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* ============================================================= */}
        {/* 5. COMMUNAUTÉ                                                  */}
        {/* ============================================================= */}
        {activeTab === 'communaute' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="glass-card rounded-3xl p-6 border border-[var(--color-border)] space-y-4">
              <h3 className="font-extrabold text-sm text-[var(--color-text)] flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#2563eb]" /> Publier dans la Communauté
              </h3>
              <textarea
                value={nouveauPostText}
                onChange={(e) => setNouveauPostText(e.target.value)}
                placeholder="Partagez une astuce, posez une question technique, inspirez vos camarades..."
                rows={3}
                className="w-full p-4 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl text-xs font-medium focus:outline-none focus:border-[#2563eb] text-[var(--color-text)]"
              />
              <div className="flex justify-end">
                <button onClick={handleCreerPost}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-warm flex items-center gap-2"
                >
                  <Send className="w-4 h-4" /> Publier
                </button>
              </div>
            </div>
            {posts.map((p) => (
              <div key={p.id} className="glass-card rounded-3xl p-6 border border-[var(--color-border)] space-y-4">
                <div className="flex items-center gap-3">
                  <img src={p.avatar} alt={p.auteur} className="w-10 h-10 rounded-xl object-cover" onError={(e) => e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.auteur}`} />
                  <div>
                    <h4 className="font-bold text-xs text-[var(--color-text)]">{p.auteur}</h4>
                    <p className="text-[10px] text-[var(--color-text-muted)]">{p.date}</p>
                  </div>
                </div>
                <p className="text-xs text-[var(--color-text)] leading-relaxed">{p.contenu}</p>
                <div className="flex items-center gap-4 pt-2 border-t border-[var(--color-border)] text-xs font-bold text-[var(--color-text-muted)]">
                  <span className="flex items-center gap-1.5 text-[#2563eb]"><Flame className="w-4 h-4" /> {p.likes} J'aime</span>
                  <span className="flex items-center gap-1.5"><MessageCircle className="w-4 h-4" /> {p.commentairesCount} Commentaires</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* ============================================================= */}
        {/* 6. AMIS & RÉSEAU — Recherche de VRAIS comptes Firebase          */}
        {/* ============================================================= */}
        {activeTab === 'amis' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

            {/* Recherche d'utilisateurs réels */}
            <div className="glass-card rounded-3xl p-6 border border-[var(--color-border)] space-y-4">
              <h3 className="font-extrabold text-sm text-[var(--color-text)] flex items-center gap-2">
                <Search className="w-4 h-4 text-[#2563eb]" />
                Trouver & Ajouter des Apprenants Mi-bosy
              </h3>
              <p className="text-xs text-[var(--color-text-muted)]">Recherchez par nom d'utilisateur ou adresse email d'un autre apprenant inscrit sur la plateforme.</p>

              <div className="relative">
                <Search className="w-4 h-4 text-[var(--color-text-muted)] absolute left-3.5 top-3.5" />
                {isSearching && <RefreshCw className="w-4 h-4 text-[#2563eb] absolute right-3.5 top-3.5 animate-spin" />}
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher par nom ou email (min. 2 caractères)..."
                  className="w-full pl-10 pr-10 py-3 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl text-xs font-medium focus:outline-none focus:border-[#2563eb] text-[var(--color-text)]"
                />
              </div>

              {/* Résultats de recherche */}
              {searchResults.length > 0 && (
                <div className="space-y-2 mt-2">
                  <p className="text-[10px] font-bold text-[#2563eb] uppercase tracking-wider">{searchResults.length} apprenant(s) trouvé(s)</p>
                  {searchResults.map((u) => {
                    const uid = u.uid || u.id;
                    const dejaAmi = amis.some((a) => (a.uid || a.id) === uid);
                    return (
                      <div key={uid} className="p-3 glass-panel rounded-2xl border border-[var(--color-border)] flex items-center gap-3">
                        <AvatarAuto user={{ ...u, uid }} size={10} />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-xs text-[var(--color-text)]">{u.displayName || u.nom || u.email?.split('@')[0]}</h4>
                          <p className="text-[11px] text-[var(--color-text-muted)] truncate">{u.email}</p>
                          <p className="text-[10px] text-[#2563eb] font-semibold">{u.role || 'Apprenant Mi-bosy'}</p>
                        </div>
                        {dejaAmi ? (
                          <span className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold shrink-0">
                            <UserCheck className="w-3.5 h-3.5" /> Ami
                          </span>
                        ) : (
                          <button
                            onClick={() => handleAjouterAmi(u)}
                            disabled={isAdding[uid]}
                            className="px-3 py-2 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-[10px] rounded-xl shadow-warm flex items-center gap-1.5 disabled:opacity-60 shrink-0"
                          >
                            {isAdding[uid] ? <RefreshCw className="w-3 h-3 animate-spin" /> : <UserPlus className="w-3 h-3" />}
                            Ajouter
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {searchQuery.length >= 2 && !isSearching && searchResults.length === 0 && (
                <div className="text-center py-4 text-[var(--color-text-muted)] text-xs">
                  <XCircle className="w-6 h-6 mx-auto mb-1 opacity-40" />
                  Aucun apprenant trouvé pour <strong>"{searchQuery}"</strong>
                </div>
              )}
            </div>

            {/* Votre réseau d'amis actuel */}
            <div className="space-y-3">
              <h3 className="font-extrabold text-sm text-[var(--color-text)] px-1 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#2563eb]" />
                Votre Réseau ({amis.length} connexion{amis.length !== 1 ? 's' : ''})
              </h3>

              {amis.length === 0 ? (
                <div className="glass-card rounded-3xl p-10 border border-[var(--color-border)] text-center space-y-3">
                  <Users className="w-12 h-12 mx-auto text-[#2563eb]/30" />
                  <h4 className="font-bold text-[var(--color-text)]">Votre réseau est encore vide</h4>
                  <p className="text-xs text-[var(--color-text-muted)]">Utilisez la recherche ci-dessus pour trouver d'autres apprenants et construire votre réseau professionnel.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {amis.map((a) => (
                    <div key={a.uid || a.id} className="glass-card rounded-3xl p-6 border border-[var(--color-border)] space-y-4 flex flex-col justify-between">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <AvatarAuto user={a} size={12} />
                          <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-[var(--color-bg)] ${a.enLigne ? 'bg-emerald-400' : 'bg-gray-500'}`} />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-[var(--color-text)]">{a.nom}</h4>
                          <p className="text-xs text-[var(--color-text-muted)]">{a.role}</p>
                          <span className="text-[10px] font-bold text-[#2563eb]">{a.niveau || 'Membre Mi-bosy'}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-3 border-t border-[var(--color-border)]">
                        <button
                          onClick={() => { soundService.playClick(); setActiveTab('messagerie'); setDiscussionActive(a); }}
                          className="flex-1 py-2 bg-[#2563eb]/10 text-[#2563eb] font-bold text-xs rounded-xl hover:bg-[#2563eb] hover:text-white transition-all flex items-center justify-center gap-1.5"
                        >
                          <MessageSquare className="w-3.5 h-3.5" /> Discuter
                        </button>
                        <button
                          onClick={() => handleSupprimerAmi(a)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
                          title="Retirer de mes amis"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Modal d'Appel Vidéo / Vocal / Conference */}
      <VideoCallModal
        isOpen={callModalState.isOpen}
        onClose={() => setCallModalState((prev) => ({ ...prev, isOpen: false }))}
        callType={callModalState.callType}
        interlocuteur={callModalState.interlocuteur}
        currentUser={currentUser}
      />
    </div>
  );
}
