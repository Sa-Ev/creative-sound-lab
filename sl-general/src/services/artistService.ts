import {PrismaClient} from 'src/generated/prisma/client';

const prisma = new PrismaClient();

export interface ArtistLinks {
  urls?: string[];
}

export interface ArtistCreateData {
  name: string;
  photoUrl: string;
  description?: string;
  links?: ArtistLinks;
}

export interface ArtistUpdateData {
  name?: string;
  photoUrl?: string;
  description?: string;
  links?: ArtistLinks;
}

export type ArtistWithLinks = {
  id: number;
  name: string;
  photoUrl: string;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date;
  links: {
    id: number;
    url: string;
    artistId: number;
  }[];
};

export const getAllArtists = async (): Promise<ArtistWithLinks[]> => {
  return await prisma.artist.findMany({include: {links: true}});
};

export const getArtistById = async (
  id: number,
): Promise<ArtistWithLinks | null> => {
  return await prisma.artist.findUnique({
    where: {id},
    include: {links: true},
  });
};

export const createArtist = async (
  artistData: ArtistCreateData,
): Promise<ArtistWithLinks> => {
  return await prisma.artist.create({
    data: {
      name: artistData.name,
      photoUrl: artistData.photoUrl,
      description: artistData.description,
      links: artistData.links?.urls
        ? {create: artistData.links.urls.map((url) => ({url}))}
        : undefined,
    },
    include: {links: true},
  });
};

export const updateArtist = async (
  id: number,
  artistData: ArtistUpdateData,
): Promise<ArtistWithLinks | null> => {
  await prisma.artist.update({
    where: {id},
    data: {
      name: artistData.name,
      photoUrl: artistData.photoUrl,
      description: artistData.description,
    },
  });

  if (artistData.links?.urls) {
    await prisma.artistLink.deleteMany({where: {artistId: id}});
    await prisma.artistLink.createMany({data: artistData.links.urls.map((url) => ({artistId: id, url}))});
  }

  return prisma.artist.findUnique({
    where: {id},
    include: {links: true},
  });
};

export const deleteArtist = async (id: number): Promise<void> => {
  await prisma.artistLink.deleteMany({where: {artistId: id}});
  await prisma.artist.delete({where: {id}});
};
