import axios, { AxiosInstance, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';

// API service configuration
const API_BASE_URL = 'http://localhost:8000';

export interface ApiService {
  uploadDataset: (file: File) => Promise<any>;
  getDatasetPreview: (rows?: number) => Promise<any>;
  getDatasetColumns: () => Promise<any>;
  encryptData: (columns: string[], encryptionType: string, evePresent?: boolean) => Promise<any>;
  decryptData: (columns: string[], encryptionType: string, key: string) => Promise<any>;
  getEncryptedResults: () => Promise<any>;
  getMetrics: () => Promise<any>;
  exportEncryptedData: (filename?: string) => Promise<any>;
  getPerformanceLogs: () => Promise<any>;
  getSecurityStatus: () => Promise<any>;
  healthCheck: () => Promise<any>;
}

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Handle file upload with FormData
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  return config;
});

export const createApiService = (): ApiService => ({
  healthCheck: async () => {
    const response = await api.get('/health');
    return response.data;
  },

  uploadDataset: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    console.log('🔄 API: Sending upload request for', file.name);
    try {
      const response = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      console.log('✅ API: Upload response received:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ API: Upload error:', error);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
      throw error;
    }
  },

  getDatasetPreview: async (rows = 10) => {
    const response = await api.get('/dataset/preview', { params: { rows } });
    return response.data;
  },

  getDatasetColumns: async () => {
    const response = await api.get('/dataset/columns');
    return response.data;
  },

  encryptData: async (columns: string[], encryptionType: string, evePresent = false) => {
    const response = await api.post('/encrypt', {
      columns,
      encryption_type: encryptionType,
      eve_present: evePresent,
    });
    return response.data;
  },

  decryptData: async (columns: string[], encryptionType: string, key: string) => {
    const response = await api.post('/decrypt', {
      columns,
      encryption_type: encryptionType,
      key,
    });
    return response.data;
  },

  getEncryptedResults: async () => {
    const response = await api.get('/results/encrypted');
    return response.data;
  },

  getMetrics: async () => {
    const response = await api.get('/results/metrics');
    return response.data;
  },

  exportEncryptedData: async (filename = 'encrypted_data.csv') => {
    const response = await api.post('/results/export', { filename }, {
      responseType: 'blob',
    });
    return response.data;
  },

  getPerformanceLogs: async () => {
    const response = await api.get('/performance-logs');
    return response.data;
  },

  getSecurityStatus: async () => {
    const response = await api.get('/security/status');
    return response.data;
  },
});

export default createApiService;
