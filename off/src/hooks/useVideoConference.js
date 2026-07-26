import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ecouterInvitations } from '../services/videoConferenceService';

export function useVideoConference() {
  const { currentUser } = useAuth();
  const [incomingInvitation, setIncomingInvitation] = useState(null);

  useEffect(() => {
    if (!currentUser) return;

    const unsubscribe = ecouterInvitations(currentUser.uid, (invitationData) => {
      setIncomingInvitation(invitationData);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const clearInvitation = () => setIncomingInvitation(null);

  return {
    incomingInvitation,
    clearInvitation,
  };
}
