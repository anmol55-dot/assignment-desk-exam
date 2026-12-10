import axios from 'axios';

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });
export function signOut() {
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('user');
}
export function currentUser() {
  try {
    return sessionStorage.getItem('token') && JSON.parse(sessionStorage.getItem('user'));
  } catch {
    signOut();
    return null;
  }
}
export function errorMessage(error) {
  return error.response?.data?.message || 'Could not reach the server. Please try again.';
}
api.interceptors.request.use(config => {
  const token = sessionStorage.getItem('token');
  if (token && !config.url.startsWith('/auth/')) config.headers.Authorization = 'Bearer ' + token;
  return config;
});
api.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401 && !error.config.url.startsWith('/auth/')) {
    signOut();
    window.location.replace('/login?expired=1');
  }
  return Promise.reject(error);
});
