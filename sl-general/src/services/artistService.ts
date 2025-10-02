import {LinkType, PrismaClient} from 'src/generated/prisma/client';

const prisma = new PrismaClient();

export interface ArtistLinks {
  website?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
  spotify?: string;
  tiktok?: string;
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
  return await prisma.artist.findMany({include: {links: true}});
};

export const getArtistById = async (id: number) => {
  return await prisma.artist.findUnique({
    where: {id},
    include: {links: true},
  });
};

export const createArtist = async (artistData: ArtistCreateData) => {
  return await prisma.artist.create({
    data: {
      name: artistData.name,
      photoUrl: artistData.photoUrl,
      description: artistData.description,
      links: artistData.links
        ? {
          create: Object.entries(artistData.links)
            .filter(([, url]) => url)
            .map(([type, url]) => ({
              type: type.toUpperCase() as LinkType,
              url: url as string,
            })),
        }
        : undefined,
    },
    include: {links: true},
  });
};

export const updateArtist = async (
  id: number,
  artistData: ArtistUpdateData,
) => {
  await prisma.artist.update({
    where: {id},
    data: {
      name: artistData.name,
      photoUrl: artistData.photoUrl,
      description: artistData.description,
    },
  });

  if (artistData.links) {
    for (const [type, url] of Object.entries(artistData.links)) {
      const linkType = type.toUpperCase() as LinkType;

      const existingLink = await prisma.artistLink.findFirst({where: {artistId: id, type: linkType}});

      if (existingLink) {
        await prisma.artistLink.update({
          where: {id: existingLink.id},
          data: {url},
        });
      } else {
        await prisma.artistLink.create({data: {artistId: id, type: linkType, url}});
      }
    }
  }

  return prisma.artist.findUnique({
    where: {id},
    include: {links: true},
  });
};

export const deleteArtist = async (id: number) => {
  await prisma.artistLink.deleteMany({where: {artistId: id}});
  await prisma.artist.delete({where: {id}});
};
