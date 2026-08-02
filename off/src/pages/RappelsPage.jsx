import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, Plus, Trash2, CheckCircle2, Clock, Flame, BookOpen,
  Target, CalendarPlus, AlarmClock, Loader2
} from 'lucide-react';
import {
  creerRappel, getTousRappels, marquerRappelComplete, supprimerRappel
} from '../services/rappelService';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const TYPE_OPTIONS = [
  { id: 'STREAK_DANGER', label: 'Streak', icon: Flame, color: 'text-orange-500' },
  { id: 'COURS_RAPPEL', label: 'Cours', icon: BookOpen, color: 'text-blue-500' },
  { id: 'OBJECTIF', label: 'Objectif', icon: Target, color: 'text-purple-500' },
  { id: 'FOCUS', label: 'Focus', icon: Clock, color: 'text-[#2563eb]' },
  { id: 'GENERAL', label: 'Général', icon: Bell, color: 'text-gray-500' },
];

export default function RappelsPage() {
  const { currentUser, userData } = useAuth();
  const [rappels, setRappels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: 'GENERAL', message: '', date_rappel: '' });
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState('actifs'); // 'actifs' | 'tous'

  useEffect(() => {
    if (currentUser) loadRappels();
  }, [currentUser]);

  const loadRappels = async () => {
    setLoading(true);
    try {
      const data = await getTousRappels(currentUser.uid);
      console.log('loadRappels result:', data);
      setRappels(data);
    } catch (err) {
      console.error('Erreur loadRappels :', err);
      toast.error('Impossible de charger les rappels. Vérifie la console pour plus de détails.');
      setRappels([]);
    }
    setLoading(false);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.message.trim()) return;
    setSubmitting(true);
    try {
      if (!currentUser || !currentUser.uid) {
        throw new Error("Utilisateur non connecté");
      }
      const dateRappel = form.date_rappel ? new Date(form.date_rappel) : new Date();
      const createdId = await creerRappel(currentUser.uid, form.type, form.message, dateRappel);
      if (!createdId) {
        throw new Error('Enregistrement du rappel échoué (id null)');
      }
      toast.success('Rappel créé !');
      setForm({ type: 'GENERAL', message: '', date_rappel: '' });
      setShowForm(false);
      await loadRappels();
    } catch (err) {
      console.error('Erreur création rappel :', err);
      toast.error(err?.message || 'Impossible de créer le rappel. Vérifie la console.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleComplete = async (id) => {
    await marquerRappelComplete(id);
    setRappels((prev) => prev.map((r) => r.id === id ? { ...r, complete: true } : r));
  };

  const handleDelete = async (id) => {
    await supprimerRappel(id);
    setRappels((prev) => prev.filter((r) => r.id !== id));
  };

  const rappelsFiltres = filter === 'actifs'
    ? rappels.filter((r) => !r.complete)
    : rappels;

  const getTypeConfig = (type) =>
    TYPE_OPTIONS.find((t) => t.id === type) || TYPE_OPTIONS.find((t) => t.id === 'GENERAL');

  const formatDate = (ts) => {
    if (!ts) return '';
    const d = ts?.toDate ? ts.toDate() : new Date(ts?.seconds * 1000);
    if (!d || isNaN(d)) return '';
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] p-6 md:p-10 transition-colors duration-300">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-[var(--color-text)] flex items-center gap-3">
                <AlarmClock className="w-8 h-8 text-[#2563eb]" />
                Mes Rappels
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {rappels.filter((r) => !r.complete).length} rappel(s) actif(s)
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm rounded-2xl shadow-lg flex items-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nouveau rappel
            </motion.button>
          </div>

          {/* Filtres */}
          <div className="flex gap-2 mt-4">
            {['actifs', 'tous'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all capitalize ${
                  filter === f
                    ? 'bg-[#2563eb] text-white shadow-md'
                    : 'bg-white text-gray-500 border border-gray-200 hover:border-[#2563eb]/50'
                }`}
              >
                {f === 'actifs' ? '🔔 Actifs' : '📋 Tous'}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Formulaire de création */}
        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              onSubmit={handleCreate}
              className="bg-white rounded-3xl p-6 shadow-xl border border-[#2563eb]/20 mb-6 overflow-hidden"
            >
              <h3 className="text-base font-extrabold text-[var(--color-text)] mb-4 flex items-center gap-2">
                <CalendarPlus className="w-5 h-5 text-[#2563eb]" />
                Créer un rappel
              </h3>

              <div className="space-y-4">
                {/* Type */}
                <div>
                  <label className="text-xs text-gray-500 font-semibold mb-2 block">Type</label>
                  <div className="flex flex-wrap gap-2">
                    {TYPE_OPTIONS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, type: t.id }))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          form.type === t.id
                            ? 'bg-[#2563eb]/10 border-[#2563eb] text-[#1d4ed8]'
                            : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300'
                        }`}
                      >
                        <t.icon className={`w-3.5 h-3.5 ${form.type === t.id ? t.color : ''}`} />
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs text-gray-500 font-semibold mb-1.5 block">Message *</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Ex: Terminer la leçon 3 sur React..."
                    rows={2}
                    required
                    className="w-full px-4 py-3 bg-[var(--color-bg)] rounded-xl border border-[#2563eb]/20 text-sm text-[var(--color-text)] placeholder-gray-400 focus:outline-none focus:border-[#2563eb] resize-none"
                  />
                </div>

                {/* Date */}
                <div>
                  <label className="text-xs text-gray-500 font-semibold mb-1.5 block">Date & heure (optionnel)</label>
                  <input
                    type="datetime-local"
                    value={form.date_rappel}
                    onChange={(e) => setForm((f) => ({ ...f, date_rappel: e.target.value }))}
                    className="w-full px-4 py-3 bg-[var(--color-bg)] rounded-xl border border-[#2563eb]/20 text-sm text-[var(--color-text)] focus:outline-none focus:border-[#2563eb]"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                  >
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                    Créer le rappel
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-sm rounded-xl transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Liste des rappels */}
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <Loader2 className="w-8 h-8 text-[#2563eb] animate-spin" />
          </div>
        ) : rappelsFiltres.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Bell className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-400 font-semibold">
              {filter === 'actifs' ? 'Aucun rappel actif 🎉' : 'Aucun rappel créé'}
            </p>
            <p className="text-xs text-gray-300 mt-1">Crée ton premier rappel avec le bouton ci-dessus</p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {rappelsFiltres.map((rappel, idx) => {
                const config = getTypeConfig(rappel.type);
                const Icon = config.icon;
                return (
                  <motion.div
                    key={rappel.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`bg-white rounded-2xl p-4 shadow-md border border-gray-100 flex items-start gap-4 ${
                      rappel.complete ? 'opacity-50' : ''
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-gray-50`}>
                      <Icon className={`w-5 h-5 ${config.color}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${rappel.complete ? 'line-through text-gray-400' : 'text-[var(--color-text)]'}`}>
                        {rappel.message}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-400">{config.label}</span>
                        {rappel.date_rappel && (
                          <span className="text-xs text-gray-400">
                            📅 {formatDate(rappel.date_rappel)}
                          </span>
                        )}
                        {rappel.complete && (
                          <span className="text-xs text-green-500 font-semibold">✓ Complété</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {!rappel.complete && (
                        <button
                          onClick={() => handleComplete(rappel.id)}
                          className="p-2 rounded-xl hover:bg-green-50 text-green-500 transition-colors"
                          title="Marquer comme fait"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(rappel.id)}
                        className="p-2 rounded-xl hover:bg-red-50 text-red-400 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
