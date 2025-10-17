// Src/constants/constants.ts

// --- Application Routes ---
export const AppRoutes = {
  HOME: "/",
  CONTACTS: "/contacts",
  THANK_YOU: "/thank-you",
} as const;

export type AppRoute = typeof AppRoutes[keyof typeof AppRoutes];

// --- General UX Constants ---
// Minimal display time for the loader (for better UX)
export const LOADER_DURATION_MS = 5000;

// --- Sizing Constants (Replaces 'magic numbers') ---
export const DEFAULT_LOADER_SIZE = 100;
export const SVG_VIEWBOX_SIZE = 100;
