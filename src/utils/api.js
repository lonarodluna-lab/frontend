import axios from 'axios';

/**
 * Base URL for the backend API.
 *
 * - In development (`vite dev`) we leave this empty so requests stay relative
 *   (e.g. `/api/products`) and are handled by the Vite dev-server proxy
 *   configured in `vite.config.js`.
 * - In a production build (Vercel) there is no proxy, so we must call the
 *   deployed backend directly. It can be overridden at build time with the
 *   `VITE_API_URL` env var; otherwise it falls back to the Render backend.
 */
export const API_BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? 'https://backend-8fvr.onrender.com' : '');

// Apply globally so every `axios` call in the app uses this base.
axios.defaults.baseURL = API_BASE;

/**
 * Resolve a backend-relative asset path (e.g. `/uploads/xyz.jpg`) to an
 * absolute URL so uploaded images load in production too.
 */
export const resolveAssetUrl = (path) => {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith('/uploads/')) return `${API_BASE}${path}`;
  return path;
};

export default axios;
