import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CodeXml, BookOpen, LayoutDashboard, Brain, History, User, LogOut,
  Menu, X, Home, Bell, MessageSquare, MapPin, AlarmClock, Settings, Sun, Moon,
  Layers, Users, Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLangue } from '../../context/LangueContext';
import { useTheme } from '../../context/ThemeContext';
import { getNombreMessagesNonLus } from '../../firebase/messagerieService';
import NotificationCenter, { NotificationBadge } from '../notifications/NotificationCenter';
import { ecouterNotifications } from '../../firebase/notificationService';
import soundService from '../../services/soundService';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const { t } = useLangue();
  const { toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [unreadCount, setUnreadCount] = useState(0);
  const [unreadNotifCount, setUnreadNotifCount] = useState(0);

  useEffect(() => {
    let isMounted = true;
    async function checkUnread() {
      if (!currentUser) return;
      try {
        const count = await getNombreMessagesNonLus(currentUser.uid);
        if (isMounted) setUnreadCount(count);
      } catch (err) {
        console.warn('[Navbar] getNombreMessagesNonLus failed:', err);
      }
    }
    checkUnread();
    return () => { isMounted = false; };
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) return;
    let isMounted = true;
    let unsubscribe = () => {};
    try {
      unsubscribe = ecouterNotifications(currentUser.uid, (notifs) => {
        if (!isMounted) return;
        setUnreadNotifCount(notifs.filter((n) => !n.lue).length);
      });
    } catch (err) {
      console.warn('[Navbar] ecouterNotifications failed:', err);
      setUnreadNotifCount(0);
    }
    return () => {
      isMounted = false;
      unsubscribe?.();
    };
  }, [currentUser]);

  const handleLogout = async () => {
    setUserDropdownOpen(false);
    await logout();
    navigate('/login');
  };

  const isActivePath = (path) => location.pathname === path;

  // Liste des liens de navigation (Affichage ICÔNES SEULEMENT au sommet)
  const navItems = [
    { to: '/', label: 'Accueil', icon: Home },
    { to: '/cours', label: 'Catalogue des Cours', icon: BookOpen },
    ...(currentUser
      ? [
        { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/espace', label: 'Mon Espace', icon: Layers, badge: 'Nouveau' },
        // { to: '/messagerie', label: 'Messagerie Pro', icon: MessageSquare, count: unreadCount },
        { to: '/analyse', label: 'Analyse IA', icon: Brain },
        { to: '/carte', label: 'Carte des Centres', icon: MapPin },
        { to: '/historique', label: 'Historique', icon: History },
      ]
      : []),
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-[#2563eb]/15 transition-all duration-300">
      {/* Ligne d'accent supérieure Bleu Royal */}
      <div className="h-1 bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#60a5fa] w-full" />

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── LOGO & BRAND ── */}
          <Link to="/" className="flex items-center space-x-3 group shrink-0">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#1d4ed8] to-[#2563eb] flex items-center justify-center shadow-warm border border-white/40"
            >
              <CodeXml className="w-5 h-5 text-white" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold text-[var(--color-text)] tracking-tight group-hover:text-[#2563eb] transition-colors">
                Mi-<span className="text-[#2563eb]">bosy</span>
              </span>
              <span className="text-[9px] font-bold text-[#2563eb] tracking-widest uppercase -mt-0.5">
                Plateforme d'Ingénierie & Code
              </span>
            </div>
          </Link>

          {/* ── NAVIGATION DESKTOP : ICÔNES SEULEMENT (SANS TITRES AFFICHEES) ── */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActivePath(item.to);

              return (
                <div key={item.to} className="relative group/nav">
                  <Link
                    to={item.to}
                    onClick={() => soundService.playClick()}
                    className={`relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-200 ${active
                      ? 'bg-gradient-to-tr from-[#2563eb] to-[#1d4ed8] text-white shadow-warm border border-white/20'
                      : 'glass-card border border-[#2563eb]/15 text-[var(--color-text)] hover:text-[#2563eb] hover:border-[#2563eb]/40'
                      }`}
                  >
                    <Icon className={`w-4 h-4 transition-transform group-hover/nav:scale-110 ${active ? 'text-white' : 'text-[#2563eb]'}`} />

                    {/* Badge Compteur Messagerie */}
                    {item.count > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 text-[9px] font-black bg-emerald-500 text-white rounded-full flex items-center justify-center animate-pulse border-2 border-[var(--color-bg)]">
                        {item.count}
                      </span>
                    )}

                    {/* Indicateur de badge Nouveau */}
                    {item.badge && !active && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#2563eb] border-2 border-[var(--color-bg)] animate-ping" />
                    )}
                  </Link>

                  {/* Tooltip au Survol (Affiche le nom au passage de la souris) */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 glass-hero rounded-xl border border-[#2563eb]/30 shadow-warm text-[11px] font-extrabold text-[var(--color-text)] whitespace-nowrap opacity-0 group-hover/nav:opacity-100 pointer-events-none transition-all duration-200 z-50 transform group-hover/nav:translate-y-1">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </nav>

          {/* ── ACTIONS DESKTOP (DROITE) ── */}
          <div className="hidden md:flex items-center gap-2 shrink-0">

            {/* Toggle Thème */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                soundService.playClick();
                toggleTheme();
              }}
              className="p-2.5 rounded-2xl glass-card border border-[#2563eb]/20 text-[var(--color-text)] hover:border-[#2563eb] transition-all"
              title={isDark ? 'Mode clair' : 'Mode sombre'}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#2563eb]" />}
            </motion.button>

            {/* Rappels */}
            {currentUser && (
              <Link
                to="/rappels"
                onClick={() => soundService.playClick()}
                className="p-2.5 rounded-2xl glass-card border border-[#2563eb]/20 text-[var(--color-text)] hover:border-[#2563eb] transition-all"
                title="Mes Rappels"
              >
                <AlarmClock className="w-4 h-4 text-[#2563eb]" />
              </Link>
            )}

            {/* Notifications */}
            {currentUser && (
              <div className="relative">
                <button
                  onClick={() => {
                    soundService.playClick();
                    setNotifOpen(!notifOpen);
                  }}
                  className="relative p-2.5 rounded-2xl glass-card border border-[#2563eb]/20 text-[var(--color-text)] hover:border-[#2563eb] transition-all"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4 text-[#2563eb]" />
                  <NotificationBadge count={unreadNotifCount} />
                </button>
                <NotificationCenter isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
              </div>
            )}

            {/* Profil Utilisateur / Connexion */}
            {currentUser ? (
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 p-1 pr-3 rounded-2xl glass-card border border-[#2563eb]/20 shadow-sm hover:border-[#2563eb] transition-all"
                >
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#1d4ed8] to-[#2563eb] flex items-center justify-center text-white font-bold text-xs shadow-warm overflow-hidden">
                    {currentUser.photo_profil_url ? (
                      <img src={currentUser.photo_profil_url} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      currentUser.displayName?.[0]?.toUpperCase() || currentUser.email?.[0]?.toUpperCase() || <User className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <span className="text-xs font-bold text-[var(--color-text)] max-w-[90px] truncate">
                    {currentUser.displayName || currentUser.username || currentUser.email?.split('@')[0]}
                  </span>
                </motion.button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 glass-card rounded-2xl p-2 border border-[#2563eb]/20 shadow-warm-lg z-50 space-y-1"
                    >
                      <div className="px-3 py-2 border-b border-[#2563eb]/15">
                        <p className="text-[10px] font-bold text-[#2563eb] uppercase tracking-wider">Connecté en tant que</p>
                        <p className="text-xs font-medium text-[var(--color-text)] truncate mt-0.5">{currentUser.email}</p>
                      </div>

                      {[
                        { to: '/profil', label: 'Mon Profil', icon: User },
                        { to: '/dashboard', label: 'Mon Dashboard', icon: LayoutDashboard },
                        { to: '/analyse', label: 'Analyse IA', icon: Brain },
                        { to: '/espace', label: 'Mon Espace', icon: Layers },
                        { to: '/historique', label: 'Historique', icon: History },
                        { to: '/parametres', label: 'Paramètres', icon: Settings },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => { soundService.playClick(); setUserDropdownOpen(false); }}
                            className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-[var(--color-text)] hover:bg-[#2563eb]/10 rounded-xl transition-colors"
                          >
                            <Icon className="w-4 h-4 text-[#2563eb]" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-500/10 rounded-xl transition-colors border-t border-[#2563eb]/15 mt-1 pt-2"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Déconnexion</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate('/login')}
                  className="px-4 py-2 text-xs font-semibold text-[var(--color-text)] hover:text-[#2563eb] transition-colors"
                >
                  Connexion
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="px-4 py-2 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white text-xs font-bold rounded-xl shadow-warm hover:opacity-95 transition-opacity"
                >
                  S'inscrire
                </button>
              </div>
            )}
          </div>

          {/* ── MOBILE: Burger Button ── */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-[var(--color-text)] border border-[#2563eb]/20 glass-card"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#2563eb]" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[var(--color-text)] hover:bg-[#2563eb]/10 glass-card border border-[#2563eb]/20"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#2563eb]" /> : <Menu className="w-6 h-6 text-[var(--color-text)]" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── DRAWER MOBILE ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-panel border-t border-[#2563eb]/15 px-4 pt-2 pb-6 space-y-1.5"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => { soundService.playClick(); setMobileMenuOpen(false); }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-[var(--color-text)] hover:bg-[#2563eb]/10"
                >
                  <Icon className="w-4 h-4 text-[#2563eb]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="pt-3 border-t border-[#2563eb]/15">
              {currentUser ? (
                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 text-center font-bold text-red-500 bg-red-500/10 rounded-xl"
                >
                  Déconnexion
                </button>
              ) : (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}
                    className="w-full py-2.5 text-center font-semibold text-[var(--color-text)] border border-[#2563eb]/30 rounded-xl"
                  >
                    Connexion
                  </button>
                  <button
                    onClick={() => { setMobileMenuOpen(false); navigate('/register'); }}
                    className="w-full py-2.5 text-center font-semibold text-white bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] rounded-xl shadow-warm"
                  >
                    S'inscrire
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
