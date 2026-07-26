import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Camera, Mail, Calendar, Lock, Award, Flame, BookOpen,
  MessageSquare, Video, MapPin, CheckCircle2, ShieldCheck, LogOut,
  Save, Loader2, Sparkles, Trophy
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { updatePassword, updateProfile, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, auth } from '../firebase/config';
import { envoyerEmailConfirmationIA } from '../services/emailService';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export default function ProfilPage() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Formulaire Identité
  const [profileForm, setProfileForm] = useState({
    username: '',
    nom: '',
    prenom: '',
    email: '',
    dateNaissance: '',
    photo_profil_url: '',
  });

  // Avatar Upload
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // Mot de passe
  const [passForm, setPassForm] = useState({
    oldPass: '',
    newPass: '',
    confirmPass: '',
  });
  const [passSaving, setPassSaving] = useState(false);

  // Stats & Badges
  const [stats, setStats] = useState({
    dateCreation: '',
    heuresApprentissage: 14,
    coursCompletes: 2,
    scoreMoyen: 92,
    streak: 5,
    messagesEnvoyes: 18,
    sessionsFocus: 8,
  });

  const skillsData = [
    { subject: 'HTML/CSS', A: 90, fullMark: 100 },
    { subject: 'JavaScript', A: 85, fullMark: 100 },
    { subject: 'React.js', A: 80, fullMark: 100 },
    { subject: 'Java / Backend', A: 70, fullMark: 100 },
    { subject: 'AI & Prompting', A: 95, fullMark: 100 },
  ];

  useEffect(() => {
    if (!currentUser) return;
    loadUserData();
  }, [currentUser]);

  const loadUserData = async () => {
    setLoading(true);
    try {
      const snap = await getDoc(doc(db, 'users', currentUser.uid));
      if (snap.exists()) {
        const d = snap.data();
        setProfileForm({
          username: d.username || currentUser.displayName || '',
          nom: d.nom || '',
          prenom: d.prenom || '',
          email: currentUser.email || '',
          dateNaissance: d.dateNaissance || '',
          photo_profil_url: d.photo_profil_url || currentUser.photoURL || '',
        });
        setStats((prev) => ({
          ...prev,
          dateCreation: currentUser.metadata?.creationTime
            ? new Date(currentUser.metadata.creationTime).toLocaleDateString('fr-FR')
            : 'Récemment',
        }));
      }
    } catch (e) {
      console.warn('Erreur chargement profil :', e);
    }
    setLoading(false);
  };

  // Upload Photo de Profil sur Firebase Storage
  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);
    try {
      const storageRef = ref(storage, `avatars/${currentUser.uid}_${Date.now()}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);

      // Mettre à jour Firebase Auth & Firestore
      await updateProfile(auth.currentUser, { photoURL: url });
      await updateDoc(doc(db, 'users', currentUser.uid), { photo_profil_url: url });

      setProfileForm((prev) => ({ ...prev, photo_profil_url: url }));
      toast.success('Photo de profil mise à jour ! 🎉');
    } catch (err) {
      console.error('Erreur upload avatar :', err);
      toast.error('Échec du téléchargement de l\'image');
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Enregistrer le profil
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(auth.currentUser, { displayName: profileForm.username });
      await updateDoc(doc(db, 'users', currentUser.uid), {
        username: profileForm.username,
        nom: profileForm.nom,
        prenom: profileForm.prenom,
        dateNaissance: profileForm.dateNaissance,
      });
      toast.success('Profil mis à jour avec succès !');
    } catch (err) {
      console.error('Erreur mise à jour profil :', err);
      toast.error('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  // Changement de mot de passe
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passForm.newPass !== passForm.confirmPass) {
      toast.error('Les mots de passe ne correspondent pas.');
      return;
    }
    if (passForm.newPass.length < 6) {
      toast.error('Le mot de passe doit faire au moins 6 caractères.');
      return;
    }

    setPassSaving(true);
    try {
      const credential = EmailAuthProvider.credential(currentUser.email, passForm.oldPass);
      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, passForm.newPass);

      // Notifier par email
      envoyerEmailConfirmationIA(currentUser.email, profileForm.username, 'Changement de mot de passe', 'Votre mot de passe a été modifié avec succès.');

      toast.success('Mot de passe changé avec succès !');
      setPassForm({ oldPass: '', newPass: '', confirmPass: '' });
    } catch (err) {
      console.error('Erreur mot de passe :', err);
      toast.error('Ancien mot de passe incorrect.');
    } finally {
      setPassSaving(false);
    }
  };

  // Calcul force du mot de passe
  const getPasswordStrength = (pass) => {
    if (!pass) return { label: '', percent: 0, color: 'bg-gray-300' };
    if (pass.length < 6) return { label: 'Faible', percent: 33, color: 'bg-red-500' };
    if (pass.length < 10) return { label: 'Moyen', percent: 66, color: 'bg-orange-500' };
    return { label: 'Fort 🔥', percent: 100, color: 'bg-green-500' };
  };

  const passStrength = getPasswordStrength(passForm.newPass);

  const badges = [
    { id: 'streak', label: 'Série de 5 Jours', desc: 'Streak d\'apprentissage > 3 jours', icon: Flame, unlocked: stats.streak >= 3, color: 'text-orange-500' },
    { id: 'java', label: 'Maître Java', desc: 'A complété le module Java 3D', icon: Trophy, unlocked: true, color: 'text-[#2563eb]' },
    { id: 'collaborateur', label: 'Collaborateur', desc: 'A participé à une visio', icon: Video, unlocked: true, color: 'text-blue-500' },
    { id: 'explorateur', label: 'Explorateur', desc: 'A géolocalisé les centres', icon: MapPin, unlocked: true, color: 'text-purple-500' },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] p-6 md:p-10 transition-colors">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header Profil avec Bannière Dégradée */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl overflow-hidden glass-card p-6 border border-[#2563eb]/20 shadow-warm-lg"
        >
          <div className="h-32 bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#60a5fa] -mx-6 -mt-6 mb-12 relative" />

          {/* Photo & Nom */}
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 relative -mt-20">
            <div className="relative group">
              <div className="w-28 h-28 rounded-full border-4 border-[var(--color-bg-card)] overflow-hidden shadow-2xl bg-[#2563eb]/20 flex items-center justify-center">
                {profileForm.photo_profil_url ? (
                  <img src={profileForm.photo_profil_url} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-12 h-12 text-[#2563eb]" />
                )}
              </div>
              <label className="absolute bottom-0 right-0 p-2.5 rounded-full bg-[#2563eb] text-white shadow-lg cursor-pointer hover:bg-[#1d4ed8] transition-colors border-2 border-white">
                {uploadingAvatar ? <Loader2 className="w-4 h-4 animate-spin" /> : <Camera className="w-4 h-4" />}
                <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
              </label>
            </div>

            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-extrabold flex items-center justify-center sm:justify-start gap-2">
                {profileForm.username || 'Apprenant Mi-bosy'}
                <Sparkles className="w-5 h-5 text-[#2563eb]" />
              </h1>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{profileForm.email}</p>
              <p className="text-[10px] text-[#2563eb] font-bold mt-1">Membre depuis {stats.dateCreation}</p>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500/20 font-bold text-xs flex items-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Déconnexion
            </button>
          </div>
        </motion.div>

        {/* Grille 2 Colonnes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Formulaire Informations Personnelles */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleSaveProfile}
            className="glass-card rounded-3xl p-6 border border-[#2563eb]/20 space-y-4"
          >
            <h3 className="text-base font-bold flex items-center gap-2 border-b border-[#2563eb]/20 pb-3 text-[#2563eb]">
              <User className="w-4 h-4 text-[#2563eb]" />
              Informations Personnelles
            </h3>

            <div>
              <label className="text-xs text-[var(--color-text-muted)] font-semibold mb-1 block">Nom d'utilisateur</label>
              <input
                type="text"
                required
                value={profileForm.username}
                onChange={(e) => setProfileForm((f) => ({ ...f, username: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-xs font-bold focus:outline-none focus:border-[#2563eb]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-[var(--color-text-muted)] font-semibold mb-1 block">Prénom</label>
                <input
                  type="text"
                  value={profileForm.prenom}
                  onChange={(e) => setProfileForm((f) => ({ ...f, prenom: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-xs font-bold focus:outline-none focus:border-[#2563eb]"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--color-text-muted)] font-semibold mb-1 block">Nom</label>
                <input
                  type="text"
                  value={profileForm.nom}
                  onChange={(e) => setProfileForm((f) => ({ ...f, nom: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-xs font-bold focus:outline-none focus:border-[#2563eb]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-[var(--color-text-muted)] font-semibold mb-1 block">Date de naissance</label>
              <input
                type="date"
                value={profileForm.dateNaissance}
                onChange={(e) => setProfileForm((f) => ({ ...f, dateNaissance: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-xs font-bold focus:outline-none focus:border-[#2563eb]"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-warm flex items-center justify-center gap-2 transition-all disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Enregistrer les modifications
            </button>
          </motion.form>

          {/* Formulaire Mot de Passe */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleChangePassword}
            className="glass-card rounded-3xl p-6 border border-[#2563eb]/20 space-y-4"
          >
            <h3 className="text-base font-bold flex items-center gap-2 border-b border-[#2563eb]/20 pb-3 text-[#2563eb]">
              <Lock className="w-4 h-4 text-[#2563eb]" />
              Sécurité & Mot de Passe
            </h3>

            <div>
              <label className="text-xs text-[var(--color-text-muted)] font-semibold mb-1 block">Mot de passe actuel</label>
              <input
                type="password"
                required
                value={passForm.oldPass}
                onChange={(e) => setPassForm((f) => ({ ...f, oldPass: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-xs font-bold focus:outline-none focus:border-[#2563eb]"
              />
            </div>

            <div>
              <label className="text-xs text-[var(--color-text-muted)] font-semibold mb-1 block">Nouveau mot de passe</label>
              <input
                type="password"
                required
                value={passForm.newPass}
                onChange={(e) => setPassForm((f) => ({ ...f, newPass: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-xs font-bold focus:outline-none focus:border-[#2563eb]"
              />
              {/* Barre de force */}
              {passForm.newPass && (
                <div className="mt-2 space-y-1">
                  <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full ${passStrength.color} transition-all`} style={{ width: `${passStrength.percent}%` }} />
                  </div>
                  <span className="text-[10px] font-bold text-[var(--color-text-muted)]">{passStrength.label}</span>
                </div>
              )}
            </div>

            <div>
              <label className="text-xs text-[var(--color-text-muted)] font-semibold mb-1 block">Confirmer nouveau mot de passe</label>
              <input
                type="password"
                required
                value={passForm.confirmPass}
                onChange={(e) => setPassForm((f) => ({ ...f, confirmPass: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-xs font-bold focus:outline-none focus:border-[#2563eb]"
              />
            </div>

            <button
              type="submit"
              disabled={passSaving}
              className="w-full py-3 bg-[#1d4ed8] hover:bg-[#2563eb] text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
            >
              {passSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
              Changer le mot de passe
            </button>
          </motion.form>
        </div>

        {/* Section Badges */}
        <div className="glass-card rounded-3xl p-6 border border-[#2563eb]/20 space-y-4">
          <h3 className="text-base font-bold flex items-center gap-2 border-b border-[#2563eb]/20 pb-3">
            <Trophy className="w-5 h-5 text-[#2563eb]" />
            Mes Badges & Récompenses 🏆
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {badges.map((b) => (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  b.unlocked
                    ? 'bg-[#2563eb]/10 border-[#2563eb]/40 text-[var(--color-text)]'
                    : 'opacity-40 grayscale border-gray-200'
                }`}
              >
                <b.icon className={`w-8 h-8 mx-auto mb-2 ${b.unlocked ? b.color : 'text-gray-400'}`} />
                <p className="text-xs font-bold">{b.label}</p>
                <p className="text-[10px] text-[var(--color-text-muted)] mt-1">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Graphique Radar de Compétences */}
        <div className="glass-card rounded-3xl p-6 border border-[#2563eb]/20">
          <h3 className="text-base font-bold flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-[#2563eb]" />
            Radar des Compétences
          </h3>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillsData}>
                <PolarGrid stroke="#2563eb" strokeOpacity={0.2} />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#2563eb', fontSize: 11, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
                <Radar name="Compétences" dataKey="A" stroke="#2563eb" fill="#2563eb" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
