import React, { useState, useEffect, FC } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import DataUpload from './components/DataUpload';
import EncryptionDashboard from './components/EncryptionDashboard';
import MetricsVisualization from './components/MetricsVisualization';
import ResultsViewer from './components/ResultsViewer';
import SecurityStatus from './components/SecurityStatus';
import { createApiService, ApiService } from './services/api';
import './App.css';

interface AppState {
  apiService: ApiService;
  columns: string[];
  metrics: any;
  encryptedDataAvailable: boolean;
  currentTab: 'upload' | 'encrypt' | 'metrics' | 'results' | 'security';
  currentPage: 'landing' | 'login' | 'signup' | 'app';
}

const App: FC = () => {
  const [state, setState] = useState<AppState>({
    apiService: createApiService(),
    columns: [],
    metrics: null,
    encryptedDataAvailable: false,
    currentTab: 'upload',
    currentPage: 'landing',
  });

  useEffect(() => {
    // Check if user is already logged in
    const authToken = localStorage.getItem('authToken');
    if (authToken) {
      setState((prev) => ({
        ...prev,
        currentPage: 'app',
      }));
    }
  }, []);

  useEffect(() => {
    // Check backend health on mount
    const checkHealth = async () => {
      try {
        await state.apiService.healthCheck();
        console.log('✅ Backend is healthy');
      } catch (err) {
        console.error('❌ Backend connection failed');
      }
    };
    checkHealth();
  }, []);

  const handleUploadSuccess = (uploadData: any) => {
    setState((prev) => ({
      ...prev,
      columns: uploadData.columns,
      currentTab: 'encrypt',
    }));
  };

  const handleEncryptionSuccess = (metrics: any) => {
    setState((prev) => ({
      ...prev,
      metrics,
      encryptedDataAvailable: true,
      currentTab: 'metrics',
    }));
  };

  // Landing page handlers
  const handleGetStarted = () => {
    setState((prev) => ({
      ...prev,
      currentPage: 'login',
    }));
  };

  // Auth handlers
  const handleLoginSuccess = () => {
    setState((prev) => ({
      ...prev,
      currentPage: 'app',
    }));
  };

  const handleSignupSuccess = () => {
    setState((prev) => ({
      ...prev,
      currentPage: 'app',
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    setState((prev) => ({
      ...prev,
      currentPage: 'landing',
      columns: [],
      metrics: null,
      encryptedDataAvailable: false,
      currentTab: 'upload',
    }));
  };

  const handleSwitchToSignup = () => {
    setState((prev) => ({
      ...prev,
      currentPage: 'signup',
    }));
  };

  const handleSwitchToLogin = () => {
    setState((prev) => ({
      ...prev,
      currentPage: 'login',
    }));
  };

  // Render landing page
  if (state.currentPage === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  // Render login page
  if (state.currentPage === 'login') {
    return (
      <LoginPage 
        onLoginSuccess={handleLoginSuccess}
        onSwitchToSignup={handleSwitchToSignup}
      />
    );
  }

  // Render signup page
  if (state.currentPage === 'signup') {
    return (
      <SignupPage 
        onSignupSuccess={handleSignupSuccess}
        onSwitchToLogin={handleSwitchToLogin}
      />
    );
  }

  // Render main app
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>⚛️ Quantum Encryption Framework</h1>
          <p>Classical AES & Quantum Key Distribution (QKD) based AES Encryption</p>
        </div>
        <div className="header-actions">
          <span className="user-info">👤 {localStorage.getItem('userEmail') || 'User'}</span>
          <button onClick={handleLogout} className="btn-logout">🚪 Logout</button>
          <div className="status-indicator">
            <span className="dot"></span>
            <span>Live</span>
          </div>
        </div>
      </header>

      <nav className="app-nav">
        <button
          onClick={() => setState((prev) => ({ ...prev, currentTab: 'upload' }))}
          className={`nav-btn ${state.currentTab === 'upload' ? 'active' : ''}`}
        >
          📤 Upload Data
        </button>
        <button
          onClick={() => setState((prev) => ({ ...prev, currentTab: 'encrypt' }))}
          className={`nav-btn ${state.currentTab === 'encrypt' ? 'active' : ''}`}
          disabled={state.columns.length === 0}
        >
          🔐 Encryption
        </button>
        <button
          onClick={() => setState((prev) => ({ ...prev, currentTab: 'metrics' }))}
          className={`nav-btn ${state.currentTab === 'metrics' ? 'active' : ''}`}
          disabled={!state.metrics}
        >
          📊 Metrics
        </button>
        <button
          onClick={() => setState((prev) => ({ ...prev, currentTab: 'results' }))}
          className={`nav-btn ${state.currentTab === 'results' ? 'active' : ''}`}
          disabled={!state.encryptedDataAvailable}
        >
          📋 Results
        </button>
        <button
          onClick={() => setState((prev) => ({ ...prev, currentTab: 'security' }))}
          className={`nav-btn ${state.currentTab === 'security' ? 'active' : ''}`}
        >
          🛡️ Security
        </button>
      </nav>

      <main className="app-main">
        <div className="content-wrapper">
          {state.currentTab === 'upload' && (
            <DataUpload
              onUploadSuccess={handleUploadSuccess}
              apiService={state.apiService}
            />
          )}

          {state.currentTab === 'encrypt' && state.columns.length > 0 && (
            <EncryptionDashboard
              columns={state.columns}
              apiService={state.apiService}
              onEncryptionSuccess={handleEncryptionSuccess}
            />
          )}

          {state.currentTab === 'metrics' && (
            <MetricsVisualization
              metrics={state.metrics}
              apiService={state.apiService}
            />
          )}

          {state.currentTab === 'results' && (
            <ResultsViewer
              apiService={state.apiService}
              encryptedDataAvailable={state.encryptedDataAvailable}
            />
          )}

          {state.currentTab === 'security' && (
            <SecurityStatus
              apiService={state.apiService}
              metrics={state.metrics}
            />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>🔒 Secure Quantum Encryption Framework | Built with React + TypeScript + FastAPI</p>
      </footer>
    </div>
  );
};

export default App;
