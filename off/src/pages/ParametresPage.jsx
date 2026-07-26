import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings, Sun, Moon, Monitor, Globe, Volume2, Mic, Camera, MapPin,
  Bell, Mail, Clock, ShieldAlert, Download, Trash2, Info, Check, AlertTriangle,
  Loader2, Lock, Flame
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLangue } from '../context/LangueContext';
import { useTheme } from '../context/ThemeContext';
import { saveHybridDoc, getHybridDoc } from '../services/hybridStorageService';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { deleteUser, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { db, auth } from '../firebase/config';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

import {
  requestMicrophonePermission,
  requestCameraPermission,
  requestGeolocationPermission,
} from '../services/permissionService';

export default function ParametresPage() {
  const { theme, setTheme } = useTheme();
  const { langue, setLangue, t } = useLangue();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('apparence');
  const [loading, setLoading] = useState(true);

  // Autorisations & Preferences State
  const [autorisations, setAutorisations] = useState({
    son: true,
    micro: false,
    camera: false,
    localisation: false,
  });

  const [notifs, setNotifs] = useState({
    emailInactivite: true,
    emailObjectif: true,
    emailFelicitations: true,
    emailActionIA: true,
    inappMessage: true,
    inappVideo: true,
    inappAnnonces: true,
    heureRappel: '20:00',
  });

  const [focusPref, setFocusPref] = useState({
    modeParDefaut: 'pomodoro',
    dureePomodoro: 25,
    dureePause: 5,
    sonAmbiantDefaut: 'silence',
    objectifHebdoHeures: 10,
  });

  // Modal suppression de compte
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    loadUserSettings();
  }, [currentUser]);

  const loadUserSettings = async () => {
    setLoading(true);
    try {
      const data = await getHybridDoc('users', currentUser.uid);
      if (data) {
        if (data.autorisations) setAutorisations((prev) => ({ ...prev, ...data.autorisations }));
        if (data.notifications) setNotifs((prev) => ({ ...prev, ...data.notifications }));
        if (data.focusPref) setFocusPref((prev) => ({ ...prev, ...data.focusPref }));
      }
    } catch (e) {
      console.warn('Erreur chargement paramètres :', e);
    }
    setLoading(false);
  };

  const saveSettings = async (section, updatedData) => {
    if (!currentUser) return;
    try {
      await saveHybridDoc('users', currentUser.uid, {
        [section]: updatedData,
      });
      toast.success(t('commun.succes', 'Paramètres enregistrés !'));
    } catch (e) {
      console.error('Erreur sauvegarde paramètres :', e);
      toast.error(t('commun.erreur', 'Erreur lors de la sauvegarde'));
    }
  };

  const handleToggleAutorisation = async (key) => {
    const nextVal = !autorisations[key];

    // Demander permissions navigateur si activé
    if (nextVal) {
      if (key === 'micro') {
        const ok = await requestMicrophonePermission();
        if (!ok) return;
      } else if (key === 'camera') {
        const ok = await requestCameraPermission();
        if (!ok) return;
      } else if (key === 'localisation') {
        const pos = await requestGeolocationPermission();
        if (!pos) return;
        if (currentUser?.uid) {
          try {
            await setDoc(doc(db, 'users', currentUser.uid), {
              location: { latitude: pos.latitude, longitude: pos.longitude },
            }, { merge: true });
          } catch (e) {
            console.warn('Erreur sauvegarde localisation :', e);
          }
        }
      }
    }

    const updated = { ...autorisations, [key]: nextVal };
    setAutorisations(updated);
    await saveSettings('autorisations', updated);
  };

  const handleToggleNotif = async (key) => {
    const updated = { ...notifs, [key]: !notifs[key] };
    setNotifs(updated);
    await saveSettings('notifications', updated);
  };

  const handleHeureRappelChange = async (val) => {
    const updated = { ...notifs, heureRappel: val };
    setNotifs(updated);
    await saveSettings('notifications', updated);
  };

  const handleFocusPrefChange = async (key, val) => {
    const updated = { ...focusPref, [key]: val };
    setFocusPref(updated);
    await saveSettings('focusPref', updated);
  };

  // Télécharger toutes les données utilisateur en JSON
  const handleExportData = async () => {
    if (!currentUser) return;
    try {
      const snap = await getDoc(doc(db, 'users', currentUser.uid));
      const userData = snap.exists() ? snap.data() : {};

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userData, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `mibosy_donnees_${currentUser.uid}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      toast.success('Données téléchargées avec succès !');
    } catch (e) {
      toast.error('Erreur lors du téléchargement des données');
    }
  };

  // Suppression de compte en 2 étapes
  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    if (!deletePassword) return;
    setDeleting(true);

    try {
      // 1. Réauthentification
      const credential = EmailAuthProvider.credential(currentUser.email, deletePassword);
      await reauthenticateWithCredential(auth.currentUser, credential);

      const uid = currentUser.uid;

      // 2. Nettoyer Firestore
      const collectionsToClean = ['sessions_focus', 'rappels', 'notifications', 'messages'];
      for (const colName of collectionsToClean) {
        const q = query(collection(db, colName), where('userId', '==', uid));
        const snap = await getDocs(q);
        snap.forEach(async (d) => await deleteDoc(d.ref));
      }

      await deleteDoc(doc(db, 'users', uid));

      // 3. Supprimer le compte Auth
      await deleteUser(auth.currentUser);

      toast.success('Votre compte et vos données ont été définitivement supprimés.');
      navigate('/');
    } catch (err) {
      console.error('Erreur suppression compte :', err);
      toast.error('Mot de passe incorrect ou erreur lors de la suppression.');
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const navTabs = [
    { id: 'apparence', label: t('param.theme', 'Apparence'), icon: Sun },
    { id: 'autorisations', label: 'Autorisations', icon: ShieldAlert },
    { id: 'notifications', label: t('param.notifications', 'Notifications'), icon: Bell },
    { id: 'focus', label: 'Focus Time', icon: Clock },
    { id: 'confidentialite', label: 'Confidentialité', icon: Lock },
    { id: 'apropos', label: 'À propos', icon: Info },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] p-6 md:p-10 transition-colors">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-[#2563eb]/20 border border-[#2563eb]/40 flex items-center justify-center text-[#2563eb]">
            <Settings className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-[var(--color-text)]">
              {t('param.titre', 'Paramètres')} ⚙️
            </h1>
            <p className="text-xs text-[var(--color-text-muted)]">
              Personnalise ton expérience sur Mi-bosy
            </p>
          </div>
        </div>

        {/* Layout en grille Sidebar + Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* Sidebar de navigation */}
          <div className="md:col-span-1 space-y-1.5">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
                  activeTab === tab.id
                    ? 'bg-[#2563eb] text-white shadow-lg shadow-[#2563eb]/20'
                    : 'glass-card text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Zone de contenu à droite */}
          <div className="md:col-span-3">
            <AnimatePresence mode="wait">
              {/* SECTION APPARENCE */}
              {activeTab === 'apparence' && (
                <motion.div
                  key="apparence"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card rounded-3xl p-6 border border-[#2563eb]/20 space-y-6"
                >
                  <h3 className="text-lg font-bold flex items-center gap-2 border-b border-[#2563eb]/20 pb-3">
                    <Sun className="w-5 h-5 text-[#2563eb]" />
                    {t('param.theme', 'Apparence')} & {t('param.langue', 'Langue')}
                  </h3>

                  {/* Thème */}
                  <div>
                    <label className="text-xs font-semibold text-[var(--color-text-muted)] mb-3 block">
                      Mode de Thème
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'light', label: 'Clair', icon: Sun, bg: 'bg-[var(--color-bg)] text-black' },
                        { id: 'dark', label: 'Sombre', icon: Moon, bg: 'bg-[#1a1a2e] text-white' },
                        { id: 'system', label: 'Système', icon: Monitor, bg: 'bg-gradient-to-r from-[var(--color-bg)] to-[#1a1a2e] text-orange-500' },
                      ].map((mode) => (
                        <button
                          key={mode.id}
                          onClick={() => setTheme(mode.id)}
                          className={`p-4 rounded-2xl border text-center font-bold text-xs flex flex-col items-center gap-2 transition-all ${
                            theme === mode.id
                              ? 'border-[#2563eb] ring-2 ring-[#2563eb] shadow-md'
                              : 'border-gray-200 dark:border-gray-700 opacity-70 hover:opacity-100'
                          } ${mode.bg}`}
                        >
                          <mode.icon className="w-5 h-5" />
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Langue */}
                  <div>
                    <label className="text-xs font-semibold text-[var(--color-text-muted)] mb-3 block">
                      Langue de l'interface
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'fr', label: '🇫🇷 Français' },
                        { id: 'en', label: '🇬🇧 English' },
                      ].map((l) => (
                        <button
                          key={l.id}
                          onClick={() => setLangue(l.id)}
                          className={`p-4 rounded-2xl border text-center font-bold text-xs transition-all ${
                            langue === l.id
                              ? 'bg-[#2563eb]/20 border-[#2563eb] text-[#2563eb] shadow-md'
                              : 'glass-card border-gray-200 dark:border-gray-700 hover:border-[#2563eb]'
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* SECTION AUTORISATIONS */}
              {activeTab === 'autorisations' && (
                <motion.div
                  key="autorisations"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card rounded-3xl p-6 border border-[#2563eb]/20 space-y-5"
                >
                  <h3 className="text-lg font-bold flex items-center gap-2 border-b border-[#2563eb]/20 pb-3">
                    <ShieldAlert className="w-5 h-5 text-[#2563eb]" />
                    Autorisations du Navigateur
                  </h3>

                  {[
                    { key: 'son', label: t('param.son', 'Autorisation du son'), desc: 'Active les effets sonores et les retours audio', icon: Volume2 },
                    { key: 'micro', label: t('param.micro', 'Autorisation du microphone'), desc: 'Pour l\'assistant vocal Gemini et les commandes vocales', icon: Mic },
                    { key: 'camera', label: t('param.camera', 'Autorisation de la caméra'), desc: 'Pour la visioconférence et la collaboration en direct', icon: Camera },
                    { key: 'localisation', label: t('param.localisation', 'Géolocalisation'), desc: 'Pour localiser les centres de formation à proximité sur la carte', icon: MapPin },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 rounded-2xl border border-[#2563eb]/10 bg-[var(--color-bg)]">
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5 text-[#2563eb]" />
                        <div>
                          <p className="text-xs font-bold">{item.label}</p>
                          <p className="text-[10px] text-[var(--color-text-muted)]">{item.desc}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggleAutorisation(item.key)}
                        className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                          autorisations[item.key] ? 'bg-[#2563eb]' : 'bg-gray-300 dark:bg-gray-700'
                        }`}
                      >
                        <motion.div
                          animate={{ x: autorisations[item.key] ? 24 : 0 }}
                          className="w-4 h-4 rounded-full bg-white shadow-md"
                        />
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* SECTION NOTIFICATIONS */}
              {activeTab === 'notifications' && (
                <motion.div
                  key="notifications"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card rounded-3xl p-6 border border-[#2563eb]/20 space-y-6"
                >
                  <h3 className="text-lg font-bold flex items-center gap-2 border-b border-[#2563eb]/20 pb-3">
                    <Bell className="w-5 h-5 text-[#2563eb]" />
                    Gestion des Notifications
                  </h3>

                  {/* Emails */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold uppercase text-[#2563eb] tracking-wider flex items-center gap-1.5">
                      <Mail className="w-4 h-4" /> Notifications Email
                    </h4>
                    {[
                      { key: 'emailInactivite', label: 'Rappels d\'inactivité (après 3 jours)' },
                      { key: 'emailObjectif', label: 'Rappels d\'objectifs d\'apprentissage' },
                      { key: 'emailFelicitations', label: 'Félicitations de fin de cours & certificat' },
                      { key: 'emailActionIA', label: 'Confirmations d\'actions exécutées par l\'IA' },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-bg)]">
                        <span className="text-xs font-semibold">{item.label}</span>
                        <button
                          onClick={() => handleToggleNotif(item.key)}
                          className={`w-10 h-5 rounded-full transition-colors relative p-0.5 ${
                            notifs[item.key] ? 'bg-[#2563eb]' : 'bg-gray-300 dark:bg-gray-700'
                          }`}
                        >
                          <motion.div animate={{ x: notifs[item.key] ? 20 : 0 }} className="w-4 h-4 rounded-full bg-white shadow" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Heure de rappel quotidien */}
                  <div className="pt-3 border-t border-[#2563eb]/10">
                    <label className="text-xs font-bold block mb-2">Heure du rappel quotidien</label>
                    <input
                      type="time"
                      value={notifs.heureRappel || '20:00'}
                      onChange={(e) => handleHeureRappelChange(e.target.value)}
                      className="px-4 py-2 bg-[var(--color-bg)] rounded-xl border border-[#2563eb]/30 text-xs font-bold text-[var(--color-text)] focus:outline-none focus:border-[#2563eb]"
                    />
                  </div>
                </motion.div>
              )}

              {/* SECTION FOCUS TIME */}
              {activeTab === 'focus' && (
                <motion.div
                  key="focus"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card rounded-3xl p-6 border border-[#2563eb]/20 space-y-6"
                >
                  <h3 className="text-lg font-bold flex items-center gap-2 border-b border-[#2563eb]/20 pb-3">
                    <Clock className="w-5 h-5 text-[#2563eb]" />
                    Paramètres Focus Time
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold mb-1 block">Mode par défaut</label>
                      <select
                        value={focusPref.modeParDefaut}
                        onChange={(e) => handleFocusPrefChange('modeParDefaut', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[var(--color-bg)] border border-[#2563eb]/30 text-xs font-bold text-[var(--color-text)]"
                      >
                        <option value="pomodoro">Pomodoro (25m/5m)</option>
                        <option value="libre">Mode Libre</option>
                        <option value="ultra-focus">Ultra-Focus (90m)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold mb-1 block">Durée Pomodoro (min)</label>
                      <input
                        type="number"
                        min="15"
                        max="60"
                        value={focusPref.dureePomodoro}
                        onChange={(e) => handleFocusPrefChange('dureePomodoro', Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl bg-[var(--color-bg)] border border-[#2563eb]/30 text-xs font-bold text-[var(--color-text)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold mb-1 block">Objectif hebdomadaire ({focusPref.objectifHebdoHeures}h)</label>
                    <input
                      type="range"
                      min="2"
                      max="40"
                      value={focusPref.objectifHebdoHeures}
                      onChange={(e) => handleFocusPrefChange('objectifHebdoHeures', Number(e.target.value))}
                      className="w-full accent-[#2563eb]"
                    />
                  </div>
                </motion.div>
              )}

              {/* SECTION CONFIDENTIALITÉ */}
              {activeTab === 'confidentialite' && (
                <motion.div
                  key="confidentialite"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card rounded-3xl p-6 border border-[#2563eb]/20 space-y-6"
                >
                  <h3 className="text-lg font-bold flex items-center gap-2 border-b border-[#2563eb]/20 pb-3">
                    <Lock className="w-5 h-5 text-[#2563eb]" />
                    Données & Confidentialité
                  </h3>

                  <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 space-y-3">
                    <h4 className="text-xs font-bold text-blue-500 flex items-center gap-2">
                      <Download className="w-4 h-4" /> Exporter mes données
                    </h4>
                    <p className="text-[11px] text-[var(--color-text-muted)]">
                      Télécharge une copie complète au format JSON de tes sessions, messages, cours et préférences.
                    </p>
                    <button
                      onClick={handleExportData}
                      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                    >
                      Télécharger JSON
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 space-y-3">
                    <h4 className="text-xs font-bold text-red-500 flex items-center gap-2">
                      <Trash2 className="w-4 h-4" /> Zone dangereuse
                    </h4>
                    <p className="text-[11px] text-[var(--color-text-muted)]">
                      La suppression du compte est irréversible. Toutes tes données seront définitivement effacées.
                    </p>
                    <button
                      onClick={() => setShowDeleteModal(true)}
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                    >
                      Supprimer mon compte
                    </button>
                  </div>
                </motion.div>
              )}

              {/* SECTION À PROPOS */}
              {activeTab === 'apropos' && (
                <motion.div
                  key="apropos"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card rounded-3xl p-6 border border-[#2563eb]/20 space-y-4 text-center"
                >
                  <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#1d4ed8] to-[#2563eb] flex items-center justify-center text-white mx-auto shadow-xl">
                    <Info className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[var(--color-text)]">Mi-bosy v1.0.0</h3>
                  <p className="text-xs text-[var(--color-text-muted)]">Académie Tech 3D & Intelligence Artificielle</p>

                  <div className="pt-4 border-t border-[#2563eb]/10 text-xs text-[var(--color-text-muted)] space-y-2">
                    <p>Fait avec ❤️ pour propulser l'apprentissage immersif.</p>
                    <div className="flex justify-center gap-4 text-[#2563eb] font-bold">
                      <a href="#" className="hover:underline">CGU</a>
                      <a href="#" className="hover:underline">Politique de confidentialité</a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* MODAL DE CONFIRMATION DE SUPPRESSION */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card rounded-3xl p-6 max-w-md w-full border border-red-500/40 space-y-4"
            >
              <div className="flex items-center gap-3 text-red-500">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="text-lg font-bold">Supprimer définitivement le compte ?</h3>
              </div>

              <p className="text-xs text-[var(--color-text-muted)]">
                Cette action supprimera tout votre historique, certificats, sessions et compte Firebase. Entrez votre mot de passe pour confirmer :
              </p>

              <form onSubmit={handleDeleteAccount} className="space-y-4">
                <input
                  type="password"
                  required
                  placeholder="Mot de passe actuel"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-red-500/30 text-xs font-bold focus:outline-none"
                />

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={deleting}
                    className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2"
                  >
                    {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                    Confirmer la suppression
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowDeleteModal(false)}
                    className="px-4 py-3 glass-card text-xs font-bold rounded-xl"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
