import React, { useState, ChangeEvent, FormEvent, FC } from 'react';
import { ApiService } from '../services/api';
import '../styles/DataUpload.css';

interface DataUploadProps {
  onUploadSuccess: (data: any) => void;
  apiService: ApiService;
}

interface UploadResponse {
  status: string;
  message: string;
  shape: [number, number];
  columns: string[];
  dtypes: { [key: string]: string };
  preview: any[];
}

const DataUpload: FC<DataUploadProps> = (props: DataUploadProps) => {
  const { onUploadSuccess, apiService } = props;
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedData, setUploadedData] = useState<UploadResponse | null>(null);

  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<string | null>(null);

  const handleConnectionTest = async () => {
    setTestingConnection(true);
    setConnectionStatus(null);
    try {
      console.log('🔍 Testing connection to backend...');
      const result = await apiService.healthCheck();
      console.log('✅ Connection successful:', result);
      setConnectionStatus('✅ Backend is running and responding!');
    } catch (err: any) {
      console.error('❌ Connection test failed:', err);
      setConnectionStatus('❌ Cannot reach backend. Make sure it is running on http://localhost:8000');
    } finally {
      setTestingConnection(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    console.log('🔍 File change event triggered');
    const selectedFile = e.target.files?.[0];
    console.log('📄 Selected file:', selectedFile?.name, selectedFile?.type);
    if (selectedFile) {
      if (selectedFile.type !== 'text/csv' && !selectedFile.name.endsWith('.csv')) {
        console.warn('⚠️ Invalid file type:', selectedFile.type);
        setError('Please select a valid CSV file');
        return;
      }
      console.log('✅ File validated:', selectedFile.name);
      setFile(selectedFile);
      setError(null);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log('📤 Starting upload for file:', file.name);
      console.log('📤 Upload URL: http://localhost:8000/upload');
      const response = await apiService.uploadDataset(file);
      console.log('✅ Upload successful:', response);
      setUploadedData(response);
      onUploadSuccess(response);
    } catch (err: any) {
      console.error('❌ Upload error:', err);
      console.error('Error code:', err.code);
      console.error('Error status:', err.response?.status);
      console.error('Error data:', err.response?.data);
      console.error('Error message:', err.message);
      
      let errorMsg = 'Failed to upload file';
      if (err.response?.data?.detail) {
        errorMsg = err.response.data.detail;
      } else if (err.response?.status === 0) {
        errorMsg = '⚠️ Network Error: Cannot connect to server (http://localhost:8000). Is the backend running?';
      } else if (err.message === 'Network Error') {
        errorMsg = '⚠️ Network Error: Check if backend is running on http://localhost:8000';
      } else if (err.message) {
        errorMsg = err.message;
      }
      
      console.error('Final error message:', errorMsg);
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="data-upload-container">
      <div className="upload-section">
        <h2>📤 Upload Health Data</h2>
        
        <div style={{ marginBottom: '15px' }}>
          <button 
            type="button" 
            onClick={handleConnectionTest} 
            disabled={testingConnection}
            style={{
              padding: '8px 16px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            {testingConnection ? '🔄 Testing...' : '🔗 Test Backend Connection'}
          </button>
          {connectionStatus && (
            <div style={{
              marginTop: '10px',
              padding: '10px',
              borderRadius: '4px',
              backgroundColor: connectionStatus.includes('✅') ? '#e8f5e9' : '#ffebee',
              color: connectionStatus.includes('✅') ? '#2e7d32' : '#c62828'
            }}>
              {connectionStatus}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="upload-form">
          <div className="file-input-wrapper">
            <input
              id="csv-file-input"
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="file-input"
              disabled={loading}
            />
            <label htmlFor="csv-file-input" className="file-label">
              {file ? `✅ Selected: ${file.name}` : '📁 Click to choose CSV file...'}
            </label>
          </div>
          <button type="submit" disabled={loading || !file} className="upload-btn">
            {loading ? '⏳ Uploading...' : '📤 Upload Dataset'}
          </button>
        </form>

        {error && <div className="error-message">❌ {error}</div>}
      </div>

      {uploadedData && (
        <div className="upload-success">
          <h3>✅ Dataset Loaded Successfully!</h3>
          <div className="dataset-info">
            <p>
              <strong>Shape:</strong> {uploadedData.shape[0]} rows × {uploadedData.shape[1]} columns
            </p>
            <p>
              <strong>Columns:</strong> {uploadedData.columns.join(', ')}
            </p>
          </div>

          <div className="preview-section">
            <h4>Data Preview (First 5 rows)</h4>
            <div className="table-wrapper">
              <table className="preview-table">
                <thead>
                  <tr>
                    {uploadedData.columns.map((col: string) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {uploadedData.preview.map((row: any, idx: number) => (
                    <tr key={idx}>
                      {uploadedData.columns.map((col: string) => (
                        <td key={`${idx}-${col}`}>{JSON.stringify(row[col])}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataUpload;
