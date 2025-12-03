export const PATHS = {
  home: "/",
  about: "/about",

  services: "/services",
  servicesTonStudio: "/services/ton-studio",
  servicesVideoProduction: "/services/video-production",
  servicesDigitalWeb: "/services/digital-web",
  servicesSongWriting: "/services/song-writing",
  servicesBookingEvents: "/services/booking-events",
  servicesReleaseDistribution: "/services/release-distribution",
  servicesPromotion: "/services/promotion",

  bookArtist: "/book-artist",
  artist: "/artist/:id",
  contacts: "/contacts",
  // Projects: "/projects",
  projects: "/book-artist", /// new
  reviews: "/reviews",
  legalNotice: "/legal-notice",
  privacy: "/privacy",
  thankyou: "/thankyou",
  admin: "/admin",

  notFound: "*",
} as const;

export type PathKey = keyof typeof PATHS;
  type PathValue<K extends PathKey> = (typeof PATHS)[K];

export function buildPath<K extends PathKey>(key: K): PathValue<K>;
export function buildPath<K extends PathKey>(
    key: K,
    params: Record<string, string | number>
  ): string;

export function buildPath<K extends PathKey>(
  key: K,
  params?: Record<string, string | number>,
) {
  let path = PATHS[key] as string;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      path = path.replace(`:${k}`, String(v));
    }
  }

  return path;
}
