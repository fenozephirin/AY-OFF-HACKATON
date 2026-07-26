import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Bookmark } from 'lucide-react';

export default function FloatingBooks() {
  return (
    <>
      {/* ── Livre 1 : Rouge Sombre (Draggable & Floating) ── */}
      <motion.div
        drag
        dragConstraints={{ left: -500, right: 500, top: -200, bottom: 800 }}
        whileDrag={{ scale: 1.2, zIndex: 60, cursor: 'grabbing' }}
        initial={{ x: 20, y: 120 }}
        animate={{
          y: [120, 95, 135, 105, 120],
          x: [20, 40, 15, 35, 20],
          rotate: [-8, 4, -10, 6, -8],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="fixed top-28 left-6 z-30 cursor-grab select-none pointer-events-auto"
        title="Livre Rouge Sombre Mi-bosy (Faites-le glisser !)"
      >
        <div className="relative w-16 h-20 bg-gradient-to-br from-[#7f1d1d] via-[#991b1b] to-[#450a0a] rounded-r-md rounded-l-sm shadow-[0_12px_25px_rgba(0,0,0,0.5)] border-y border-r border-red-500/40 hover:shadow-[0_0_25px_rgba(239,68,68,0.6)] transition-all">
          {/* Reliure / Dos du livre */}
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#450a0a] to-[#7f1d1d] rounded-l-sm border-r border-red-900/60" />
          {/* Marque-page jaune */}
          <div className="absolute top-0 right-3 w-2 h-7 bg-amber-400 rounded-b-sm shadow-md" />
          {/* Contenu et titre de couverture */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-1 text-center pl-2">
            <BookOpen className="w-5 h-5 text-amber-200 mb-0.5 drop-shadow" />
            <span className="text-[7px] font-black tracking-widest text-amber-100 uppercase">ARCHI</span>
            <div className="w-7 h-0.5 bg-amber-400/50 mt-1 rounded-full" />
          </div>
          {/* Tranche de papier blanc/crème */}
          <div className="absolute right-0 top-1 bottom-1 w-1 bg-amber-50/90 rounded-r-xs" />
        </div>
      </motion.div>

      {/* ── Livre 2 : Jaune Doré (Draggable & Floating) ── */}
      <motion.div
        drag
        dragConstraints={{ left: -800, right: 300, top: -200, bottom: 800 }}
        whileDrag={{ scale: 1.2, zIndex: 60, cursor: 'grabbing' }}
        initial={{ x: -20, y: 260 }}
        animate={{
          y: [260, 290, 245, 275, 260],
          x: [-20, -5, -35, -15, -20],
          rotate: [10, -5, 12, -2, 10],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="fixed top-44 right-8 z-30 cursor-grab select-none pointer-events-auto"
        title="Livre Jaune Mi-bosy (Faites-le glisser !)"
      >
        <div className="relative w-16 h-20 bg-gradient-to-br from-[#f59e0b] via-[#d97706] to-[#78350f] rounded-r-md rounded-l-sm shadow-[0_12px_25px_rgba(0,0,0,0.5)] border-y border-r border-amber-300/50 hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] transition-all">
          {/* Reliure / Dos du livre */}
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#78350f] to-[#d97706] rounded-l-sm border-r border-amber-900/60" />
          {/* Marque-page rouge */}
          <div className="absolute top-0 right-3 w-2 h-7 bg-red-700 rounded-b-sm shadow-md" />
          {/* Contenu et titre de couverture */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-1 text-center pl-2">
            <Bookmark className="w-5 h-5 text-red-950 mb-0.5 drop-shadow" />
            <span className="text-[7px] font-black tracking-widest text-red-950 uppercase">CODE</span>
            <div className="w-7 h-0.5 bg-red-900/50 mt-1 rounded-full" />
          </div>
          {/* Tranche de papier blanc/crème */}
          <div className="absolute right-0 top-1 bottom-1 w-1 bg-amber-50/90 rounded-r-xs" />
        </div>
      </motion.div>
    </>
  );
}
