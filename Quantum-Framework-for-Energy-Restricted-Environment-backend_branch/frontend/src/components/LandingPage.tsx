import React, { FC } from 'react';
import '../styles/LandingPage.css';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="landing-page">
      {/* Navigation Bar */}
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">⚛️</span>
            <span className="logo-text">QuantaSphere </span>
          </div>
          <div className="nav-buttons">
            <button className="nav-link">Features</button>
            <button className="nav-link">About</button>
            <button className="nav-link">Contact</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1 className="hero-title">
            Quantum Framework for
            <span className="highlight"> Energy Restricted Devices</span>
          </h1>
          <p className="hero-subtitle">
            Advanced encryption technology combining Classical AES and Quantum Key Distribution (QKD)
            for maximum security with minimal energy consumption
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary btn-large" onClick={onGetStarted}>
              🚀 Get Started Now
            </button>
            <button className="btn btn-secondary btn-large">
              📖 Learn More
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="tech-illustration">
            <div className="tech-card card-1">
              <div className="card-icon">🔐</div>
              <div className="card-label">Encryption</div>
         
            </div>
            <div className="tech-card card-2">
              <div className="card-icon">⚡</div>
              <div className="card-label">Energy Efficient</div>
            </div>
            <div className="tech-card card-3">
              <div className="card-icon">📊</div>
              <div className="card-label">Real-Time Analytics</div>
            </div>
            <div className="tech-card card-4">
              <div className="card-icon">🛡️</div>
              <div className="card-label">Security</div>
            </div>
            <div className="tech-card card-5">
              <div className="card-icon">🔑</div>
              <div className="card-label">Key Management</div>
            </div>
            <div className="center-tech">
              <svg viewBox="0 0 100 100" className="tech-svg">
                <circle cx="50" cy="50" r="50" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
                {/* <circle cx="50" cy="50" r="50" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2"/> */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
                {/* <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2"/> */}
                <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2"/>
                <circle cx="50" cy="50" r="20" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2"/>
                {/* <circle cx="50" cy="50" r="" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2"/> */}
                <circle cx="50" cy="50" r="10" fill="rgba(255,215,0,0.8)"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">✨ Special Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Dual Encryption</h3>
            <p>
              Choose between Classical AES-256-CBC and Quantum Key Distribution based encryption
              for maximum security flexibility
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Energy Efficient</h3>
            <p>
              Optimized for low-power and restricted devices, reducing CPU usage and power
              consumption while maintaining security
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Real-Time Metrics</h3>
            <p>
              Monitor encryption performance with live metrics including CPU usage, encryption time,
              and data throughput analysis
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Quantum Key Distribution</h3>
            <p>
              BB84 protocol implementation ensuring theoretically unbreakable quantum-secured keys
              with eavesdropping detection
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📥</div>
            <h3>Easy Data Upload</h3>
            <p>
              Upload CSV files effortlessly and select specific columns for encryption with a
              user-friendly interface
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔑</div>
            <h3>Encryption Keys</h3>
            <p>
              Generate and download secure encryption keys with full encryption history tracking
              and key management capabilities
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <h2 className="section-title">🎯 Why Choose Us</h2>
        <div className="benefits-container">
          <div className="benefit-item">
            <div className="benefit-number">1</div>
            <h4>Unbreakable Security</h4>
            <p>Quantum encryption is theoretically impossible to break, providing ultimate data protection</p>
          </div>
          <div className="benefit-item">
            <div className="benefit-number">2</div>
            <h4>Low Power Consumption</h4>
            <p>Perfect for IoT and mobile devices with strict energy constraints</p>
          </div>
          <div className="benefit-item">
            <div className="benefit-number">3</div>
            <h4>Real-Time Performance</h4>
            <p>Live monitoring and analysis of encryption operations for transparency</p>
          </div>
          <div className="benefit-item">
            <div className="benefit-number">4</div>
            <h4>User-Friendly</h4>
            <p>Intuitive interface makes advanced cryptography accessible to everyone</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Secure Your Data?</h2>
          <p>Join thousands of users protecting their data with quantum encryption</p>
          <button className="btn btn-primary btn-large" onClick={onGetStarted}>
            🚀 Start Encrypting Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>&copy; 2025 Quantum Framework for Energy Restricted Devices. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
