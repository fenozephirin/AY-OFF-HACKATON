import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Send, Mic, Video, Phone, User, MessageSquare, BookOpen,
  Sparkles, ChevronRight, X, ArrowLeft, Paperclip
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  envoyerMessage, envoyerMessageFichier, getConversation, marquerCommeLu, getListeConversations
} from '../firebase/messagerieService';
import { watchUserPresence } from '../firebase/presenceService';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import toast from 'react-hot-toast';
import { creerSessionConference } from '../services/videoConferenceService';
import { useNavigate, useSearchParams } from 'react-router-dom';
import StatutBadge from '../components/ui/StatutBadge';
import MessageBubble from '../components/collaboration/MessageBubble';
import VideoCallModal from '../components/collaboration/VideoCallModal';
import soundService from '../services/soundService';

export default function MessageriePage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const targetUserParam = searchParams.get('user');
  const courseParam = searchParams.get('cours');

  const [conversations, setConversations] = useState([]);
  const [activeInterlocuteur, setActiveInterlocuteur] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [presenceData, setPresenceData] = useState({});
  const [isDragActive, setIsDragActive] = useState(false);
  const [fileUploading, setFileUploading] = useState(false);
  const [callModalState, setCallModalState] = useState({
    isOpen: false,
    callType: 'video',
    interlocuteur: null,
  });
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
  const ALLOWED_PREFIXES = ['image/', 'audio/', 'video/', 'text/'];
  const ALLOWED_EXACT = ['application/pdf', 'application/zip', 'application/json', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];

  const { transcript, isListening, startListening, stopListening, resetTranscript } = useSpeechRecognition();

  // Mise à jour de l'input si reconnaissance vocale active
  useEffect(() => {
    if (transcript) {
      setInputText(transcript);
    }
  }, [transcript]);

  // Charger la liste des conversations
  useEffect(() => {
    if (!currentUser) return;
    loadConversations();
  }, [currentUser]);

  const loadConversations = async () => {
    const list = await getListeConversations(currentUser.uid);
    
    // Pour chaque conversation, récupérer les infos de l'interlocuteur depuis Firestore
    const fullConversations = await Promise.all(
      list.map(async (conv) => {
        const userDoc = await getUserInfo(conv.interlocuteurId);
        return {
          ...conv,
          interlocuteur: userDoc,
        };
      })
    );
    setConversations(fullConversations);

    // Si un paramètre d'URL "user" est présent
    if (targetUserParam && (!activeInterlocuteur || activeInterlocuteur.uid !== targetUserParam)) {
      const targetUser = await getUserInfo(targetUserParam);
      if (targetUser) {
        setActiveInterlocuteur(targetUser);
      }
    }
  };

  const getUserInfo = async (uid) => {
    try {
      const q = query(collection(db, 'users'), where('uid', '==', uid));
      const snap = await getDocs(q);
      if (!snap.empty) {
        return { uid, ...snap.docs[0].data() };
      }
      return { uid, username: 'Utilisateur', photo_profil_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' };
    } catch (e) {
      return { uid, username: 'Utilisateur', photo_profil_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' };
    }
  };

  // Écouter les messages de la conversation active
  useEffect(() => {
    if (!currentUser || !activeInterlocuteur) return;

    const unsubscribe = getConversation(currentUser.uid, activeInterlocuteur.uid, (newMessages) => {
      setMessages(newMessages);

      // Marquer les messages reçus comme lus
      newMessages.forEach((msg) => {
        if (msg.id_destinataire === currentUser.uid && !msg.lu) {
          marquerCommeLu(msg.id);
        }
      });

      // Scroll automatique
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    });

    // Écouter la présence RTDB de l'interlocuteur actif
    const unsubPresence = watchUserPresence(activeInterlocuteur.uid, (pData) => {
      setPresenceData(pData || {});
    });

    return () => {
      unsubscribe();
      unsubPresence();
    };
  }, [currentUser, activeInterlocuteur]);

  // Recherche d'utilisateurs
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const delayDebounce = setTimeout(async () => {
      setIsSearching(true);
      try {
        const q = query(collection(db, 'users'));
        const snap = await getDocs(q);
        const results = [];
        snap.forEach((docSnap) => {
          const u = docSnap.data();
          if (
            u.uid !== currentUser?.uid &&
            (u.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
             u.email?.toLowerCase().includes(searchQuery.toLowerCase()))
          ) {
            results.push({ uid: docSnap.id, ...u });
          }
        });
        setSearchResults(results);
      } catch (e) {
        console.error("Erreur recherche :", e);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery, currentUser]);

  // Envoi de message
  const handleSendMessage = async (e) => {
    e?.preventDefault();
    if (!inputText.trim() || !activeInterlocuteur) return;

    const textToSend = inputText.trim();
    setInputText('');
    resetTranscript();
    soundService.playClick();

    await envoyerMessage(
      currentUser.uid,
      activeInterlocuteur.uid,
      textToSend,
      courseParam || null
    );

    loadConversations();
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = null;
    await handleFileUpload(file);
  };

  const handleFileUpload = async (file) => {
    if (!file || !currentUser || !activeInterlocuteur) return;

    // Validation type
    const isAllowedType = ALLOWED_EXACT.includes(file.type) || ALLOWED_PREFIXES.some((p) => file.type.startsWith(p));
    if (!isAllowedType) {
      toast.error("Type de fichier non supporté. (images, audio, vidéo, texte, PDF, ZIP)");
      return;
    }

    // Validation taille
    if (file.size > MAX_FILE_SIZE) {
      toast.error(`Fichier trop volumineux (max ${Math.round(MAX_FILE_SIZE / 1024 / 1024)} MB)`);
      return;
    }

    setFileUploading(true);
    soundService.playClick();

    // Optimistic UI: add a local uploading message so user sees progress
    const tempId = `uploading-${Date.now()}`;
    const tempMsg = {
      id: tempId,
      id_expediteur: currentUser.uid,
      id_destinataire: activeInterlocuteur.uid,
      contenu: '',
      file_name: file.name,
      file_type: file.type,
      file_size: file.size,
      uploading: true,
      date_envoi: { seconds: Math.floor(Date.now() / 1000) },
    };
    setMessages((prev) => [...prev, tempMsg]);

    try {
      const sentMessage = await envoyerMessageFichier(
        currentUser.uid,
        activeInterlocuteur.uid,
        file,
        courseParam || null
      );

      if (sentMessage && sentMessage.id) {
        setMessages((prev) => prev.filter((m) => m.id !== tempId));
        setMessages((prev) => [...prev, sentMessage]);
        loadConversations();
        toast.success('Fichier envoyé');
      } else {
        throw new Error('Aucun message de retour après envoi de fichier');
      }
    } catch (e) {
      console.error('Erreur upload de fichier :', e);
      setMessages((prev) => prev.map((m) => (m.id === tempId ? { ...m, uploading: false, uploadError: true } : m)));
      toast.error('Échec de l’envoi du fichier');
    } finally {
      setFileUploading(false);
      setIsDragActive(false);
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    await handleFileUpload(file);
  };

  // Démarrer un appel vocal
  const handleStartAudioCall = () => {
    if (!activeInterlocuteur) return;
    soundService.playNotification();
    setCallModalState({
      isOpen: true,
      callType: 'audio',
      interlocuteur: activeInterlocuteur,
    });
  };

  // Démarrer une vidéoconférence / appel vidéo
  const handleStartVideoCall = async () => {
    if (!activeInterlocuteur) return;
    soundService.playNotification();
    setCallModalState({
      isOpen: true,
      callType: 'video',
      interlocuteur: activeInterlocuteur,
    });
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[var(--color-bg)] text-[var(--color-text)] py-6 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto h-[80vh] bg-white rounded-3xl shadow-xl border border-[#2563eb]/20 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        
        {/* COLONNE GAUCHE : LISTE DES CONVERSATIONS & RECHERCHE */}
        <div className={`md:col-span-4 border-r border-gray-100 flex flex-col h-full bg-[var(--color-bg)]/40 ${
          activeInterlocuteur ? 'hidden md:flex' : 'flex'
        }`}>
          {/* Header Gauche */}
          <div className="p-4 border-b border-gray-100 bg-white/80 backdrop-blur-md">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#2563eb]" />
              Messagerie
            </h2>

            {/* Barre de recherche */}
            <div className="relative mt-3">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Rechercher un camarade..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-[#2563eb] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Zone de Contenu Gauche */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {/* Résultats de recherche */}
            {searchQuery ? (
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2">
                  Résultats ({searchResults.length})
                </span>
                {isSearching ? (
                  <div className="p-4 text-center text-sm text-gray-400">Recherche...</div>
                ) : searchResults.length === 0 ? (
                  <div className="p-4 text-center text-sm text-gray-400">Aucun utilisateur trouvé</div>
                ) : (
                  searchResults.map((user) => (
                    <motion.div
                      key={user.uid}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => {
                        setActiveInterlocuteur(user);
                        setSearchQuery('');
                      }}
                      className="p-3 rounded-2xl bg-white hover:bg-[#2563eb]/10 border border-gray-100 cursor-pointer flex items-center gap-3 transition-colors mt-2"
                    >
                      <img
                        src={user.photo_profil_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                        alt={user.username}
                        className="w-10 h-10 rounded-full object-cover border border-[#2563eb]/30"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-800 text-sm truncate">{user.username}</p>
                        <p className="text-xs text-gray-400 truncate">{user.email}</p>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            ) : (
              /* Liste des conversations existantes */
              conversations.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center mx-auto mb-3">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-gray-600">Aucune conversation</p>
                  <p className="text-xs text-gray-400 mt-1">Recherche un camarade pour échanger !</p>
                </div>
              ) : (
                conversations.map((conv) => (
                  <motion.div
                    key={conv.interlocuteurId}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setActiveInterlocuteur(conv.interlocuteur)}
                    className={`p-3 rounded-2xl cursor-pointer flex items-center gap-3 transition-all ${
                      activeInterlocuteur?.uid === conv.interlocuteurId
                        ? 'bg-[#2563eb]/15 border border-[#2563eb]/40 shadow-sm'
                        : 'bg-white hover:bg-gray-50 border border-gray-100'
                    }`}
                  >
                    <div className="relative flex-shrink-0">
                      <img
                        src={conv.interlocuteur?.photo_profil_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                        alt="Avatar"
                        className="w-11 h-11 rounded-full object-cover border border-[#2563eb]/30"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-800 text-sm truncate">
                          {conv.interlocuteur?.username || 'Utilisateur'}
                        </h4>
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{conv.lastMessage}</p>
                    </div>
                    {!conv.lu && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb] flex-shrink-0 animate-pulse" />
                    )}
                  </motion.div>
                ))
              )
            )}
          </div>
        </div>

        {/* COLONNE DROITE : CHAT ACTIF */}
        <div className={`md:col-span-8 flex flex-col h-full bg-white ${
          activeInterlocuteur ? 'flex' : 'hidden md:flex'
        }`}>
          {activeInterlocuteur ? (
            <>
              {/* Header du Chat */}
              <div className="p-4 border-b border-gray-100 bg-white/90 backdrop-blur-md flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveInterlocuteur(null)}
                    className="md:hidden p-1.5 rounded-xl hover:bg-gray-100 text-gray-600"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>

                  <div className="relative">
                    <img
                      src={activeInterlocuteur.photo_profil_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                      alt={activeInterlocuteur.username}
                      className="w-10 h-10 rounded-full object-cover border border-[#2563eb]/30"
                    />
                    <div className="absolute -bottom-0.5 -right-0.5">
                      <StatutBadge online={presenceData.online} lastSeen={presenceData.lastSeen} />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800 text-base leading-tight">
                      {activeInterlocuteur.username || 'Camarade'}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1.5">
                      {presenceData.online ? (
                        <span className="text-green-600 font-medium">En ligne</span>
                      ) : (
                        <span>Hors ligne</span>
                      )}
                      {presenceData.cours_actuel && (
                        <span className="text-[#1d4ed8] bg-[var(--color-bg)] px-2 py-0.5 rounded-md font-medium text-[11px]">
                          📚 En étude : {presenceData.cours_actuel}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Actions Appel Vocal et Appel Vidéo */}
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleStartAudioCall}
                    className="flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-2 rounded-xl font-semibold text-xs shadow-md hover:bg-emerald-700 transition-colors"
                    title="Appel vocal"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Vocal</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleStartVideoCall}
                    className="flex items-center gap-1.5 bg-[#2563eb] text-white px-3 py-2 rounded-xl font-semibold text-xs shadow-md shadow-[#2563eb]/20 hover:bg-[#1d4ed8] transition-colors"
                    title="Appel vidéo"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Vidéo</span>
                  </motion.button>
                </div>
              </div>

              {/* Zone des messages */}
              <div className="flex-1 overflow-y-auto p-4 bg-[var(--color-bg)]/20">
                {messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6">
                    <Sparkles className="w-8 h-8 text-[#2563eb] mb-2 animate-bounce" />
                    <p className="text-sm font-semibold text-gray-700">Démarre la conversation</p>
                    <p className="text-xs text-gray-400 mt-1 max-w-xs">
                      Pose des questions sur un cours, travaille en duo ou planifie une révision !
                    </p>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <MessageBubble
                      key={msg.id}
                      message={msg}
                      isMine={msg.id_expediteur === currentUser?.uid}
                      interlocuteurData={{
                        ...activeInterlocuteur,
                        online: presenceData.online,
                      }}
                    />
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Zone de Saisie */}
              <div
                className={`p-3 border-t border-gray-100 bg-white flex items-center gap-2 transition-all ${
                  isDragActive ? 'border-[#2563eb] bg-[#eff6ff]' : ''
                }`}
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <form onSubmit={handleSendMessage} className="flex-1 flex items-center gap-2">
                  {/* Bouton Micro Speech-to-Text */}
                  <button
                    type="button"
                    onClick={isListening ? stopListening : startListening}
                    className={`p-2.5 rounded-xl transition-all ${
                      isListening
                        ? 'bg-red-500 text-white animate-pulse'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    title={isListening ? "Arrêter la dictée" : "Dictée vocale"}
                  >
                    <Mic className="w-5 h-5" />
                  </button>

                  {/* Bouton upload de fichier */}
                  <button
                    type="button"
                    onClick={openFilePicker}
                    disabled={!activeInterlocuteur || fileUploading}
                    className={`p-2.5 rounded-xl transition-all ${
                      fileUploading
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    title="Envoyer un fichier"
                  >
                    <Paperclip className="w-5 h-5" />
                  </button>

                  {fileUploading && (
                    <span className="text-xs text-[#2563eb] font-semibold ml-2 animate-pulse">Envoi...</span>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="*/*"
                    onChange={handleFileSelected}
                    className="hidden"
                  />

                  {/* Input Texte */}
                  <input
                    type="text"
                    placeholder={isDragActive ? "Déposez un fichier ici pour l'envoyer" : isListening ? "Écoute en cours..." : "Écris ton message..."}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="flex-1 px-4 py-2.5 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-[#2563eb] transition-all"
                  />

                  {/* Bouton Envoi */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={!inputText.trim() || fileUploading}
                    className={`p-2.5 rounded-xl text-white font-medium shadow-md transition-all ${
                      inputText.trim() && !fileUploading
                        ? 'bg-[#2563eb] hover:bg-[#1d4ed8] shadow-[#2563eb]/30'
                        : 'bg-gray-300 cursor-not-allowed'
                    }`}
                  >
                    <Send className="w-5 h-5" />
                  </motion.button>
                </form>
              </div>
            </>
          ) : (
            /* État vide si aucune conversation sélectionnée */
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 rounded-3xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center mb-4">
                <MessageSquare className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-800">Espace de Collaboration</h3>
              <p className="text-xs text-gray-400 max-w-sm mt-1">
                Sélectionne une conversation à gauche ou recherche un camarade pour commencer à échanger et apprendre ensemble.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Modal d'appel Vocal / Vidéo */}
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
