import {cloudinary} from 'src/config/cloudinary';
import {AuditEvent, logError, logWarning} from 'src/utils/auditLogger';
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
        logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
          details: {reason: 'Failed to delete temp file', filePath},
          error,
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
    const escapedFolder = folder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const regex = new RegExp(`${escapedFolder}/(.+)\\.[a-zA-Z]+$`);

    const MATCH_INDEX = 1;
    const match = imageUrl.match(regex);
    const publicId = match?.[MATCH_INDEX]
      ? `${folder}/${match[MATCH_INDEX]}`
      : undefined;

    if (publicId) {
      await cloudinary.uploader.destroy(publicId);
    } else {
      logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
        details: {
          reason: 'Failed to extract public_id from URL',
          imageUrl,
          folder,
        },
      });
    }
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
      details: {
        reason: 'Failed to delete image from Cloudinary',
        imageUrl,
        folder,
      },
      error: err,
    });
  }
}
