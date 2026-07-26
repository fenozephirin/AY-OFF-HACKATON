import React from 'react';

/**
 * Badge de statut en ligne réutilisable.
 * - Vert + pulse : en ligne
 * - Orange : absent (lastSeen < 5 min)
 * - Gris : hors ligne
 */
export default function StatutBadge({ online = false, lastSeen = null, size = 'md' }) {
  const now = Date.now();
  const diffMs = lastSeen ? now - lastSeen : Infinity;
  const diffMinutes = diffMs / 60000;

  let color = 'bg-gray-400';
  let label = 'Hors ligne';
  let pulse = false;

  if (online) {
    color = 'bg-green-500';
    label = 'En ligne';
    pulse = true;
  } else if (diffMinutes < 5) {
    color = 'bg-orange-400';
    label = `Vu il y a ${Math.max(1, Math.round(diffMinutes))} min`;
  } else if (lastSeen) {
    label = `Vu il y a ${Math.round(diffMinutes)} min`;
  }

  const sizeClass = size === 'sm' ? 'w-2.5 h-2.5' : size === 'lg' ? 'w-4 h-4' : 'w-3 h-3';

  return (
    <span className="relative inline-flex" title={label}>
      <span className={`${sizeClass} rounded-full ${color} border-2 border-[var(--color-bg)] shadow-sm`} />
      {pulse && (
        <span className={`absolute inset-0 ${sizeClass} rounded-full ${color} animate-ping opacity-50`} />
      )}
    </span>
  );
}
