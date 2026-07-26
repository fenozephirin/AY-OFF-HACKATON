import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { jsPDF } from 'jspdf';
import {
  History,
  BookOpen,
  Award,
  Download,
  Filter,
  Calendar,
  CheckCircle2,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';
import { COURS_DATA } from '../constants/coursData';

export default function HistoriquePage() {
  const { currentUser } = useAuth();
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('Tous');
  const [selectedPeriodFilter, setSelectedPeriodFilter] = useState('Tout');

  // Historique simulé ou chargé
  const [historiqueEntries, setHistoriqueEntries] = useState([
    {
      id: 'h-1',
      type: 'lecon',
      titre: 'Introduction à Java et la JVM',
      coursTitle: 'Java & Spring Boot',
      date: '2026-07-25',
      score: 100,
      dureeMinutes: 30,
    },
    {
      id: 'h-2',
      type: 'eval',
      titre: 'Évaluation - Architecture Ansible',
      coursTitle: 'Ansible Automation',
      date: '2026-07-24',
      score: 85,
      dureeMinutes: 15,
    },
    {
      id: 'h-3',
      type: 'lecon',
      titre: 'Écrire un Dockerfile et gérer les images',
      coursTitle: 'Docker & Kubernetes',
      date: '2026-07-23',
      score: 90,
      dureeMinutes: 35,
    },
    {
      id: 'h-4',
      type: 'eval',
      titre: 'Évaluation - PHP 8 et Symfony 7',
      coursTitle: 'PHP 8 & Symfony 7',
      date: '2026-07-20',
      score: 80,
      dureeMinutes: 20,
    },
    {
      id: 'h-5',
      type: 'lecon',
      titre: 'SQL Fondamentaux et Joins',
      coursTitle: 'Oracle DB & SQL Server',
      date: '2026-07-18',
      score: 95,
      dureeMinutes: 25,
    },
  ]);

  // Filtrage de l'historique
  const filteredEntries = historiqueEntries.filter((entry) => {
    const matchesCourse =
      selectedCourseFilter === 'Tous' || entry.coursTitle.includes(selectedCourseFilter);

    // Filtre période
    let matchesPeriod = true;
    if (selectedPeriodFilter === '7j') {
      const entryDate = new Date(entry.date);
      const diffDays = (new Date() - entryDate) / (1000 * 3600 * 24);
      matchesPeriod = diffDays <= 7;
    } else if (selectedPeriodFilter === '30j') {
      const entryDate = new Date(entry.date);
      const diffDays = (new Date() - entryDate) / (1000 * 3600 * 24);
      matchesPeriod = diffDays <= 30;
    }

    return matchesCourse && matchesPeriod;
  });

  // Exportation au format PDF avec jsPDF
  const handleExportPDF = () => {
    try {
      const doc = new jsPDF();

      // En-tête PDF
      doc.setFontSize(20);
      doc.setTextColor(205, 125, 1); // #1d4ed8
      doc.text("Mi-bosy - Relevé d'Historique", 14, 22);

      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(`Étudiant : ${currentUser?.displayName || currentUser?.email}`, 14, 30);
      doc.text(`Date d'exportation : ${new Date().toLocaleDateString('fr-FR')}`, 14, 36);

      doc.setLineWidth(0.5);
      doc.setDrawColor(239, 165, 4);
      doc.line(14, 40, 196, 40);

      // Tableau des entrées
      let y = 50;
      doc.setFontSize(11);
      doc.setTextColor(0);
      doc.text("Activité / Leçon", 14, y);
      doc.text("Cours", 90, y);
      doc.text("Date", 150, y);
      doc.text("Score", 180, y);

      y += 6;
      doc.line(14, y, 196, y);
      y += 8;

      filteredEntries.forEach((item) => {
        if (y > 270) {
          doc.addPage();
          y = 20;
        }

        doc.setFontSize(10);
        doc.text(item.titre.substring(0, 35), 14, y);
        doc.text(item.coursTitle.substring(0, 25), 90, y);
        doc.text(item.date, 150, y);
        doc.text(`${item.score}%`, 180, y);

        y += 8;
      });

      doc.save(`Historique_Mi-bosy_${currentUser?.username || 'Etudiant'}.pdf`);
      toast.success("Votre historique PDF a été généré et téléchargé !");
    } catch (error) {
      console.error("Erreur génération PDF :", error);
      toast.error("Impossible de générer le fichier PDF.");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col justify-between transition-colors duration-300">
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#2563eb]/20 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563eb]/20 text-[#1d4ed8] text-xs font-bold uppercase tracking-wider mb-2">
              <History className="w-3.5 h-3.5" />
              <span>Journal d'Apprentissage</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[var(--color-text)]">Historique des Activités</h1>
            <p className="text-sm text-[var(--color-text)]/70">Retrouvez l'intégralité de vos leçons terminées et épreuves réussies.</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExportPDF}
            className="px-6 py-3 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-[var(--color-bg)] font-bold text-sm rounded-2xl shadow-warm flex items-center gap-2 border border-white/20 shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Exporter mon historique (PDF)</span>
          </motion.button>
        </div>

        {/* Barre de Filtres */}
        <div className="glass-card rounded-2xl p-4 border border-[#2563eb]/30 shadow-warm flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-[#1d4ed8]" />
            <span className="text-xs font-bold text-[var(--color-text)]">Cours :</span>
            <select
              value={selectedCourseFilter}
              onChange={(e) => setSelectedCourseFilter(e.target.value)}
              className="px-3 py-2 bg-white/80 border border-[#2563eb]/30 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#1d4ed8]"
            >
              <option value="Tous">Tous les cours</option>
              <option value="Java">Java & Spring Boot</option>
              <option value="Ansible">Ansible</option>
              <option value="Docker">Docker & Kubernetes</option>
              <option value="PHP">PHP & Symfony</option>
              <option value="Oracle">Oracle & SQL Server</option>
            </select>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Calendar className="w-4 h-4 text-[#1d4ed8]" />
            <span className="text-xs font-bold text-[var(--color-text)]">Période :</span>
            {['Tout', '7j', '30j'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriodFilter(period)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedPeriodFilter === period
                    ? 'bg-[#2563eb] text-[var(--color-bg)] shadow-warm'
                    : 'glass-panel text-[var(--color-text)] hover:border-[#2563eb]'
                }`}
              >
                {period === 'Tout' ? 'Tout' : period === '7j' ? '7 derniers jours' : '30 derniers jours'}
              </button>
            ))}
          </div>

        </div>

        {/* Timeline Verticale Animée (Framer Motion) */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-[#2563eb]/30 space-y-8 my-6">
          {filteredEntries.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="relative group"
            >
              {/* Puce / Noeud sur la timeline */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-[#2563eb] text-[var(--color-bg)] flex items-center justify-center shadow-warm border-2 border-[var(--color-bg)]">
                {item.type === 'eval' ? <Award className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
              </div>

              <div className="glass-card rounded-2xl p-5 border border-[#2563eb]/20 hover:border-[#2563eb] shadow-warm transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase text-[#1d4ed8] bg-[#2563eb]/15 px-2.5 py-0.5 rounded-full">
                      {item.coursTitle}
                    </span>
                    <span className="text-xs font-semibold text-[var(--color-text)]/60">{item.date}</span>
                  </div>
                  <h4 className="text-base font-bold text-[var(--color-text)]">{item.titre}</h4>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-[var(--color-text)]/60 uppercase block">Score obtenu</span>
                    <span className="text-lg font-extrabold text-[#1d4ed8]">{item.score}%</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </main>

      <Footer />
    </div>
  );
}
