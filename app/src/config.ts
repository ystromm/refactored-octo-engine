/**
 * Build-time config. Set via env vars prefixed with VITE_ (e.g. in .env or Docker build args).
 */
export const config = {
  /** Base URL for API requests. Empty string = same origin (use with dev proxy or same-host nginx). */
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, ""),
} as const;
