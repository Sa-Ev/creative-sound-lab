import pkg from 'src/generated/prisma/client';

const prisma = new pkg.PrismaClient();

export interface ArtistLinks {
  website?: string;
  instagram?: string;
  facebook?: string;
  [key: string]: string | undefined;
}

export interface ArtistCreateData {
  name: string;
  photoUrl?: string;
  description?: string;
  links?: ArtistLinks;
}

export interface ArtistUpdateData {
  name?: string;
  photoUrl?: string;
  description?: string;
  links?: ArtistLinks;
}

export const getAllArtists = async () => {
  const artists = await prisma.artist.findMany();

  return artists;
};

export const getArtistById = async (id: number) => {
  const artist = await prisma.artist.findUnique({where: {id}});

  return artist;
};

export const createArtist = async (data: ArtistCreateData) => {
  const artist = await prisma.artist.create({data});

  return artist;
};

export const updateArtist = async (id: number, data: ArtistUpdateData) => {
  const artist = await prisma.artist.update({where: {id}, data});

  return artist;
};

export const deleteArtist = async (id: number) => {
  await prisma.artist.delete({where: {id}});
};
