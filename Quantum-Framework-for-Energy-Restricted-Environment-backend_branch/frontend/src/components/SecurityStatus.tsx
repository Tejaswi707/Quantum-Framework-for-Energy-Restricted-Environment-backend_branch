import React, { useState, useEffect, FC } from 'react';
import { ApiService } from '../services/api';
import '../styles/SecurityStatus.css';

interface SecurityStatusProps {
  apiService: ApiService;
  metrics: any;
}

interface SecurityInfo {
  encryption_type?: string;
  eve_detected?: boolean;
  error_rate?: number;
  key_length?: number;
  timestamp?: string;
}

const SecurityStatus: FC<SecurityStatusProps> = (props: SecurityStatusProps) => {
  const { apiService, metrics } = props;
  const [securityInfo, setSecurityInfo] = useState<SecurityInfo | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSecurityStatus();
    const interval = setInterval(fetchSecurityStatus, 5000);
    return () => clearInterval(interval);
  }, [metrics]);

  const fetchSecurityStatus = async () => {
    setLoading(true);
    try {
      const data = await apiService.getSecurityStatus();
      setSecurityInfo(data);
    } catch (err) {
      console.error('Failed to fetch security status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="security-status">
      <div className="status-header">
        <h2>🛡️ Security Status</h2>
        <button onClick={fetchSecurityStatus} disabled={loading} className="refresh-btn">
          {loading ? '⏳' : '🔄'} Refresh
        </button>
      </div>

      {securityInfo ? (
        <div className="status-grid">
          {/* Encryption Type */}
          <div className="status-card">
            <div className="card-icon">🔐</div>
            <div className="card-content">
              <h3>Encryption Type</h3>
              <p className="status-value">
                {securityInfo.encryption_type || 'No Encryption'}
              </p>
              {securityInfo.encryption_type === 'QKD_AES' && (
                <p className="badge qkd">⚛️ Quantum Key Distribution</p>
              )}
              {securityInfo.encryption_type === 'AES' && (
                <p className="badge aes">🔒 Classical AES</p>
              )}
            </div>
          </div>

          {/* Eavesdropping Detection */}
          <div className="status-card">
            <div className={`card-icon ${securityInfo.eve_detected ? 'danger' : 'success'}`}>
              {securityInfo.eve_detected ? '🚨' : '✅'}
            </div>
            <div className="card-content">
              <h3>Eavesdropping Status</h3>
              <p className="status-value">
                {securityInfo.eve_detected ? 'DETECTED' : 'SECURE'}
              </p>
              {securityInfo.eve_detected ? (
                <p className="status-text warning">
                  Eavesdropping attempt detected! Key was discarded.
                </p>
              ) : (
                <p className="status-text success">
                  No eavesdropping detected. Communication is secure.
                </p>
              )}
            </div>
          </div>

          {/* QKD Error Rate */}
          {securityInfo.error_rate !== undefined && (
            <div className="status-card">
              <div className="card-icon">📊</div>
              <div className="card-content">
                <h3>QKD Error Rate</h3>
                <p className="status-value">{(securityInfo.error_rate * 100).toFixed(2)}%</p>
                <div className="error-bar">
                  <div
                    className="error-fill"
                    style={{ width: `${Math.min(securityInfo.error_rate * 100, 100)}%` }}
                  ></div>
                </div>
                <p className="status-text">
                  {securityInfo.error_rate! < 0.01
                    ? '✅ Excellent'
                    : securityInfo.error_rate! < 0.05
                    ? '⚠️ Good'
                    : '🚨 High'}
                </p>
              </div>
            </div>
          )}

          {/* Key Information */}
          {securityInfo.key_length !== undefined && (
            <div className="status-card">
              <div className="card-icon">🔑</div>
              <div className="card-content">
                <h3>Key Length</h3>
                <p className="status-value">{securityInfo.key_length} bits</p>
                <p className="status-text">
                  {securityInfo.key_length >= 128
                    ? '✅ Strong'
                    : securityInfo.key_length >= 64
                    ? '⚠️ Moderate'
                    : '🚨 Weak'}
                </p>
              </div>
            </div>
          )}

          {/* Latest Update */}
          {securityInfo.timestamp && (
            <div className="status-card">
              <div className="card-icon">⏱️</div>
              <div className="card-content">
                <h3>Last Update</h3>
                <p className="status-value">
                  {new Date(securityInfo.timestamp).toLocaleTimeString()}
                </p>
                <p className="status-text">
                  {new Date(securityInfo.timestamp).toLocaleDateString()}
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="no-data">
          <p>📊 No security information available yet</p>
        </div>
      )}

      {/* Security Recommendations */}
      <div className="security-tips">
        <h3>🎯 Security Recommendations</h3>
        <ul>
          <li>Use QKD-AES for quantum-safe encryption of sensitive data</li>
          <li>Monitor error rates for signs of eavesdropping attempts</li>
          <li>Rotate encryption keys regularly</li>
          <li>Keep key length at least 128 bits for adequate security</li>
          <li>Store encryption keys in secure, isolated environments</li>
        </ul>
      </div>
    </div>
  );
};

export default SecurityStatus;
