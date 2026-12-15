import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { warmupServer } from './services/serverWarmup';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthModalProvider } from './context/AuthModalContext';
import { EditorSettingsProvider } from './context/EditorSettingsContext';
import { AuthModal } from './components/auth/AuthModal';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { NoteEditorPage } from './pages/NoteEditorPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ErrorBoundary } from './components/common/ErrorBoundary';

export function App() {
  useEffect(() => {
    warmupServer();
  }, []);

  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <AuthModalProvider>
            <EditorSettingsProvider>
              <ErrorBoundary>
              <BrowserRouter>
                {/* Global Authentication Modal (Login / Sign-up / Logout / Forgot Password) */}
                <AuthModal />

                <Routes>
                  {/* Public Landing, About & Contact Pages */}
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />

                  {/* Main Application Dashboard IS this Workspace (Exact Obsidian Workspace Experience) */}
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <WorkspacePage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Protected Notes Workspace */}
                  <Route
                    path="/notes"
                    element={
                      <ProtectedRoute>
                        <WorkspacePage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Unified Dashboard Integrated Routes */}
                  <Route
                    path="/folders"
                    element={
                      <ProtectedRoute>
                        <Navigate to="/dashboard?folder=all" replace />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/trash"
                    element={
                      <ProtectedRoute>
                        <Navigate to="/dashboard?nav=trash" replace />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/settings"
                    element={
                      <ProtectedRoute>
                        <Navigate to="/dashboard?settings=true" replace />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <Navigate to="/dashboard?settings=true" replace />
                      </ProtectedRoute>
                    }
                  />

                  {/* Dedicated Editor Route */}
                  <Route
                    path="/editor"
                    element={
                      <ProtectedRoute>
                        <NoteEditorPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Legacy / Alias Route */}
                  <Route path="/workspace" element={<Navigate to="/dashboard" replace />} />

                  {/* Public Auth Routes */}
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />

                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </BrowserRouter>
            </ErrorBoundary>
          </EditorSettingsProvider>
        </AuthModalProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
