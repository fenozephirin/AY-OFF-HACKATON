import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

import { AuthProvider } from './context/AuthContext';
import { AgentProvider } from './context/AgentContext';
import { ThemeProvider } from './context/ThemeContext';
import { LangueProvider } from './context/LangueContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';
import LoadingPage from './pages/LoadingPage';

// Lazy loading des pages pour des performances optimales
const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const VerifyEmailPage = lazy(() => import('./pages/VerifyEmailPage'));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'));
const CoursPage = lazy(() => import('./pages/CoursPage'));
const CoursDetailPage = lazy(() => import('./pages/CoursDetailPage'));
const LeconPage = lazy(() => import('./pages/LeconPage'));
const AnalysePage = lazy(() => import('./pages/AnalysePage'));
const HistoriquePage = lazy(() => import('./pages/HistoriquePage'));
const ActionsIAPage = lazy(() => import('./pages/ActionsIAPage'));
const MiniProjetPage = lazy(() => import('./pages/MiniProjetPage'));
const MonEspacePage = lazy(() => import('./pages/MonEspacePage'));
const MessageriePage = lazy(() => import('./pages/MessageriePage'));
const CartePage = lazy(() => import('./pages/CartePage'));
const RappelsPage = lazy(() => import('./pages/RappelsPage'));
const ParametresPage = lazy(() => import('./pages/ParametresPage'));
const ProfilPage = lazy(() => import('./pages/ProfilPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const VideoConference = lazy(() => import('./components/collaboration/VideoConference'));

// Navigation animée avec Framer Motion & Suspense
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<LoadingPage />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <LandingPage />
              </PageTransition>
            }
          />
          <Route
            path="/login"
            element={
              <PageTransition>
                <LoginPage />
              </PageTransition>
            }
          />
          <Route
            path="/register"
            element={
              <PageTransition>
                <RegisterPage />
              </PageTransition>
            }
          />
          <Route
            path="/verify-email"
            element={
              <PageTransition>
                <VerifyEmailPage />
              </PageTransition>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <PageTransition>
                <ForgotPasswordPage />
              </PageTransition>
            }
          />

          {/* Routes Protégées enveloppées par MainLayout & AgentProvider */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <DashboardPage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/analyse"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <AnalysePage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/espace"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <MonEspacePage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/mini-projets"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <MonEspacePage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/carte"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <CartePage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/rappels"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <RappelsPage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/parametres"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <ParametresPage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/profil"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <ProfilPage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/historique"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <HistoriquePage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/actions-ia"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <ActionsIAPage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/cours"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <CoursPage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/cours/:id_cours"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <CoursDetailPage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/cours/:id_cours/lecon/:id_lecon"
            element={
              <ProtectedRoute>
                <PageTransition>
                  <LeconPage />
                </PageTransition>
              </ProtectedRoute>
            }
          />

          <Route
            path="/messagerie"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PageTransition>
                    <MessageriePage />
                  </PageTransition>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/video-conference/:roomId"
            element={
              <ProtectedRoute>
                <PageTransition>
                  <VideoConference />
                </PageTransition>
              </ProtectedRoute>
            }
          />
          <Route
            path="/conference/:roomId"
            element={
              <ProtectedRoute>
                <PageTransition>
                  <VideoConference />
                </PageTransition>
              </ProtectedRoute>
            }
          />

          {/* Route 404 Wildcard */}
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFoundPage />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

// Wrapper de transition fluide entre les pages
function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LangueProvider>
          <Router>
            <AgentProvider>
              {/* Toaster Global aux couleurs de la charte */}
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: 'var(--color-bg-card)',
                    color: 'var(--color-text)',
                    border: '1px solid rgba(37, 99, 235, 0.3)',
                    borderRadius: '16px',
                    padding: '12px 16px',
                    fontSize: '14px',
                    boxShadow: '0 10px 30px -5px rgba(37, 99, 235, 0.15)',
                  },
                }}
              />

              <AnimatedRoutes />
            </AgentProvider>
          </Router>
        </LangueProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
