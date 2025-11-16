import React, { useState, FC } from 'react';
import { ApiService } from '../services/api';
import '../styles/EncryptionDashboard.css';

interface EncryptionDashboardProps {
  columns: string[];
  apiService: ApiService;
  onEncryptionSuccess: (metrics: any) => void;
}

const EncryptionDashboard: FC<EncryptionDashboardProps> = (props: EncryptionDashboardProps) => {
  const { columns, apiService, onEncryptionSuccess } = props;
  const [encryptionType, setEncryptionType] = useState<'AES' | 'QKD_AES'>('AES');
  const [selectedColumns, setSelectedColumns] = useState<string[]>([]);
  const [evePresent, setEvePresent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [encryptionResult, setEncryptionResult] = useState<any>(null);
  const [decryptionResult, setDecryptionResult] = useState<any>(null);
  const [encryptionKey, setEncryptionKey] = useState<string | null>(null);
  const [phase, setPhase] = useState<'select' | 'encrypting' | 'decrypting' | 'complete'>('select');

  const handleColumnToggle = (col: string) => {
    setSelectedColumns((prev: string[]) =>
      prev.includes(col) ? prev.filter((c: string) => c !== col) : [...prev, col]
    );
  };

  const handleEncrypt = async () => {
    if (selectedColumns.length === 0) {
      setError('Please select at least one column');
      return;
    }

    setLoading(true);
    setError(null);
    setPhase('encrypting');

    try {
      const response = await apiService.encryptData(
        selectedColumns,
        encryptionType,
        evePresent  // Send Eve flag for both AES and QKD
      );

      if (response.status === 'eavesdropping_detected') {
        setError(`🚨 ${response.message}`);
        setPhase('select');
      } else {
        setEncryptionResult(response);
        setEncryptionKey(response.key);
        onEncryptionSuccess(response);
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Encryption failed');
      setPhase('select');
    } finally {
      setLoading(false);
    }
  };

  const handleDecrypt = async () => {
    if (!encryptionKey) {
      setError('No encryption key available');
      return;
    }

    setLoading(true);
    setError(null);
    setPhase('decrypting');

    try {
      const response = await apiService.decryptData(
        selectedColumns,
        encryptionType,
        encryptionKey
      );

      setDecryptionResult(response);
      setPhase('complete');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Decryption failed');
      setPhase('select');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="encryption-dashboard">
      <div className="dashboard-header">
        <h2>🔐 Encryption Dashboard</h2>
        <p>Select columns and encryption method</p>
      </div>

      {error && (
        <div className={`alert alert-${error.includes('🚨') ? 'danger' : 'error'}`}>
          {error}
        </div>
      )}

      <div className="dashboard-grid">
        {/* Encryption Type Selection */}
        <div className="card">
          <h3>Encryption Method</h3>
          <div className="encryption-types">
            <label className={`type-option ${encryptionType === 'AES' ? 'active' : ''}`}>
              <input
                type="radio"
                value="AES"
                checked={encryptionType === 'AES'}
                onChange={(e) => setEncryptionType(e.target.value as 'AES' | 'QKD_AES')}
              />
              <span>🔒 Classical AES</span>
            </label>
            <label className={`type-option ${encryptionType === 'QKD_AES' ? 'active' : ''}`}>
              <input
                type="radio"
                value="QKD_AES"
                checked={encryptionType === 'QKD_AES'}
                onChange={(e) => setEncryptionType(e.target.value as 'AES' | 'QKD_AES')}
              />
              <span>⚛️ QKD-AES (Quantum)</span>
            </label>
          </div>

          {encryptionType === 'QKD_AES' && (
            <div className="eve-simulation">
              <label>
                <input
                  type="checkbox"
                  checked={evePresent}
                  onChange={(e) => setEvePresent(e.target.checked)}
                />
                <span>🕵️ Simulate Eavesdropper (Eve) - QKD Protocol</span>
              </label>
            </div>
          )}
          
          {encryptionType === 'AES' && (
            <div className="eve-simulation">
              <label>
                <input
                  type="checkbox"
                  checked={evePresent}
                  onChange={(e) => setEvePresent(e.target.checked)}
                />
                <span>🕵️ Simulate Channel Eavesdropper (Eve) - Classical Channel</span>
              </label>
              {evePresent && (
                <p className="eve-info">
                  ⚠️ Eve will attempt to intercept and analyze your encryption key during transmission on the classical channel.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Column Selection */}
        <div className="card">
          <h3>Select Columns</h3>
          <div className="columns-list">
            {columns.map((col) => (
              <label key={col} className="column-checkbox">
                <input
                  type="checkbox"
                  checked={selectedColumns.includes(col)}
                  onChange={() => handleColumnToggle(col)}
                />
                <span>{col}</span>
              </label>
            ))}
          </div>
          <p className="selected-count">
            {selectedColumns.length} of {columns.length} columns selected
          </p>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="control-section">
        <button
          onClick={handleEncrypt}
          disabled={loading || selectedColumns.length === 0 || phase !== 'select'}
          className="btn btn-primary"
        >
          {loading && phase === 'encrypting' ? '⏳ Encrypting...' : '🔐 Encrypt Data'}
        </button>

        {encryptionResult && (
          <button
            onClick={handleDecrypt}
            disabled={loading || phase !== 'select'}
            className="btn btn-secondary"
          >
            {loading && phase === 'decrypting' ? '⏳ Decrypting...' : '🔓 Decrypt Data'}
          </button>
        )}
      </div>

      {/* Results Display */}
      {encryptionResult && (
        <div className="results-section">
          <div className="result-card encryption-result">
            <h3>✅ Encryption Complete</h3>
            
            <div className="encryption-info">
              <div className="info-box">
                <strong>🔐 Encryption Type:</strong>
                <span className="encryption-type-badge">
                  {encryptionType === 'AES' ? '🔒 Classical AES-256' : '⚛️ Quantum QKD-AES'}
                </span>
              </div>
              {encryptionResult.eve_detected !== undefined && (
                <div className="info-box">
                  <strong>🕵️ Eavesdropping Status:</strong>
                  <span className={`eve-badge ${encryptionResult.eve_detected ? 'detected' : 'secure'}`}>
                    {encryptionResult.eve_detected ? '🚨 Eve Detected!' : '✅ Secure'}
                  </span>
                </div>
              )}
            </div>
            
            <div className="metrics">
              <div className="metric">
                <span>⏱️ Time</span>
                <strong>{encryptionResult.encryption_time.toFixed(4)}s</strong>
              </div>
              <div className="metric">
                <span>💾 CPU Usage</span>
                <strong>{encryptionResult.cpu_usage.toFixed(2)}%</strong>
              </div>
              <div className="metric">
                <span>📊 Rows</span>
                <strong>{encryptionResult.encrypted_shape[0]}</strong>
              </div>
              {encryptionResult.error_rate !== undefined && (
                <div className="metric">
                  <span>📈 Error Rate</span>
                  <strong>{encryptionResult.error_rate?.toFixed(2)}%</strong>
                </div>
              )}
            </div>

            {encryptionType === 'QKD_AES' && (
              <div className="qkd-info">
                <p>
                  <strong>Protocol:</strong> BB84 Quantum Key Distribution
                </p>
              </div>
            )}

            <div className="key-section">
              <label>Encryption Key:</label>
              <input
                type="text"
                value={encryptionKey || ''}
                readOnly
                className="key-input"
              />
              <button
                onClick={() => navigator.clipboard.writeText(encryptionKey || '')}
                className="btn-copy"
              >
                📋 Copy Key
              </button>
            </div>
          </div>

          {decryptionResult && (
            <div className="result-card decryption-result">
              <h3>🔓 Decryption Complete</h3>
              <div className="metrics">
                <div className="metric">
                  <span>⏱️ Time</span>
                  <strong>{decryptionResult.decryption_time.toFixed(4)}s</strong>
                </div>
                <div className="metric">
                  <span>💾 CPU Usage</span>
                  <strong>{decryptionResult.cpu_usage.toFixed(2)}%</strong>
                </div>
                <div className="metric">
                  <span>📊 Total Time</span>
                  <strong>{decryptionResult.total_time.toFixed(4)}s</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EncryptionDashboard;
