import React, { FC, useState } from 'react';
import '../styles/Auth.css';

interface LoginPageProps {
  onLoginSuccess: () => void;
  onSwitchToSignup: () => void;
}

const LoginPage: FC<LoginPageProps> = ({ onLoginSuccess, onSwitchToSignup }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    
    try {
      // Simulate login - replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Store token in localStorage
      localStorage.setItem('authToken', 'demo-token-' + Date.now());
      localStorage.setItem('userEmail', formData.email);
      
      onLoginSuccess();
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">🔐</div>
            <h1>Welcome Back</h1>
            <p>Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && <div className="auth-error">{error}</div>}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                disabled={loading}
              />
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#forgot" className="forgot-password">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary btn-login" disabled={loading}>
              {loading ? '🔄 Signing in...' : '🚀 Sign In'}
            </button>
          </form>


          <div className="auth-footer">
            <p>
              Don't have an account?{' '}
              <button
                type="button"
                className="switch-link"
                onClick={onSwitchToSignup}
                disabled={loading}
              >
                Sign up here
              </button>
            </p>
          </div>
        </div>

        <div className="auth-visual">
          <div className="visual-content">
            <div className="security-icon">🛡️</div>
            <h2>Secure Access</h2>
            <p>Your data is protected with quantum encryption technology</p>
            <div className="feature-list">
              <div className="feature-item">✓ End-to-end encryption</div>
              <div className="feature-item">✓ Zero-knowledge architecture</div>
              <div className="feature-item">✓ Military-grade security</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
