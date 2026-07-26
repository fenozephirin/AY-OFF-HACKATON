import React from 'react';
import Navbar from './Navbar';
import AssistantVocal from '../ui/AssistantVocal';
import ChatbotPanel from '../ui/ChatbotPanel';
import InvitationModal from '../collaboration/InvitationModal';
import RappelManager from '../rappels/RappelManager';
import FocusTimerAvance from '../focustime/FocusTimerAvance';
import InteractiveBackground from '../ui/InteractiveBackground';
import { usePresence } from '../../hooks/usePresence';
import { useVideoConference } from '../../hooks/useVideoConference';

export default function MainLayout({ children }) {
  usePresence();
  const { incomingInvitation, clearInvitation } = useVideoConference();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col relative transition-colors duration-300 overflow-x-hidden">
      {/* Arrière-plan interactif */}
      <InteractiveBackground />

      {/* Navbar en haut */}
      <Navbar />

      {/* Contenu principal */}
      <main className="flex-1 w-full">{children}</main>

      {/* Modal d'invitation vidéo */}
      <InvitationModal invitation={incomingInvitation} onClose={clearInvitation} />

      {/* Chatbot Panel (slide depuis la droite) */}
      <AssistantVocal />
      <ChatbotPanel />

      {/* Rappels */}
      <RappelManager />

      {/* Focus Timer flottant */}
      <FocusTimerAvance />
    </div>
  );
}
