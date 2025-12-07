import axios from 'axios';
import { API_BASE_URL } from '../config';
import { getAuth } from './session';

const http = axios.create({
  baseURL: API_BASE_URL
});

http.interceptors.request.use(
  (config) => {
    const auth = getAuth();
    if (auth?.token) {
      config.headers.Authorization = `Bearer ${auth.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    // Only logout if user has token AND backend confirms it's invalid
    if ((status === 401 || status === 403)) {
      const auth = getAuth();
      
      // If user had a token and backend rejected it → token expired or invalid
      if (auth?.token) {
        console.warn("🔐 Token expired or invalid → Logging out.");
        localStorage.removeItem('rto_auth');
        window.location.href = '/login/user';
      } else {
        // No token → just reject request, don't force logout
        console.warn("Unauthorized request but no active session.");
      }
    }

    return Promise.reject(error);
  }
);

export default http;
