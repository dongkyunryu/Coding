import axios from 'axios';

export interface ApiError {
  status?: number;
  message: string;
  details?: unknown;
}

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '',
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError: ApiError = {
      status: error.response?.status,
      message: error.response?.data?.message || error.message || 'Unexpected API error',
      details: error.response?.data,
    };
    return Promise.reject(apiError);
  },
);
