/**
 * Axios HTTP Client Configuration
 * ==================================
 * Why a centralized Axios instance?
 *
 * 1. BASE URL: All API calls use the same base URL. If the backend URL
 *    changes, we update ONE place instead of every fetch call.
 *
 * 2. INTERCEPTORS: Automatically attach JWT tokens to every request and
 *    handle token refresh on 401 errors. Without this, every API call
 *    would need to manually add the Authorization header.
 *
 * 3. ERROR HANDLING: Centralized error transformation. All errors have
 *    the same shape, making frontend error handling consistent.
 *
 * Interview Tip: Interceptors implement the "Decorator" pattern — they
 * add behavior to requests/responses without modifying the calling code.
 */

import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// ─── Create Axios Instance ──────────────────────────────────────────────────
const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── Request Interceptor ────────────────────────────────────────────────────
// Runs BEFORE every request is sent
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Attach JWT token if available
    const token = localStorage.getItem('access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ─── Response Interceptor ───────────────────────────────────────────────────
// Runs AFTER every response is received
apiClient.interceptors.response.use(
  (response) => {
    // Successful responses pass through unchanged
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config;

    // Handle 401 — Token expired
    // If we get a 401, try to refresh the token and retry the request.
    // This is the "silent refresh" pattern used by most SaaS apps.
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !(originalRequest as any)._retry
    ) {
      (originalRequest as any)._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          const { data } = await axios.post(`${API_BASE_URL}/api/v1/auth/refresh`, {
            refresh_token: refreshToken,
          });

          localStorage.setItem('access_token', data.access_token);

          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${data.access_token}`;
          }
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed — force logout
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
