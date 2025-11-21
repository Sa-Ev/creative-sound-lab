import {axiosArtistsInstance} from "src/api/axiosInstance";

export interface Artist {
  id: number;
  name: string;
  photoUrl: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  links: ArtistLink[];
}

export interface ArtistLink {
  id: number;
  url: string;
  artistId: number;
}

export interface CreateArtistData {
  name: string;
  photoUrl: string;
  description: string;
  links?: {
    urls: string[];
  };
}

export interface UpdateArtistData {
  name?: string;
  photoUrl?: string;
  description?: string;
  links?: {
    deleteIds?: number[];
    newUrls?: string[];
    update?: { id: number; url: string }[];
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
  const response = await axiosArtistsInstance.post<Artist>("/artists", data);

  return response.data;
};

// Update artist by ID
export const updateArtist = async (
  id: number,
  data: UpdateArtistData,
): Promise<Artist> => {
  const response = await axiosArtistsInstance.put<Artist>(`/artists/${id}`, data);

  return response.data;
};

// Remove artist by ID
export const deleteArtist = async (id: number): Promise<void> => {
  await axiosArtistsInstance.delete(`/artists/${id}`);
};
