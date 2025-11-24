import {PrismaClient} from 'src/generated/prisma/client';
import {
  AuditEvent,
  logError,
  logSuccess,
  logWarning,
} from 'src/utils/auditLogger';
import {deleteImage, uploadImage} from 'src/utils/cloudinaryUtils';

const prisma = new PrismaClient();

export interface ArtistLinks {
  urls?: string[];
}

export interface ArtistCreateData {
  name: string;
  photoUrl: string;
  description: string;
  links?: ArtistLinks;
}

export interface ArtistLinksUpdate {
  deleteIds?: number[];
  newUrls?: string[];
  update?: { id: number; url: string }[];
}

export interface ArtistUpdateData {
  name?: string;
  photoUrl?: string;
  description?: string;
  links?: ArtistLinksUpdate;
}

export type ArtistWithLinks = {
  id: number;
  name: string;
  photoUrl: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  links: {
    id: number;
    url: string;
    artistId: number;
  }[];
};

function isValidUrl(url: string): boolean {
  try {
    new URL(url);

    return true;
  } catch {
    return false;
  }
}

export const getAllArtists = async (): Promise<ArtistWithLinks[]> => {
  return await prisma.artist.findMany({include: {links: true}});
};

export const getArtistById = async (
  id: number,
): Promise<ArtistWithLinks | null> => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid artist ID');
  }

  return await prisma.artist.findUnique({
    where: {id},
    include: {links: true},
  });
};

export const createArtist = async (
  artistData: ArtistCreateData,
): Promise<ArtistWithLinks> => {
  if (!artistData.name) {
    throw new Error('Artist name is required');
  }
  if (!artistData.photoUrl) {
    throw new Error('Photo file path is required');
  }
  if (!artistData.description) {
    throw new Error('Description is required');
  }

  if (artistData.links?.urls) {
    for (const url of artistData.links.urls) {
      if (!isValidUrl(url)) {
        throw new Error(`Invalid link URL: ${url}`);
      }
    }
  }

  try {
    const uploadedUrl = await uploadImage(artistData.photoUrl, 'artists');

    const artist = await prisma.artist.create({
      data: {
        name: artistData.name,
        photoUrl: uploadedUrl,
        description: artistData.description,
        links: artistData.links?.urls
          ? {create: artistData.links.urls.map((url) => ({url}))}
          : undefined,
      },
      include: {links: true},
    });

    return artist;
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
      details: {operation: 'createArtist', artistData},
      error: err,
    });
    throw new Error('Failed to create artist');
  }
};

export const updateArtist = async (
  id: number,
  artistData: ArtistUpdateData,
): Promise<ArtistWithLinks | null> => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid artist ID');
  }

  if (artistData.links) {
    if (artistData.links.newUrls) {
      for (const url of artistData.links.newUrls) {
        if (!isValidUrl(url)) {
          logWarning(AuditEvent.ARTIST_VALIDATION_ERROR, undefined, {
            details: {
              operation: 'updateArtist',
              reason: 'Invalid new link URL',
              url,
              artistId: id,
            },
          });
          throw new Error(`Invalid new link URL: ${url}`);
        }
      }
    }

    if (artistData.links.update) {
      for (const {url} of artistData.links.update) {
        if (!isValidUrl(url)) {
          logWarning(AuditEvent.ARTIST_VALIDATION_ERROR, undefined, {
            details: {
              operation: 'updateArtist',
              reason: 'Invalid updated link URL',
              url,
              artistId: id,
            },
          });
          throw new Error(`Invalid updated link URL: ${url}`);
        }
      }
    }
  }

  try {
    const existingArtist = await prisma.artist.findUnique({where: {id}});
    if (!existingArtist) {
      throw new Error('Artist not found');
    }

    let newPhotoUrl = existingArtist.photoUrl;

    if (
      artistData.photoUrl &&
      artistData.photoUrl !== existingArtist.photoUrl
    ) {
      const uploadedUrl = await uploadImage(artistData.photoUrl, 'artists');

      if (!uploadedUrl) {
        throw new Error('Failed to upload new image');
      }

      await deleteImage(existingArtist.photoUrl, 'artists');

      newPhotoUrl = uploadedUrl;
    }
    await prisma.artist.update({
      where: {id},
      data: {
        name: artistData.name ?? existingArtist.name,
        photoUrl: newPhotoUrl,
        description: artistData.description ?? existingArtist.description,
      },
    });
    if (artistData.links) {
      const {deleteIds, newUrls, update} = artistData.links;

      if (deleteIds?.length) {
        await prisma.artistLink.deleteMany({where: {id: {in: deleteIds}, artistId: id}});
      }

      if (newUrls?.length) {
        const newLinks = newUrls.map((url) => ({artistId: id, url}));
        await prisma.artistLink.createMany({data: newLinks});
      }

      if (update?.length) {
        for (const {id: linkId, url} of update) {
          await prisma.artistLink.updateMany({
            where: {id: linkId, artistId: id},
            data: {url},
          });
        }
      }
    }

    return await prisma.artist.findUnique({
      where: {id},
      include: {links: true},
    });
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
      details: {operation: 'updateArtist', artistId: id},
      error: err,
    });
    throw new Error('Failed to update artist');
  }
};

export const deleteArtist = async (id: number): Promise<void> => {
  if (!id || isNaN(id)) {
    logWarning(AuditEvent.ARTIST_VALIDATION_ERROR, undefined, {
      details: {
        operation: 'deleteArtist',
        reason: 'Invalid artist ID',
        artistId: id,
      },
    });
    throw new Error('Invalid artist ID');
  }

  try {
    const artist = await prisma.artist.findUnique({where: {id}});
    if (!artist) {
      throw new Error('Artist not found');
    }
    await deleteImage(artist.photoUrl, 'artists');
    await prisma.artistLink.deleteMany({where: {artistId: id}});
    await prisma.artist.delete({where: {id}});

    logSuccess(AuditEvent.ARTIST_DELETED, undefined, {details: {artistId: id}});
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
      details: {operation: 'deleteArtist', artistId: id},
      error: err,
    });
    throw new Error('Failed to delete artist');
  }
};
