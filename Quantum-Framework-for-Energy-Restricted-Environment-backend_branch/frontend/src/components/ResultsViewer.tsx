import React, { useState, useEffect, FC } from 'react';
import { ApiService } from '../services/api';
import '../styles/ResultsViewer.css';

interface ResultsViewerProps {
  apiService: ApiService;
  encryptedDataAvailable: boolean;
}

interface DataPreview {
  shape: [number, number];
  data: any[];
}

interface EncryptionHistory {
  id: string;
  timestamp: string;
  encryptionType: string;
  method: string;
  columnsEncrypted: string[];
  rowsEncrypted: number;
  encryptionTime: number;
  cpuUsage: number;
  key: string;
}

const ResultsViewer: FC<ResultsViewerProps> = (props: ResultsViewerProps) => {
  const { apiService, encryptedDataAvailable } = props;
  const [encryptedData, setEncryptedData] = useState<DataPreview | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState<'data' | 'history'>('data');
  const [encryptionHistory, setEncryptionHistory] = useState<EncryptionHistory[]>([]);
  const itemsPerPage = 10;

  const fetchEncryptedData = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiService.getEncryptedResults();
      setEncryptedData(data);
      setCurrentPage(1);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch encrypted data');
    } finally {
      setLoading(false);
    }
  }, [apiService]);

  useEffect(() => {
    if (encryptedDataAvailable) {
      fetchEncryptedData();
      loadEncryptionHistory();
    }
  }, [encryptedDataAvailable, fetchEncryptedData]);

  // Real-time polling for history updates every 2 seconds
  useEffect(() => {
    const interval = setInterval(loadEncryptionHistory, 2000);
    return () => clearInterval(interval);
  }, []);

  const fetchEncryptedDataRefresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiService.getEncryptedResults();
      setEncryptedData(data);
      setCurrentPage(1);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch encrypted data');
    } finally {
      setLoading(false);
    }
  };

  const loadEncryptionHistory = async () => {
    try {
      const response = await apiService.getPerformanceLogs();
      if (response.status === 'success' && response.logs && Array.isArray(response.logs)) {
        const history = response.logs.map((log: any) => ({
          id: log.id,
          timestamp: log.timestamp || new Date().toLocaleString(),
          encryptionType: log.qkd_used === 'Yes' ? 'Quantum' : 'Classical',
          method: log.qkd_used === 'Yes' ? 'BB84-QKD' : 'AES-256-CBC',
          columnsEncrypted: log.columns ? log.columns.split(',').map((c: string) => c.trim()) : [],
          rowsEncrypted: log.rows_encrypted || 0,
          encryptionTime: typeof log.total_time === 'string' ? parseFloat(log.total_time) : log.total_time,
          cpuUsage: typeof log.cpu_usage === 'string' ? parseFloat(log.cpu_usage) : log.cpu_usage,
          key: log.key || '',
        }));
        setEncryptionHistory(history);
      }
    } catch (err) {
      console.error('Failed to load encryption history from backend');
    }
  };

  const handleExport = async () => {
    try {
      const blob = await apiService.exportEncryptedData('encrypted_data.csv');
      const url = window.URL.createObjectURL(blob as Blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'encrypted_data.csv');
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
    } catch (err) {
      setError('Failed to export data');
    }
  };

  const downloadEncryptionKey = (key: string, method: string) => {
    const element = document.createElement('a');
    const file = new Blob([key], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.setAttribute('download', `${method}_key_${new Date().getTime()}.txt`);
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (!encryptedDataAvailable) {
    return (
      <div className="results-viewer">
        <div className="no-results">
          <p>🔒 No encrypted data yet. Perform encryption first!</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="results-viewer">
        <div className="loading">⏳ Loading encrypted data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-viewer">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  if (!encryptedData || encryptedData.data.length === 0) {
    return (
      <div className="results-viewer">
        <div className="no-results">
          <p>No data to display</p>
        </div>
      </div>
    );
  }

  const columns = Object.keys(encryptedData.data[0] || {});
  const totalPages = Math.ceil(encryptedData.data.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedData = encryptedData.data.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="results-viewer">
      <div className="results-header">
        <h2>🔐 Encrypted Data & History</h2>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === 'data' ? 'active' : ''}`}
          onClick={() => setActiveTab('data')}
        >
          📊 Encrypted Data
        </button>
        <button
          className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          📜 Encryption History ({encryptionHistory.length})
        </button>
      </div>

      {/* DATA TAB */}
      {activeTab === 'data' && (
        <>
          <div className="results-info">
            <p>
              <strong>Shape:</strong> {encryptedData.shape[0]} rows × {encryptedData.shape[1]}{' '}
              columns
            </p>
            <p>
              <strong>Displaying:</strong> {startIdx + 1} - {Math.min(startIdx + itemsPerPage, encryptedData.shape[0])} of{' '}
              {encryptedData.shape[0]} rows
            </p>
          </div>

          <div className="export-section">
            <button onClick={handleExport} className="btn btn-success">
              💾 Export as CSV
            </button>
            <button onClick={fetchEncryptedDataRefresh} className="btn btn-secondary">
              🔄 Refresh Data
            </button>
          </div>

          <div className="table-wrapper">
            <table className="results-table">
              <thead>
                <tr>
                  <th>#</th>
                  {columns.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((row, idx) => (
                  <tr key={startIdx + idx}>
                    <td className="row-index">{startIdx + idx + 1}</td>
                    {columns.map((col) => (
                      <td key={`${idx}-${col}`} className="encrypted-cell">
                        <span className="encrypted-value" title={row[col]}>
                          {typeof row[col] === 'string' && row[col].length > 20
                            ? `${row[col].substring(0, 20)}...`
                            : JSON.stringify(row[col])}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                ⬅ Previous
              </button>
              <span className="page-info">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                Next ➡
              </button>
            </div>
          )}
        </>
      )}

      {/* HISTORY TAB */}
      {activeTab === 'history' && (
        <div className="history-section">
          {encryptionHistory.length === 0 ? (
            <div className="no-results">
              <p>📜 No encryption history yet</p>
            </div>
          ) : (
            <div className="history-list">
              {encryptionHistory.map((entry, idx) => (
                <div key={idx} className="history-card">
                  <div className="history-header">
                    <h4>
                      {entry.encryptionType === 'AES' ? '🔒' : '⚛️'} {entry.method}
                    </h4>
                    <span className="timestamp">{entry.timestamp}</span>
                  </div>
                  <div className="history-details">
                    <div className="detail-row">
                      <span className="label">🔐 Encryption Type:</span>
                      <span className="value">{entry.encryptionType}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">📊 Rows Encrypted:</span>
                      <span className="value">{entry.rowsEncrypted}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">⏱️ Time:</span>
                      <span className="value">{(entry.encryptionTime ?? 0).toFixed(4)}s</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">💻 CPU Usage:</span>
                      <span className="value">{(entry.cpuUsage ?? 0).toFixed(4)}%</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">📝 Columns:</span>
                      <span className="value">{entry.columnsEncrypted.join(', ')}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">🔑 Key:</span>
                      <span className="value key-preview">{entry.key.substring(0, 20)}...</span>
                    </div>
                  </div>
                  <div className="history-actions">
                    <button
                      onClick={() => downloadEncryptionKey(entry.key, entry.method)}
                      className="btn btn-small btn-primary"
                    >
                      📥 Download Key
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResultsViewer;
