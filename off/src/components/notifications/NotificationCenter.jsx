import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, BellOff, CheckCheck, Trash2, X, Info, CheckCircle2,
  AlertCircle, Sparkles, AlarmClock, ExternalLink, Loader2
} from 'lucide-react';
import {
  ecouterNotifications, marquerLue, marquerToutesLues, supprimerNotification
} from '../../firebase/notificationService';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const TYPE_CONFIG = {
  INFO:         { icon: Info,          color: 'text-[#2563eb]',   bg: 'bg-[#2563eb]/10', label: 'Info' },
  SUCCES:       { icon: CheckCircle2,  color: 'text-emerald-500', bg: 'bg-emerald-50',    label: 'Succès' },
  RAPPEL:       { icon: AlarmClock,    color: 'text-amber-500',   bg: 'bg-amber-50',      label: 'Rappel' },
  ERREUR:       { icon: AlertCircle,   color: 'text-red-500',     bg: 'bg-red-50',        label: 'Erreur' },
  IA:           { icon: Sparkles,      color: 'text-violet-500',  bg: 'bg-violet-50',     label: 'IA' },
  MISE_A_JOUR:  { icon: Sparkles,      color: 'text-[#2563eb]',   bg: 'bg-[#2563eb]/10', label: 'Mise à jour' },
  NOUVEAUTE:    { icon: Bell,          color: 'text-[#2563eb]',   bg: 'bg-[#2563eb]/10', label: 'Nouveauté' },
};

export default function NotificationCenter({ isOpen, onClose }) {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const panelRef = useRef(null);

  const nonLues = notifications.filter((n) => !n.lue).length;

  useEffect(() => {
    if (!currentUser) return;
    let unsubscribe = () => {};
    try {
      unsubscribe = ecouterNotifications(currentUser.uid, (notifs) => {
        setNotifications(notifs);
        setLoading(false);
      });
    } catch (err) {
      console.warn('[NotificationCenter] ecouterNotifications failed:', err);
      setNotifications([]);
      setLoading(false);
    }
    return () => unsubscribe?.();
  }, [currentUser]);

  // Fermer en cliquant en dehors
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        onClose?.();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  const handleLue = async (id) => {
    await marquerLue(id);
  };

  const handleToutesLues = async () => {
    await marquerToutesLues(currentUser?.uid);
  };

  const handleSupprimer = async (id) => {
    await supprimerNotification(id);
  };

  const handleClick = async (notif) => {
    if (!notif.lue) await marquerLue(notif.id);
    if (notif.lien) navigate(notif.lien);
  };

  const formatDate = (ts) => {
    if (!ts) return 'À l\'instant';
    const d = ts?.toDate ? ts.toDate() : new Date(ts?.seconds * 1000);
    if (!d || isNaN(d)) return '';
    const now = new Date();
    const diff = Math.floor((now - d) / 1000);
    if (diff < 60) return 'À l\'instant';
    if (diff < 3600) return `Il y a ${Math.floor(diff / 60)} min`;
    if (diff < 86400) return `Il y a ${Math.floor(diff / 3600)}h`;
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={panelRef}
          initial={{ opacity: 0, y: -10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.96 }}
          className="absolute top-14 right-0 z-50 w-96 max-h-[85vh] flex flex-col glass-hero border border-[#2563eb]/20 rounded-3xl shadow-warm-lg overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#2563eb]/10 bg-gradient-to-r from-[#2563eb]/8 to-transparent">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#2563eb]" />
              <span className="font-extrabold text-[var(--color-text)] text-base">Notifications</span>
              {nonLues > 0 && (
                <span className="px-2 py-0.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white text-xs font-bold rounded-full shadow-warm">
                  {nonLues}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {nonLues > 0 && (
                <button
                  onClick={handleToutesLues}
                  className="text-xs text-[#2563eb] hover:text-[#1d4ed8] font-semibold flex items-center gap-1 transition-colors"
                  title="Tout marquer comme lu"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Tout lire
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl hover:bg-[#2563eb]/10 text-[var(--color-text-muted)] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Liste */}
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <Loader2 className="w-6 h-6 text-[#2563eb] animate-spin" />
              </div>
            ) : notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40 text-center px-6">
                <BellOff className="w-12 h-12 text-[#2563eb]/20 mb-3" />
                <p className="text-[var(--color-text-muted)] font-semibold text-sm">Aucune notification</p>
                <p className="text-[var(--color-text-muted)]/60 text-xs mt-1">Tu es à jour ! 🎉</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {notifications.map((notif) => {
                  const config = TYPE_CONFIG[notif.type] || TYPE_CONFIG.INFO;
                  const Icon = config.icon;
                  return (
                    <div
                      key={notif.id}
                      onClick={() => handleClick(notif)}
                      className={`flex items-start gap-3 px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors relative ${
                        !notif.lue ? 'bg-[var(--color-bg)]/40' : ''
                      }`}
                    >
                      {!notif.lue && (
                        <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#2563eb]" />
                      )}

                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${config.bg}`}>
                        <Icon className={`w-4.5 h-4.5 ${config.color}`} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-bold ${notif.lue ? 'text-gray-600' : 'text-[var(--color-text)]'}`}>
                          {notif.titre}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{notif.message}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${config.bg} ${config.color}`}>
                            {config.label}
                          </span>
                          <span className="text-[10px] text-gray-300">{formatDate(notif.date)}</span>
                          {notif.lien && (
                            <ExternalLink className="w-3 h-3 text-gray-300" />
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col items-center gap-1 ml-1">
                        {!notif.lue && (
                          <button
                            onClick={(e) => { e.stopPropagation(); handleLue(notif.id); }}
                            className="p-1 rounded-lg hover:bg-green-50 text-green-400 transition-colors"
                            title="Marquer comme lu"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={(e) => { e.stopPropagation(); handleSupprimer(notif.id); }}
                          className="p-1 rounded-lg hover:bg-red-50 text-red-300 transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Badge de notification pour la Navbar */
export function NotificationBadge({ count }) {
  if (!count || count === 0) return null;
  return (
    <motion.span
      key={count}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md"
    >
      {count > 9 ? '9+' : count}
    </motion.span>
  );
}
