/// sl-web/src/services/artistService.ts
import {axiosArtistsInstance} from "src/api/axiosInstance";

export interface Artist {
  id: number;
  name: string;
  photoUrl: string;
  description: string;
  photos?: string[];
  genre?: string;
  country?: string;
  languages?: string;
  createdAt: string;
  updatedAt: string;
  links: ArtistLink[];
}

export interface ArtistLink {
  id: number;
  url: string;
  platform?: string;
  artistId: number;
}

export interface CreateArtistData {
  name: string;
  photoUrl: string;
  description: string;
  photos?: string[];
  genre?: string;
  languages?: string;
  country?: string;
  links?: {
    urls: string[];
    platforms?: string[];
  };
}

export interface UpdateArtistData {
  name?: string;
  photoUrl?: string;
  description?: string;
  photos?: string[];
  genre?: string;
  languages?: string;
  country?: string;
  links?: {
    deleteIds?: number[];
    newUrls?: string[];
    newPlatforms?: string[];
    update?: { id: number; url: string; platform?: string }[];
  };
}

// Get all artists
export const getAllArtists = async (): Promise<Artist[]> => {
  const response = await axiosArtistsInstance.get<Artist[]>("/artists");

  return response.data;
};

// Get artist by ID
export const getArtistById = async (id: number): Promise<Artist> => {
  const response = await axiosArtistsInstance.get<Artist>(`/artists/${id}`);

  return response.data;
};

// Helper function to detect platform from URL
function detectPlatform(url: string): string | undefined {
  const lowercaseUrl = url.toLowerCase();

  if (lowercaseUrl.includes("spotify")) {
    return "spotify";
  }
  if (lowercaseUrl.includes("youtube") || lowercaseUrl.includes("youtu.be")) {
    return "youtube";
  }
  if (lowercaseUrl.includes("instagram")) {
    return "instagram";
  }
  if (lowercaseUrl.includes("facebook")) {
    return "facebook";
  }
  if (lowercaseUrl.includes("soundcloud")) {
    return "soundcloud";
  }
  if (lowercaseUrl.includes("tiktok")) {
    return "tiktok";
  }
  if (lowercaseUrl.includes("twitter") || lowercaseUrl.includes("x.com")) {
    return "twitter";
  }
  if (lowercaseUrl.includes("apple") && lowercaseUrl.includes("music")) {
    return "apple-music";
  }
  if (lowercaseUrl.includes("deezer")) {
    return "deezer";
  }

  return undefined;
}

// Create new artist
export const createArtist = async (data: CreateArtistData): Promise<Artist> => {
  // Auto-detect platforms from URLs if not provided
  const enrichedData = {
    ...data,
    links: data.links
      ? {
        urls: data.links.urls,
        platforms: data.links.platforms || data.links.urls.map(url => detectPlatform(url)),
      }
      : undefined,
  };

  const response = await axiosArtistsInstance.post<Artist>("/artists", enrichedData);

  return response.data;
};

// Update artist by ID
export const updateArtist = async (
  id: number,
  data: UpdateArtistData,
): Promise<Artist> => {
  // Auto-detect platforms for new URLs if not provided
  const enrichedData = {
    ...data,
    links: data.links
      ? {
        ...data.links,
        newPlatforms: data.links.newPlatforms ||
        data.links.newUrls?.map(url => detectPlatform(url)),
      }
      : undefined,
  };

  const response = await axiosArtistsInstance.put<Artist>(`/artists/${id}`, enrichedData);

  return response.data;
};

// Remove artist by ID
export const deleteArtist = async (id: number): Promise<void> => {
  await axiosArtistsInstance.delete(`/artists/${id}`);
};

// Helper to get platform icon emoji
export function getPlatformIcon(platform?: string): string {
  const icons: Record<string, string> = {
    "spotify": "🎵",
    "youtube": "▶️",
    "instagram": "📷",
    "facebook": "👥",
    "soundcloud": "☁️",
    "tiktok": "🎵",
    "twitter": "🐦",
    "apple-music": "🍎",
    "deezer": "🎧",
  };

  return icons[platform || ""] || "🔗";
}

// Helper to get platform display name
export function getPlatformName(platform?: string): string {
  const names: Record<string, string> = {
    "spotify": "Spotify",
    "youtube": "YouTube",
    "instagram": "Instagram",
    "facebook": "Facebook",
    "soundcloud": "SoundCloud",
    "tiktok": "TikTok",
    "twitter": "Twitter/X",
    "apple-music": "Apple Music",
    "deezer": "Deezer",
  };

  return names[platform || ""] || "Link";
}
