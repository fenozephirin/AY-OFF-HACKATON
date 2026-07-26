import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { lancerAnalyseComplete } from '../firebase/analyseService';

export function useAnalyseIA() {
  const { currentUser } = useAuth();
  const [analyseData, setAnalyseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadAnalyse() {
      if (!currentUser) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const result = await lancerAnalyseComplete(currentUser.uid);
        setAnalyseData(result);
      } catch (err) {
        console.error("Erreur hook useAnalyseIA :", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    loadAnalyse();
  }, [currentUser]);

  return {
    analyse: analyseData,
    radarData: analyseData?.radarData || [],
    pointsForts: analyseData?.points_forts || [],
    axesAmelioration: analyseData?.axes_amelioration || [],
    suggestions: analyseData?.suggestions || [],
    miniProjet: analyseData?.miniProjet || null,
    resumeGlobal: analyseData?.resume_global || "",
    loading,
    error,
  };
}
