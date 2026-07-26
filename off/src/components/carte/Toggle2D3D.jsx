import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Box } from 'lucide-react';

export default function Toggle2D3D({ is3D, onToggle }) {
  return (
    <div className="bg-white/90 backdrop-blur-md p-1.5 rounded-2xl shadow-xl border border-[#2563eb]/30 flex items-center gap-1">
      {/* Bouton 2D */}
      <button
        onClick={() => is3D && onToggle(false)}
        className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
          !is3D ? 'text-white' : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        {!is3D && (
          <motion.div
            layoutId="toggle-active-bg"
            className="absolute inset-0 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] rounded-xl shadow-md"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <Layers className="w-4 h-4 relative z-10" />
        <span className="relative z-10">Vue 2D</span>
      </button>

      {/* Bouton 3D */}
      <button
        onClick={() => !is3D && onToggle(true)}
        className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
          is3D ? 'text-white' : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        {is3D && (
          <motion.div
            layoutId="toggle-active-bg"
            className="absolute inset-0 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] rounded-xl shadow-md"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <Box className="w-4 h-4 relative z-10" />
        <span className="relative z-10">Vue 3D</span>
      </button>
    </div>
  );
}
