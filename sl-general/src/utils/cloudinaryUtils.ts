/* eslint-disable no-console */
import {cloudinary} from 'src/config/cloudinary';
import {AuditEvent, logError, logSuccess, logWarning} from 'src/utils/auditLogger';
import fs from 'fs/promises';

export async function uploadImage(
  filePath: string,
  folder = 'artists',
): Promise<string> {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: 'image',
    });

    try {
      await fs.unlink(filePath);
    } catch (err) {
      const error = err as NodeJS.ErrnoException;
      if (error.code !== 'ENOENT') {
        logWarning(
          AuditEvent.ARTIST_OPERATION_ERROR,
          undefined,
          {
            details: {
              reason: 'Failed to delete temp file',
              filePath, errorCode: error.code,
              errorMessage: error.message,
            },
          });
      }
    }

    return result.secure_url;
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
      details: {reason: 'Failed to upload image to Cloudinary', filePath},
      error: err,
    });
    throw new Error('Failed to upload image to Cloudinary');
  }
}

export async function deleteImage(
  imageUrl: string,
  folder = 'artists',
): Promise<void> {
  try {
    console.log('🔍 [cloudinaryUtils] deleteImage called with:', {imageUrl, folder});
    // Extract public_id from URL
    // Example URL: https://res.cloudinary.com/dkc7jezlc/image/upload/v1764575336/artists/nrl9n7gm8d6ogd2m3vob.jpg
    // We need to extract: artists/nrl9n7gm8d6ogd2m3vob
    // Method 1: Split by /upload/ and then extract public_id
    const parts = imageUrl.split('/upload/');
    const PARTS_LENGTH = 2;
    if (parts.length < PARTS_LENGTH) {
      console.log('❌ [cloudinaryUtils] Invalid URL format - no /upload/ found');
      logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
        details: {
          reason: 'Invalid Cloudinary URL format',
          imageUrl,
        },
      });

      return;
    }

    // Get everything after /upload/vXXXXXXXXX/ or /upload/
    const MIN_PART = 1;
    const afterUpload = parts[MIN_PART];
    console.log('🔍 [cloudinaryUtils] afterUpload:', afterUpload);

    // Remove version (v1234567890) if present
    const withoutVersion = afterUpload.replace(/^v\d+\//, '');
    console.log('🔍 [cloudinaryUtils] withoutVersion:', withoutVersion);

    // Remove file extension
    const publicId = withoutVersion.replace(/\.[^.]+$/, '');
    console.log('🔍 [cloudinaryUtils] extracted publicId:', publicId);

    if (!publicId || publicId.length === 0) {
      console.log('❌ [cloudinaryUtils] Failed to extract public_id');
      logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
        details: {
          reason: 'Failed to extract public_id from URL',
          imageUrl,
          folder,
        },
      });

      return;
    }

    // Delete from Cloudinary
    console.log('🗑️ [cloudinaryUtils] Calling cloudinary.uploader.destroy with:', publicId);
    const result = await cloudinary.uploader.destroy(publicId, {invalidate: true});

    console.log('📊 [cloudinaryUtils] Cloudinary delete result:', result);

    // Check result
    if (result.result === 'ok') {
      console.log('✅ [cloudinaryUtils] Successfully deleted from Cloudinary');
      logSuccess(AuditEvent.ARTIST_DELETED, undefined, {
        details: {
          operation: 'deleteImage',
          publicId,
          imageUrl,
          result: result.result,
        },
      });
    } else if (result.result === 'not found') {
      console.log('⚠️ [cloudinaryUtils] Image not found in Cloudinary');
      logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
        details: {
          reason: 'Image not found in Cloudinary (already deleted?)',
          publicId,
          imageUrl,
          result: result.result,
        },
      });
    } else {
      console.log('❓ [cloudinaryUtils] Unexpected result:', result.result);
      logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
        details: {
          reason: 'Unexpected result from Cloudinary',
          publicId,
          imageUrl,
          result: result.result,
        },
      });
    }
  } catch (err) {
    const error = err as Error;
    console.error('❌ [cloudinaryUtils] Error deleting image:', error);
    logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
      details: {
        reason: 'Failed to delete image from Cloudinary',
        imageUrl,
        folder,
        errorMessage: error.message,
      },
      error: err,
    });
    // Don't throw - we want to continue even if image deletion fails
  }
}

///    const escapedFolder = folder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
//     const regex = new RegExp(`${escapedFolder}/(.+)\\.[a-zA-Z]+$`);
//     const MATCH_INDEX = 1;
//     const match = imageUrl.match(regex);
//     const publicId = match?.[MATCH_INDEX]
//       ? `${folder}/${match[MATCH_INDEX]}`
//       : undefined;

//     if (!publicId) {
//       logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
//         details: {
//           reason: 'Failed to extract public_id from URL',
//           imageUrl,
//           folder,
//           regex: regex.toString(),
//         },
//       });

//       return;
//     }

//     // Log what we're about to delete
//     console.log(`[Cloudinary] Attempting to delete image with public_id: ${publicId}`);

//     // Delete from Cloudinary
//     const result = await cloudinary.uploader.destroy(publicId);

//     // Log the result
//     console.log('[Cloudinary] Delete result:', result);

//     // Check if deletion was successful
//     // result.result can be: 'ok', 'not found', or error
//     if (result.result === 'ok') {
//       console.log(`[Cloudinary] Successfully deleted: ${publicId}`);
//       logSuccess(AuditEvent.ARTIST_DELETED, undefined, {
//         details: {
//           operation: 'deleteImage',
//           publicId,
//           imageUrl,
//         },
//       });
//     } else if (result.result === 'not found') {
//       console.log(`[Cloudinary] Image not found (already deleted?): ${publicId}`);
//       logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
//         details: {
//           reason: 'Image not found in Cloudinary',
//           publicId,
//           imageUrl,
//           result: result.result,
//         },
//       });
//     } else {
//       console.log(`[Cloudinary] Unexpected result: ${result.result}`);
//       logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
//         details: {
//           reason: 'Unexpected result from Cloudinary',
//           publicId,
//           imageUrl,
//           result: result.result,
//         },
//       });
//     }
//   } catch (err) {
//     const error = err as Error;
//     console.error('[Cloudinary] Error deleting image:', error);
//     logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
//       details: {
//         reason: 'Failed to delete image from Cloudinary',
//         imageUrl,
//         folder,
//         errorMessage: error.message,
//       },
//       error: err,
//     });
//     // Don't throw - we want to continue even if image deletion fails
//   }
// }

/// export async function deleteImage(
//   imageUrl: string,
//   folder = 'artists',
// ): Promise<void> {
//   try {
//     const escapedFolder = folder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
//     const regex = new RegExp(`${escapedFolder}/(.+)\\.[a-zA-Z]+$`);
//     const MATCH_INDEX = 1;
//     const match = imageUrl.match(regex);
//     const publicId = match?.[MATCH_INDEX]
//       ? `${folder}/${match[MATCH_INDEX]}`
//       : undefined;

//     if (publicId) {
//       await cloudinary.uploader.destroy(publicId);
//     } else {
//       logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
//         details: {
//           reason: 'Failed to extract public_id from URL',
//           imageUrl,
//           folder,
//         },
//       });
//     }
//   } catch (err) {
//     logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
//       details: {
//         reason: 'Failed to delete image from Cloudinary',
//         imageUrl,
//         folder,
//       },
//       error: err,
//     });
//   }
// }
