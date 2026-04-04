/** Base URL for the ASP.NET API (no trailing slash). Override in Azure with VITE_API_BASE_URL. */
export const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ||
  'http://localhost:5000/api';
