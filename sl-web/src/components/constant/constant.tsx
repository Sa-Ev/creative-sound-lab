// Src/constants/constants.ts

export const AppRoutes = {
  HOME: "/",
  CONTACTS: "/contacts",
  THANK_YOU: "/thank-you",
} as const;

export interface CtaButtonProps {
    to: AppRoute; // 🔥 Используем AppRoute, а не string!
    text: string;
    isPrimary?: boolean; // Добавляем isPrimary
}
export type AppRoute = typeof AppRoutes[keyof typeof AppRoutes];
export const LOADER_DURATION_MS = 1000;
export const DEFAULT_LOADER_SIZE = 100;
export const SVG_VIEWBOX_SIZE = 100;
