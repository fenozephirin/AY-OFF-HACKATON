import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Video, VideoOff, Mic, MicOff, PhoneOff, Users, UserPlus,
  ShieldCheck, ShieldAlert, Check, X, Sparkles, Volume2, Share2, Monitor
} from 'lucide-react';
import toast from 'react-hot-toast';
import soundService from '../../services/soundService';
import { getRoomDetails, getRoomRequests, respondToRoomRequest, inviteToRoom, leaveRoom, getOnlineFriends } from '../../services/apiService';

export default function VideoCallModal({
  isOpen,
  onClose,
  callType = 'video', // 'video' | 'audio' | 'room'
  interlocuteur = null, // pour appel 1-sur-1
  roomId = null,        // pour room vidéo conférence
  roomName = '',
  currentUser = null,
}) {
  const [micActive, setMicActive] = useState(true);
  const [cameraActive, setCameraActive] = useState(callType !== 'audio');
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [callStatus, setCallStatus] = useState('Connecté'); // 'Sonnerie...' | 'Connecté' | 'En attente...'

  // Room states
  const [roomData, setRoomData] = useState(null);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [onlineFriends, setOnlineFriends] = useState([]);
  const [invitedFriends, setInvitedFriends] = useState({});

  const localVideoRef = useRef(null);

  // Timer de durée d'appel
  useEffect(() => {
    let timer;
    if (isOpen) {
      setCallDuration(0);
      timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isOpen]);

  // WebRTC / Caméra locale simulation
  useEffect(() => {
    if (!isOpen || callType === 'audio') return;

    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.warn('[VideoCallModal] Erreur caméra réelle (fallback simulation) :', err.message);
      }
    }

    setupCamera();

    return () => {
      if (localVideoRef.current && localVideoRef.current.srcObject) {
        const tracks = localVideoRef.current.srcObject.getTracks();
        tracks.forEach((t) => t.stop());
      }
    };
  }, [isOpen, callType, cameraActive]);

  // Polling des détails de la room et des demandes d'accès si en mode room
  useEffect(() => {
    if (!isOpen || !roomId) return;

    let active = true;

    async function fetchRoomState() {
      if (!active) return;
      try {
        const details = await getRoomDetails(roomId);
        setRoomData(details);

        if (details?.isHost) {
          const reqs = await getRoomRequests(roomId);
          setPendingRequests(reqs);
        }
      } catch (e) {
        console.warn('[VideoCallModal] Erreur room state:', e.message);
      }

      if (active) setTimeout(fetchRoomState, 3000);
    }

    fetchRoomState();
    return () => { active = false; };
  }, [isOpen, roomId]);

  // Action: Répondre à une demande d'accès (Accepter / Refuser)
  const handleRespondRequest = async (requestId, targetUserId, action) => {
    soundService.playClick();
    try {
      await respondToRoomRequest(roomId, targetUserId, action);
      setPendingRequests((prev) => prev.filter((r) => r.userId !== targetUserId));
      toast.success(action === 'approve' ? 'Accès autorisé !' : 'Demande refusée.');
    } catch (e) {
      toast.error('Erreur lors du traitement de la demande.');
    }
  };

  // Action: Inviter un ami connecté
  const handleOpenInvite = async () => {
    soundService.playClick();
    setShowInviteModal(true);
    try {
      const friends = await getOnlineFriends();
      setOnlineFriends(friends);
    } catch (e) {
      console.warn('Erreur chargement amis en ligne:', e);
    }
  };

  const handleInviteFriend = async (friend) => {
    soundService.playClick();
    const fId = friend.uid || friend.id;
    try {
      await inviteToRoom(roomId, fId);
      setInvitedFriends((prev) => ({ ...prev, [fId]: true }));
      toast.success(`Invitation envoyée à ${friend.name || friend.username} !`);
    } catch (e) {
      toast.error('Impossible d\'envoyer l\'invitation.');
    }
  };

  // Fermer / Quitter l'appel
  const handleEndCall = async () => {
    soundService.playClick();
    if (roomId) {
      try { await leaveRoom(roomId); } catch (e) {}
    }
    onClose();
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  const isRoomMode = Boolean(roomId || roomData);
  const targetName = isRoomMode ? (roomData?.name || roomName || 'Room Vidéo Conférence') : (interlocuteur?.nom || interlocuteur?.username || 'Ami');
  const targetAvatar = interlocuteur?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${targetName}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="w-full max-w-4xl glass-card rounded-3xl border border-[#2563eb]/30 overflow-hidden shadow-2xl flex flex-col h-[650px] relative bg-[#0a0f1d]"
        >
          {/* EN-TÊTE DE L'APPEL */}
          <div className="p-4 bg-black/40 border-b border-white/10 flex items-center justify-between z-20">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              <div>
                <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                  {isRoomMode ? <Users className="w-4 h-4 text-[#2563eb]" /> : <Video className="w-4 h-4 text-[#2563eb]" />}
                  {targetName}
                </h3>
                <p className="text-[11px] text-slate-400 font-mono">
                  {callStatus} • {formatTime(callDuration)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isRoomMode && (
                <button
                  onClick={handleOpenInvite}
                  className="px-3 py-1.5 bg-[#2563eb]/20 text-[#60a5fa] hover:bg-[#2563eb] hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border border-[#2563eb]/40"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  Inviter un ami
                </button>
              )}
              <button
                onClick={handleEndCall}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* BANDEAU DEMANDES EN ATTENTE (Réservé à l'Hôte de la Room) */}
          {isRoomMode && roomData?.isHost && pendingRequests.length > 0 && (
            <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-b border-amber-500/30 p-3 px-6 flex items-center justify-between z-20">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <ShieldAlert className="w-4 h-4 animate-bounce" />
                <span>{pendingRequests.length} demande(s) d'accès en attente d'approbation :</span>
              </div>
              <div className="flex items-center gap-2">
                {pendingRequests.map((req) => (
                  <div key={req.userId} className="flex items-center gap-2 bg-black/60 px-3 py-1 rounded-xl text-xs">
                    <span className="text-white font-semibold">{req.name}</span>
                    <button
                      onClick={() => handleRespondRequest(req.requestId, req.userId, 'approve')}
                      className="p-1 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 font-bold"
                      title="Autoriser l'accès"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleRespondRequest(req.requestId, req.userId, 'reject')}
                      className="p-1 bg-red-500 text-white rounded-lg hover:bg-red-600 font-bold"
                      title="Refuser"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FLUX VIDÉO / CONTENU PRINCIPAL */}
          <div className="flex-1 relative bg-slate-950 flex items-center justify-center overflow-hidden">
            {callType === 'audio' ? (
              // Mode Audio
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-[#2563eb] to-indigo-600 p-1 animate-pulse">
                    <img src={targetAvatar} alt={targetName} className="w-full h-full rounded-full object-cover" />
                  </div>
                  <span className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-500 rounded-full border-2 border-slate-900" />
                </div>
                <h4 className="text-xl font-extrabold text-white">{targetName}</h4>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                  <Volume2 className="w-4 h-4 text-[#2563eb] animate-ping" />
                  <span>En communication vocale haute fidélité</span>
                </div>
              </div>
            ) : (
              // Mode Vidéo / Room Multi-Participants
              <div className="w-full h-full relative grid grid-cols-1 md:grid-cols-2 gap-2 p-2">
                {/* Flux vidéo principal */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-white/10 flex items-center justify-center">
                  <video
                    ref={localVideoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover transform -scale-x-100"
                  />
                  {!cameraActive && (
                    <div className="absolute inset-0 bg-slate-900 flex items-center justify-center text-slate-500 font-bold text-xs">
                      Caméra désactivée
                    </div>
                  )}
                  <span className="absolute bottom-3 left-3 px-3 py-1 bg-black/60 text-white font-bold text-xs rounded-xl backdrop-blur-md">
                    Vous ({currentUser?.displayName || currentUser?.username || 'Moi'})
                  </span>
                </div>

                {/* Second participant ou grille de room */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-white/10 flex items-center justify-center">
                  {isRoomMode && roomData?.participants?.length > 1 ? (
                    <div className="grid grid-cols-2 gap-2 p-4 w-full h-full overflow-y-auto">
                      {roomData.participants
                        .filter((p) => p.userId !== currentUser?.uid && p.status === 'approved')
                        .map((p) => (
                          <div key={p.id} className="p-3 bg-slate-800/80 rounded-2xl flex flex-col items-center justify-center border border-white/10">
                            <img src={p.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.name}`} alt={p.name} className="w-12 h-12 rounded-xl object-cover mb-2" />
                            <span className="text-xs font-bold text-white truncate max-w-full">{p.name}</span>
                            {p.isHost && <span className="text-[9px] bg-[#2563eb] text-white px-2 py-0.5 rounded-full font-extrabold mt-1">Hôte</span>}
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6 space-y-3">
                      <img src={targetAvatar} alt={targetName} className="w-20 h-20 rounded-2xl object-cover border-2 border-[#2563eb]" />
                      <h5 className="text-sm font-bold text-white">{targetName}</h5>
                      <span className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1 rounded-full">
                        Connecté • Flux HD
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* BARRE DE CONTRÔLE INFÉRIEURE */}
          <div className="p-4 bg-black/60 border-t border-white/10 flex items-center justify-center gap-4 z-20">
            {/* Micro */}
            <button
              onClick={() => setMicActive(!micActive)}
              className={`p-4 rounded-2xl font-bold transition-all shadow-lg ${
                micActive ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-red-500 text-white'
              }`}
            >
              {micActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>

            {/* Caméra */}
            {callType !== 'audio' && (
              <button
                onClick={() => setCameraActive(!cameraActive)}
                className={`p-4 rounded-2xl font-bold transition-all shadow-lg ${
                  cameraActive ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-red-500 text-white'
                }`}
              >
                {cameraActive ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>
            )}

            {/* Partage d'écran */}
            <button
              onClick={() => {
                setIsScreenSharing(!isScreenSharing);
                toast.success(!isScreenSharing ? "Partage d'écran activé !" : "Partage d'écran arrêté.");
              }}
              className={`p-4 rounded-2xl font-bold transition-all shadow-lg ${
                isScreenSharing ? 'bg-[#2563eb] text-white' : 'bg-slate-800 text-white hover:bg-slate-700'
              }`}
              title="Partager mon écran"
            >
              <Monitor className="w-5 h-5" />
            </button>

            {/* Raccrocher */}
            <button
              onClick={handleEndCall}
              className="p-4 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold hover:from-red-700 hover:to-rose-700 shadow-warm flex items-center gap-2 px-6"
            >
              <PhoneOff className="w-5 h-5" />
              <span className="text-xs font-extrabold uppercase tracking-wider">Raccrocher</span>
            </button>
          </div>

          {/* MODAL INVITATION D'AMIS EN LIGNE */}
          {showInviteModal && (
            <div className="absolute inset-0 z-30 bg-black/85 backdrop-blur-md flex items-center justify-center p-6">
              <div className="w-full max-w-md glass-card rounded-3xl p-6 border border-[#2563eb]/40 space-y-4">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <h4 className="font-extrabold text-sm text-white flex items-center gap-2">
                    <UserPlus className="w-4 h-4 text-[#2563eb]" /> Inviter un ami en ligne
                  </h4>
                  <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="max-h-60 overflow-y-auto space-y-2">
                  {onlineFriends.length === 0 ? (
                    <div className="text-center py-6 text-slate-400 text-xs">
                      Aucun ami actuellement en ligne.
                    </div>
                  ) : (
                    onlineFriends.map((f) => {
                      const fId = f.uid || f.id;
                      const isInvited = invitedFriends[fId];
                      return (
                        <div key={fId} className="p-3 bg-slate-900/80 rounded-2xl border border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img src={f.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${f.name}`} alt={f.name} className="w-8 h-8 rounded-xl object-cover" />
                            <div>
                              <p className="text-xs font-bold text-white">{f.name}</p>
                              <span className="text-[10px] text-emerald-400 font-semibold">● En ligne</span>
                            </div>
                          </div>

                          <button
                            onClick={() => handleInviteFriend(f)}
                            disabled={isInvited}
                            className="px-3 py-1.5 bg-[#2563eb] text-white text-xs font-bold rounded-xl disabled:opacity-50"
                          >
                            {isInvited ? 'Invitations transmise' : 'Inviter'}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
