import {axiosArtistsInstance} from "src/api/axiosInstance";
import {detectPlatform} from "src/utils/socialPlatforms";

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

