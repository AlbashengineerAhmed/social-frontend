const PRODUCTION_API_URL = 'https://social-backend-eta-indol.vercel.app';
const LOCAL_API_URL = 'http://localhost:3001';

const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || (isLocalhost ? LOCAL_API_URL : PRODUCTION_API_URL)
).replace(/\/+$/, '');

export const GOOGLE_CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  '845709614475-dsdsvpntde35tbcc22iemba2junr7avj.apps.googleusercontent.com';
