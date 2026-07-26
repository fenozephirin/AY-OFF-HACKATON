import React from 'react';
import { motion } from 'framer-motion';
import { Globe, MapPin } from 'lucide-react';

export default function CarteLoader() {
  return (
    <div className="absolute inset-0 z-30 bg-[var(--color-bg)]/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
      {/* Globe 3D rotatif représenté par icône et effet ring */}
      <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-4 border-dashed border-[#2563eb]"
        />
        <motion.div
          animate={{ scale: [0.9, 1.1, 0.9] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#2563eb] to-[#1d4ed8] flex items-center justify-center shadow-xl text-white"
        >
          <Globe className="w-8 h-8 animate-spin-slow" />
        </motion.div>
        <div className="absolute -top-1 right-2">
          <MapPin className="w-6 h-6 text-[#1d4ed8] animate-bounce" />
        </div>
      </div>

      {/* Titres */}
      <h3 className="text-xl font-extrabold text-[var(--color-text)]">Chargement de la Carte 3D...</h3>
      <p className="text-xs text-gray-500 max-w-xs mt-1">
        Localisation des centres de formation et modélisation des bâtiments en relief.
      </p>

      {/* Barre de progression */}
      <div className="w-48 h-2 bg-gray-200 rounded-full mt-6 overflow-hidden">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="h-full bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] rounded-full"
        />
      </div>
    </div>
  );
}
