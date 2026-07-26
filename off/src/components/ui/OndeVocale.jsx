import React from 'react';
import { motion } from 'framer-motion';

export default function OndeVocale({ isActive = false, count = 5, color = '#1d4ed8' }) {
  const bars = Array.from({ length: count });

  return (
    <div className="flex items-center justify-center gap-1.5 h-8 px-2">
      {bars.map((_, idx) => (
        <motion.div
          key={idx}
          animate={{
            height: isActive ? [6, 28, 10, 32, 8] : 6,
          }}
          transition={{
            repeat: isActive ? Infinity : 0,
            duration: 0.7,
            delay: idx * 0.12,
            ease: 'easeInOut',
          }}
          style={{ backgroundColor: color }}
          className="w-1.5 rounded-full shadow-sm"
        />
      ))}
    </div>
  );
}
