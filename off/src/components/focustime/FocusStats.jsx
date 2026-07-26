import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Timer, Flame, TrendingUp, Award, Target } from 'lucide-react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useAuth } from '../../context/AuthContext';

export default function FocusStats() {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({ totalMinutes: 0, bestSession: 0, streak: 0 });
  const [weeklyData, setWeeklyData] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    loadStats();
  }, [currentUser]);

  const loadStats = async () => {
    try {
      const q = query(
        collection(db, 'sessions_focus'),
        where('userId', '==', currentUser.uid),
        orderBy('date', 'desc')
      );
      const snap = await getDocs(q);
      const sessions = [];
      snap.forEach((d) => sessions.push(d.data()));

      // Calculs
      let totalSec = 0;
      let bestSec = 0;
      sessions.forEach((s) => {
        totalSec += s.dureeSecondes || 0;
        if ((s.dureeSecondes || 0) > bestSec) bestSec = s.dureeSecondes;
      });

      // Données hebdomadaires
      const jours = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
      const today = new Date();
      const weekData = jours.map((jour, idx) => {
        const dayDate = new Date(today);
        dayDate.setDate(today.getDate() - today.getDay() + idx + 1);
        const dayStr = dayDate.toDateString();

        const dayMinutes = sessions
          .filter((s) => {
            const sDate = s.date?.toDate ? s.date.toDate() : new Date(s.date?.seconds * 1000);
            return sDate?.toDateString() === dayStr;
          })
          .reduce((acc, s) => acc + Math.round((s.dureeSecondes || 0) / 60), 0);

        return { jour, minutes: dayMinutes };
      });

      setStats({
        totalMinutes: Math.round(totalSec / 60),
        bestSession: Math.round(bestSec / 60),
        streak: sessions.length > 0 ? Math.min(sessions.length, 7) : 0,
      });
      setWeeklyData(weekData);
    } catch (e) {
      console.warn("Erreur chargement stats focus :", e);
      setWeeklyData([
        { jour: 'Lun', minutes: 0 }, { jour: 'Mar', minutes: 0 },
        { jour: 'Mer', minutes: 0 }, { jour: 'Jeu', minutes: 0 },
        { jour: 'Ven', minutes: 0 }, { jour: 'Sam', minutes: 0 },
        { jour: 'Dim', minutes: 0 },
      ]);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border border-[#2563eb]/20">
      <h3 className="text-lg font-extrabold text-[var(--color-text)] flex items-center gap-2 mb-5">
        <Timer className="w-5 h-5 text-[#2563eb]" />
        Focus Time — Cette semaine
      </h3>

      {/* Stats rapides */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-[var(--color-bg)] rounded-2xl p-3 text-center border border-[#2563eb]/20">
          <TrendingUp className="w-5 h-5 text-[#2563eb] mx-auto mb-1" />
          <p className="text-xl font-extrabold text-[var(--color-text)]">{stats.totalMinutes}</p>
          <p className="text-[10px] text-gray-500 font-semibold">min totales</p>
        </div>
        <div className="bg-[var(--color-bg)] rounded-2xl p-3 text-center border border-[#2563eb]/20">
          <Award className="w-5 h-5 text-[#1d4ed8] mx-auto mb-1" />
          <p className="text-xl font-extrabold text-[var(--color-text)]">{stats.bestSession}</p>
          <p className="text-[10px] text-gray-500 font-semibold">min record</p>
        </div>
        <div className="bg-[var(--color-bg)] rounded-2xl p-3 text-center border border-[#2563eb]/20">
          <Flame className="w-5 h-5 text-orange-500 mx-auto mb-1" />
          <p className="text-xl font-extrabold text-[var(--color-text)]">{stats.streak}</p>
          <p className="text-[10px] text-gray-500 font-semibold">jours streak</p>
        </div>
      </div>

      {/* Graphique barres hebdomadaire */}
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0e5c9" />
            <XAxis dataKey="jour" tick={{ fontSize: 10, fill: '#888' }} />
            <YAxis tick={{ fontSize: 10, fill: '#888' }} unit="m" />
            <Tooltip
              contentStyle={{ backgroundColor: 'var(--color-bg)', border: '1px solid #2563eb', borderRadius: '12px', fontSize: '12px' }}
              formatter={(value) => [`${value} min`, 'Focus']}
            />
            <Bar dataKey="minutes" fill="#2563eb" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
