import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Phone, Mail, Globe, Clock, BookOpen, Navigation, X, ExternalLink, ShieldCheck
} from 'lucide-react';
import soundService from '../../services/soundService';

export default function CentreDetailPanel({ centre, onClose, onItineraire }) {
  if (!centre) return null;

  const handleItineraireClick = () => {
    soundService.playClick();
    if (onItineraire) {
      onItineraire(centre);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed top-20 right-4 bottom-4 z-40 w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#2563eb]/30 flex flex-col overflow-hidden"
      >
        {/* Header de la fiche */}
        <div className="relative h-44 bg-gradient-to-tr from-[#26241e] to-[#1d4ed8] p-6 text-white flex flex-col justify-between overflow-hidden">
          {centre.image_url && (
            <img
              src={centre.image_url}
              alt={centre.nom}
              className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
            />
          )}

          <div className="relative z-10 flex justify-between items-start">
            <span className="px-3 py-1 bg-[#2563eb] text-white font-extrabold text-[11px] uppercase tracking-wider rounded-full shadow-md">
              {centre.type || 'Centre'}
            </span>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative z-10">
            <h3 className="text-xl font-bold leading-tight drop-shadow-md">{centre.nom}</h3>
            {centre.distanceKm !== undefined && (
              <p className="text-xs text-[var(--color-bg)] mt-1 font-semibold flex items-center gap-1">
                <Navigation className="w-3.5 h-3.5 text-[#2563eb]" />
                À {centre.distanceKm} km de votre position
              </p>
            )}
          </div>
        </div>

        {/* Corps de la fiche */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[var(--color-bg)]/20">
          
          {/* Adresse & Contacts */}
          <div className="space-y-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-xs">
            <div className="flex items-start gap-2.5 text-gray-700">
              <MapPin className="w-4 h-4 text-[#2563eb] flex-shrink-0 mt-0.5" />
              <span className="font-medium leading-relaxed">{centre.adresse}</span>
            </div>

            {centre.telephone && (
              <div className="flex items-center gap-2.5 text-gray-700">
                <Phone className="w-4 h-4 text-[#2563eb] flex-shrink-0" />
                <a href={`tel:${centre.telephone}`} className="font-semibold text-[#1d4ed8] hover:underline">
                  {centre.telephone}
                </a>
              </div>
            )}

            {centre.email && (
              <div className="flex items-center gap-2.5 text-gray-700">
                <Mail className="w-4 h-4 text-[#2563eb] flex-shrink-0" />
                <a href={`mailto:${centre.email}`} className="font-medium text-gray-600 hover:underline">
                  {centre.email}
                </a>
              </div>
            )}

            {centre.site_web && (
              <div className="flex items-center gap-2.5 text-gray-700">
                <Globe className="w-4 h-4 text-[#2563eb] flex-shrink-0" />
                <a
                  href={centre.site_web}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#2563eb] hover:underline flex items-center gap-1"
                >
                  Visiter le site officiel <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

            {centre.horaires && (
              <div className="flex items-center gap-2.5 text-gray-500 pt-2 border-t border-gray-100">
                <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span>Horaires : {centre.horaires}</span>
              </div>
            )}
          </div>

          {/* Description */}
          {centre.description && (
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Présentation</h4>
              <p className="text-xs text-gray-700 leading-relaxed bg-white p-4 rounded-2xl border border-gray-100">
                {centre.description}
              </p>
            </div>
          )}

          {/* Formations proposées */}
          {centre.formations && centre.formations.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#2563eb]" />
                Formations disponibles ({centre.formations.length})
              </h4>
              <div className="flex flex-wrap gap-2">
                {centre.formations.map((f, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-[var(--color-bg)] border border-[#2563eb]/30 text-[#1d4ed8] font-semibold text-xs rounded-xl shadow-xs"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Actions en bas */}
        <div className="p-4 bg-white border-t border-gray-100 grid grid-cols-2 gap-3">
          {centre.telephone && (
            <a
              href={`tel:${centre.telephone}`}
              className="py-3 px-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors text-center"
            >
              <Phone className="w-4 h-4 text-[#2563eb]" />
              Appeler
            </a>
          )}
          <button
            onClick={handleItineraireClick}
            className={`py-3 px-4 rounded-2xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#2563eb]/30 ${
              !centre.telephone ? 'col-span-2' : ''
            }`}
          >
            <Navigation className="w-4 h-4" />
            Tracer l'itinéraire
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
