import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api/v1';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000,
});

// Helper to extract cookie value by name
function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
}

// Request Interceptor: Attach JWT Token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    let token = getCookie('pep_token');
    if (!token && typeof window !== 'undefined') {
      token = localStorage.getItem('pep_token');
    }

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle API Errors
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    if (error.response) {
      console.warn(`[API Client] Endpoint ${error.config?.url} returned ${error.response.status}:`, error.response.data);
      if (error.response.status === 401 && typeof window !== 'undefined') {
        // Token expired or invalid
        console.warn('[API Client] Unauthorized request - clearing token');
      }
    } else if (error.request) {
      console.warn('[API Client] Network error or backend offline:', error.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
