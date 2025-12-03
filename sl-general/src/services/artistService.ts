/* eslint-disable no-console */
import {PrismaClient} from 'src/generated/prisma/client';
import {AuditEvent, logError, logSuccess, logWarning} from 'src/utils/auditLogger';

const prisma = new PrismaClient();

export interface ArtistLinks {
  urls?: string[];
}

export interface ArtistCreateData {
  name: string;
  photoUrl: string;
  photos?: string[];
  genre?: string;
  languages?: string;
  country?: string;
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
  photos?: string[];
  genre?: string;
  languages?: string;
  country?: string;
  description?: string;
  links?: ArtistLinksUpdate;
}

export type ArtistWithLinks = {
  id: number;
  name: string;
  photoUrl: string;
  photos?: string[] | null;
  genre?: string | null;
  languages?: string | null;
  country?: string | null;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  links: {
    id: number;
    url: string;
    platform?: string;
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

  if (!artistData.photoUrl || !isValidUrl(artistData.photoUrl)) {
    throw new Error('Valid photo URL is required');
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
    return await prisma.artist.create({
      data: {
        name: artistData.name,
        photoUrl: artistData.photoUrl,
        photos: artistData.photos,
        genre: artistData.genre,
        languages: artistData.languages,
        country: artistData.country,
        description: artistData.description,
        links: artistData.links?.urls
          ? {create: artistData.links.urls.map((url) => ({url}))}
          : undefined,
      },
      include: {links: true},
    });
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
      details: {operation: 'createArtist', artistData: artistData},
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
          // eslint-disable-next-line max-len
          logWarning(AuditEvent.ARTIST_VALIDATION_ERROR, undefined, {details: {operation: 'updateArtist', reason: 'Invalid new link URL', url, artistId: id}});
          throw new Error(`Invalid new link URL: ${url}`);
        }
      }
    }

    if (artistData.links.update) {
      for (const {url} of artistData.links.update) {
        if (!isValidUrl(url)) {
          // eslint-disable-next-line max-len
          logWarning(AuditEvent.ARTIST_VALIDATION_ERROR, undefined, {details: {operation: 'updateArtist', reason: 'Invalid updated link URL', url, artistId: id}});
          throw new Error(`Invalid updated link URL: ${url}`);
        }
      }
    }
  }

  try {
    await prisma.artist.update({
      where: {id},
      data: {
        name: artistData.name,
        photoUrl: artistData.photoUrl,
        photos: artistData.photos,
        genre: artistData.genre,
        languages: artistData.languages,
        country: artistData.country,
        description: artistData.description,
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

    logWarning(
      AuditEvent.ARTIST_VALIDATION_ERROR,
      undefined,
      {
        details: {
          operation: 'deleteArtist',
          reason: 'Invalid artist ID',
          artistId: id,
        },
      });
    throw new Error('Invalid artist ID');
  }

  try {
    // Get artist data before deletion to access image URLs
    console.log('🗑️ [artistService] Getting artist data for deletion, id:', id);
    const artist = await prisma.artist.findUnique({
      where: {id},
      select: {photoUrl: true, photos: true},
    });

    if (!artist) {
      throw new Error('Artist not found');
    }

    console.log('🗑️ [artistService] Artist found, photoUrl:', artist.photoUrl);
    console.log('🗑️ [artistService] Additional photos:', artist.photos?.length || 0);

    // Delete from database first
    await prisma.artistLink.deleteMany({where: {artistId: id}});
    await prisma.artist.delete({where: {id}});
    console.log('✅ [artistService] Artist deleted from database');

    // Delete images from Cloudinary
    const {deleteImage} = await import('src/utils/cloudinaryUtils');
    console.log('📦 [artistService] Imported deleteImage function');

    // Delete main photo
    if (artist.photoUrl) {
      console.log('🗑️ [artistService] Attempting to delete main photo:', artist.photoUrl);
      try {
        await deleteImage(artist.photoUrl, 'artists');
        console.log('✅ [artistService] Main photo deleted successfully');
      } catch {
        console.log('❌ [artistService] Failed to delete main photo');
        logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
          details: {
            operation: 'deleteImage',
            reason: 'Failed to delete main photo from Cloudinary',
            photoUrl: artist.photoUrl,
          },
        });
      }
    }

    // Delete additional photos
    if (artist.photos && artist.photos.length > 0) {
      console.log('🗑️ [artistService] Deleting additional photos, count:', artist.photos.length);
      for (const photoUrl of artist.photos) {
        // Skip main photo if it's in the photos array
        if (photoUrl !== artist.photoUrl) {
          try {
            console.log('🗑️ [artistService] Deleting photo:', photoUrl);
            await deleteImage(photoUrl, 'artists');
            console.log('✅ [artistService] Photo deleted');
          } catch {
            console.log('❌ [artistService] Failed to delete photo:', photoUrl);
            logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
              details: {
                operation: 'deleteImage',
                reason: 'Failed to delete additional photo from Cloudinary',
                photoUrl,
              },
            });
          }
        }
      }
    }
    const IMAGE_COUNT = 1;
    logSuccess(AuditEvent.ARTIST_DELETED, undefined, {
      details: {
        artistId: id,
        deletedImages: artist.photos?.length || IMAGE_COUNT,
      },
    });
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
      details: {operation: 'deleteArtist', artistId: id},
      error: err,
    });
    throw new Error('Failed to delete artist');
  }
};

/// export const deleteArtist = async (id: number): Promise<void> => {
//   if (!id || isNaN(id)) {

//     logWarning(
//       AuditEvent.ARTIST_VALIDATION_ERROR,
//       undefined, {
//         details: {
//           operation: 'deleteArtist',
//           reason: 'Invalid artist ID',
//           artistId: id,
//         },
//       });
//     throw new Error('Invalid artist ID');
//   }

//   try {
//     // Get artist data before deletion to access image URLs
//     const artist = await prisma.artist.findUnique({
//       where: {id},
//       select: {photoUrl: true, photos: true},
//     });

//     if (!artist) {
//       throw new Error('Artist not found');
//     }

//     // Delete from database first
//     await prisma.artistLink.deleteMany({where: {artistId: id}});
//     await prisma.artist.delete({where: {id}});

//     // Delete images from Cloudinary
//     const {deleteImage} = await import('src/utils/cloudinaryUtils');

//     // Delete main photo
//     if (artist.photoUrl) {
//       console.log('🗑️ [artistService] Attempting to delete main photo:', artist.photoUrl);
//       try {
//         await deleteImage(artist.photoUrl, 'artists');
//         console.log('✅ [artistService] Main photo deleted successfully');
//       } catch {
//         console.log('❌ [artistService] Failed to delete main photo');
//         // Log but don't fail if image deletion fails
//         logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
//           details: {
//             operation: 'deleteImage',
//             reason: 'Failed to delete main photo from Cloudinary',
//             photoUrl: artist.photoUrl,
//           },
//         });
//       }
//     }

//     // Delete additional photos
//     if (artist.photos && artist.photos.length > 0) {
//       for (const photoUrl of artist.photos) {
//         // Skip main photo if it's in the photos array
//         if (photoUrl !== artist.photoUrl) {
//           try {
//             await deleteImage(photoUrl, 'artists');

//           } catch {
//             // Log but don't fail if image deletion fails
//             logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
//               details: {
//                 operation: 'deleteImage',
//                 reason: 'Failed to delete additional photo from Cloudinary',
//                 photoUrl,
//               },
//             });
//           }
//         }
//       }
//     }

//     const IMAGE_COUNT = 1;
//     logSuccess(AuditEvent.ARTIST_DELETED, undefined, {
//       details: {
//         artistId: id,
//         deletedImages: artist.photos?.length || IMAGE_COUNT,
//       },
//     });
//   } catch (err) {
//     logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
//       details: {operation: 'deleteArtist', artistId: id},
//       error: err,
//     });
//     throw new Error('Failed to delete artist');
//   }
// };

