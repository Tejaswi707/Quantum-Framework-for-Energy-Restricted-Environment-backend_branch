import React, { FC } from 'react';
import { ApiService } from '../services/api';
import '../styles/MetricsVisualization.css';

interface MetricsVisualizationProps {
  metrics: any;
  apiService: ApiService;
}

const MetricsVisualization: FC<MetricsVisualizationProps> = (props: MetricsVisualizationProps) => {
  const { metrics } = props;

  if (!metrics) {
    return (
      <div className="metrics-empty">
        <p>📊 No metrics data available yet. Perform encryption to see results.</p>
      </div>
    );
  }

  return (
    <div className="metrics-visualization">
      <div className="metrics-header">
        <h2>📊 Performance Metrics</h2>
      </div>

      {/* Summary Cards */}
      {metrics && (
        <div className="summary-cards">
          <div className="card metric-card encryption-type-card">
            <h4>🔐 Encryption Type</h4>
            <p className="metric-value encryption-type-value">
              {metrics.encryption_type === 'AES' ? '🔒 Classical AES-256' : '🌐 Quantum KQD-AES'}
            </p>
            <p className="metric-subtitle">
              {metrics.encryption_type === 'AES' 
                ? 'Proven classical encryption' 
                : 'Quantum-secure with BB84 protocol'}
            </p>
          </div>
          <div className="card metric-card">
            <h4>⏱️ Encryption Time</h4>
            <p className="metric-value">{(metrics.encryption_time * 1000).toFixed(2)}ms</p>
            <p className="metric-subtitle">Processing time</p>
          </div>
          <div className="card metric-card cpu-card">
            <h4>💻 CPU Usage</h4>
            <p className="metric-value cpu-value">{metrics.cpu_usage !== undefined ? metrics.cpu_usage.toFixed(2) : 'N/A'}%</p>
            <p className="metric-subtitle">
              {metrics.cpu_usage !== undefined ? (metrics.cpu_usage < 10 ? '✅ Low' : metrics.cpu_usage < 50 ? '⚠️ Medium' : '🔴 High') : 'No data'}
            </p>
          </div>
          {metrics.error_rate !== undefined && (
            <div className="card metric-card">
              <h4>📊 QKD Error Rate</h4>
              <p className="metric-value">{metrics.error_rate.toFixed(2)}%</p>
              <p className="metric-subtitle">
                {metrics.error_rate < 1 ? '✅ Secure' : metrics.error_rate < 50 ? '⚠️ Possible Eve' : '🕵️ Eve Detected'}
              </p>
            </div>
          )}
        </div>
      )}


    </div>
  );
};

export default MetricsVisualization;
