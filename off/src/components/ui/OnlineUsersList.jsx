import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, MessageSquare, BookOpen, Sparkles } from 'lucide-react';
import { watchAllOnlineUsers } from '../../firebase/presenceService';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import StatutBadge from '../ui/StatutBadge';

export default function OnlineUsersList() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    const unsubscribe = watchAllOnlineUsers((users) => {
      // Filtrer l'utilisateur actuel
      const filtered = users.filter((u) => u.uid !== currentUser?.uid);
      setOnlineUsers(filtered);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const handleContactUser = (userId) => {
    navigate(`/messagerie?user=${userId}`);
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border border-[#2563eb]/20 relative overflow-hidden">
      {/* Header Widget */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-2xl bg-[#2563eb]/10 text-[#2563eb]">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-base">En direct sur Mi-bosy</h3>
            <p className="text-xs text-gray-400">Camarades connectés en temps réel</p>
          </div>
        </div>

        {/* Compteur animé */}
        <div className="flex items-center gap-1.5 bg-green-50 text-green-700 font-semibold px-3 py-1 rounded-full text-xs border border-green-200">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
          <span>{onlineUsers.length} en ligne</span>
        </div>
      </div>

      {/* Liste des utilisateurs (max 5) */}
      {onlineUsers.length === 0 ? (
        <div className="py-8 text-center bg-[var(--color-bg)]/40 rounded-2xl border border-dashed border-gray-200">
          <Sparkles className="w-6 h-6 text-[#2563eb] mx-auto mb-2 opacity-60" />
          <p className="text-xs font-medium text-gray-500">Aucun camarade en ligne pour le moment</p>
          <p className="text-[11px] text-gray-400 mt-0.5">Tes camarades apparaîtront dès qu'ils se connecteront.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {onlineUsers.slice(0, 5).map((user, idx) => (
            <motion.div
              key={user.uid}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-3 rounded-2xl bg-[var(--color-bg)]/40 hover:bg-[#2563eb]/10 border border-gray-100 transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex-shrink-0">
                  <img
                    src={user.photo_profil_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                    alt={user.username}
                    className="w-10 h-10 rounded-full object-cover border border-[#2563eb]/30"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5">
                    <StatutBadge online={true} size="sm" />
                  </div>
                </div>

                <div className="min-w-0">
                  <h4 className="font-semibold text-gray-800 text-sm truncate">{user.username || 'Camarade'}</h4>
                  {user.cours_actuel ? (
                    <p className="text-[11px] text-[#1d4ed8] truncate flex items-center gap-1 font-medium">
                      <BookOpen className="w-3 h-3 flex-shrink-0" />
                      {user.cours_actuel}
                    </p>
                  ) : (
                    <p className="text-[11px] text-gray-400 truncate">Disponible pour étudier</p>
                  )}
                </div>
              </div>

              <button
                onClick={() => handleContactUser(user.uid)}
                className="p-2 rounded-xl bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition-colors shadow-sm flex-shrink-0"
                title="Contacter"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
