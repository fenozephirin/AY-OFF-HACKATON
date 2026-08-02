import React from 'react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCheck, Paperclip } from 'lucide-react';
import StatutBadge from '../ui/StatutBadge';

export default function MessageBubble({ message, isMine, interlocuteurData }) {
  const dateObj = message.date_envoi?.seconds
    ? new Date(message.date_envoi.seconds * 1000)
    : new Date();

  const formattedTime = formatDistanceToNow(dateObj, { addSuffix: true, locale: fr });

  return (
    <motion.div
      initial={{ opacity: 0, x: isMine ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex items-end gap-2.5 my-2.5 ${isMine ? 'justify-end' : 'justify-start'}`}
    >
      {/* Avatar pour l'interlocuteur */}
      {!isMine && (
        <div className="relative flex-shrink-0">
          <img
            src={interlocuteurData?.photo_profil_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
            alt="Avatar"
            className="w-8 h-8 rounded-full object-cover border border-[#2563eb]/30"
          />
          <div className="absolute -bottom-0.5 -right-0.5">
            <StatutBadge online={interlocuteurData?.online} size="sm" />
          </div>
        </div>
      )}

      {/* Bulle de message */}
      <div className={`max-w-[75%] md:max-w-[65%] rounded-2xl p-3.5 shadow-sm ${
        isMine
          ? 'bg-[#2563eb]/15 text-gray-800 rounded-br-none border border-[#2563eb]/30'
          : 'bg-white text-gray-800 rounded-bl-none border border-[#1d4ed8]/20'
      }`}>
        {/* Contenu textuel */}
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words font-sans">
          {message.contenu}
        </p>

        {/* Card spéciale si lié à un cours */}
        {message.id_cours && (
          <div className="mt-2.5 pt-2 border-t border-gray-200/50 flex items-center justify-between gap-3 bg-[var(--color-bg)] p-2.5 rounded-xl">
            <div className="flex items-center gap-2 overflow-hidden">
              <BookOpen className="w-4 h-4 text-[#1d4ed8] flex-shrink-0" />
              <span className="text-xs font-semibold text-gray-700 truncate">
                Leçon : {message.id_cours}
              </span>
            </div>
            <Link
              to={`/lecon/${message.id_cours}`}
              className="text-xs font-medium bg-[#2563eb] text-white px-2.5 py-1 rounded-lg hover:bg-[#1d4ed8] transition-colors flex-shrink-0"
            >
              Rejoindre
            </Link>
          </div>
        )}

        {/* Pièce jointe */}
        {message.uploading && (
          <div className="mt-3 block overflow-hidden rounded-2xl border border-[#2563eb]/20 bg-white p-3 text-left">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <Paperclip className="w-4 h-4 text-[#2563eb] flex-shrink-0" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-800">
                    {message.file_name || 'Fichier en cours...'}
                  </p>
                  <p className="text-[10px] text-gray-500 truncate">
                    Envoi en cours...
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-gray-400">...</span>
            </div>
            {message.uploadError && (
              <div className="mt-2 text-xs text-red-600">Échec de l'envoi</div>
            )}
          </div>
        )}

        {message.file_url && (
          <a
            href={message.file_url}
            target="_blank"
            rel="noreferrer"
            className="mt-3 block overflow-hidden rounded-2xl border border-[#2563eb]/20 bg-white p-3 text-left transition hover:bg-[#eff6ff]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <Paperclip className="w-4 h-4 text-[#2563eb] flex-shrink-0" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-800">
                    {message.file_name || 'Fichier joint'}
                  </p>
                  <p className="text-[10px] text-gray-500 truncate">
                    {message.file_type || 'Fichier'}{message.file_size ? ` · ${Math.round(message.file_size / 1024)} KB` : ''}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-[#2563eb]">Télécharger</span>
            </div>
          </a>
        )}

        {/* Heure et statut de lecture */}
        <div className={`flex items-center gap-1 mt-1 text-[10px] text-gray-400 ${isMine ? 'justify-end' : 'justify-start'}`}>
          <span>{formattedTime}</span>
          {isMine && (
            <CheckCheck className={`w-3.5 h-3.5 ${message.lu ? 'text-[#1d4ed8]' : 'text-gray-300'}`} />
          )}
        </div>
      </div>
    </motion.div>
  );
}
