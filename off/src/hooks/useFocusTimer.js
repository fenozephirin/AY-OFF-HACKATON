import { useState, useEffect, useRef, useCallback } from 'react';
import soundService from '../services/soundService';

/**
 * Hook avancé de gestion du Focus Timer.
 * Supporte les modes Pomodoro, Libre et Ultra-Focus.
 */
export function useFocusTimer() {
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentMode, setCurrentMode] = useState('focus'); // 'focus' | 'pause' | 'grande-pause'
  const [timerMode, setTimerMode] = useState('pomodoro'); // 'pomodoro' | 'libre' | 'ultra-focus'
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const [objectif, setObjectif] = useState('');
  const [sessionStartTime, setSessionStartTime] = useState(null);

  const intervalRef = useRef(null);
  const expectedRef = useRef(null);

  // Correction de drift temporel
  const tick = useCallback(() => {
    const now = Date.now();
    const drift = now - expectedRef.current;

    setTimeLeft((prev) => {
      if (prev <= 1) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        handleTimerEnd();
        return 0;
      }
      return prev - 1;
    });

    expectedRef.current += 1000;
    // Corrige le drift si > 50ms
    if (drift > 50) {
      expectedRef.current = now + 1000;
    }
  }, []);

  const handleTimerEnd = useCallback(() => {
    if (timerMode === 'pomodoro' && currentMode === 'focus') {
      const newCount = pomodoroCount + 1;
      setPomodoroCount(newCount);
      soundService.playLevelUp();

      if (newCount % 4 === 0) {
        // Grande pause après 4 pomodoros
        setCurrentMode('grande-pause');
        const pauseTime = 15 * 60;
        setTimeLeft(pauseTime);
        setTotalTime(pauseTime);
        startInterval();
      } else {
        // Petite pause
        setCurrentMode('pause');
        const pauseTime = 5 * 60;
        setTimeLeft(pauseTime);
        setTotalTime(pauseTime);
        startInterval();
      }
    } else if (timerMode === 'pomodoro' && (currentMode === 'pause' || currentMode === 'grande-pause')) {
      // Retour en mode focus
      setCurrentMode('focus');
      const focusTime = 25 * 60;
      setTimeLeft(focusTime);
      setTotalTime(focusTime);
      soundService.playNotification();
      startInterval();
    } else {
      // Fin de session pour les modes libre et ultra-focus
      setIsRunning(false);
      setIsPaused(false);
      soundService.playLevelUp();
    }
  }, [timerMode, currentMode, pomodoroCount]);

  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    expectedRef.current = Date.now() + 1000;
    intervalRef.current = setInterval(tick, 1000);
  }, [tick]);

  const start = useCallback((dureeMinutes, obj = '', mode = 'pomodoro') => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    const seconds = dureeMinutes * 60;
    setTimerMode(mode);
    setObjectif(obj);
    setTimeLeft(seconds);
    setTotalTime(seconds);
    setIsRunning(true);
    setIsPaused(false);
    setCurrentMode('focus');
    setPomodoroCount(0);
    setSessionStartTime(Date.now());

    soundService.playClick();

    expectedRef.current = Date.now() + 1000;
    intervalRef.current = setInterval(tick, 1000);
  }, [tick]);

  const pause = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsPaused(true);
    soundService.playClick();
  }, []);

  const resume = useCallback(() => {
    setIsPaused(false);
    soundService.playClick();
    expectedRef.current = Date.now() + 1000;
    intervalRef.current = setInterval(tick, 1000);
  }, [tick]);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    const elapsed = totalTime - timeLeft;
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(0);
    soundService.playError();

    return {
      dureeSecondes: elapsed,
      objectif,
      pomodoroCount,
      mode: timerMode,
      startTime: sessionStartTime,
    };
  }, [totalTime, timeLeft, objectif, pomodoroCount, timerMode, sessionStartTime]);

  const addTime = useCallback((minutes) => {
    setTimeLeft((prev) => prev + minutes * 60);
    setTotalTime((prev) => prev + minutes * 60);
    soundService.playSuccess();
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const progress = totalTime > 0 ? ((totalTime - timeLeft) / totalTime) * 100 : 0;

  return {
    timeLeft,
    totalTime,
    isRunning,
    isPaused,
    currentMode,
    timerMode,
    pomodoroCount,
    objectif,
    progress,
    start,
    pause,
    resume,
    stop,
    addTime,
  };
}
