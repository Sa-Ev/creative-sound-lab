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
    const parts = imageUrl.split('/upload/');
    const PARTS_LENGTH = 2;
    if (parts.length < PARTS_LENGTH) {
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

    // Remove version (v1234567890) if present
    const withoutVersion = afterUpload.replace(/^v\d+\//, '');

    // Remove file extension
    const publicId = withoutVersion.replace(/\.[^.]+$/, '');

    if (!publicId || publicId.length === 0) {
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
    const result = await cloudinary.uploader.destroy(publicId, {invalidate: true});

    // Check result
    if (result.result === 'ok') {
      logSuccess(AuditEvent.ARTIST_DELETED, undefined, {
        details: {
          operation: 'deleteImage',
          publicId,
          imageUrl,
          result: result.result,
        },
      });
    } else if (result.result === 'not found') {
      logWarning(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
        details: {
          reason: 'Image not found in Cloudinary (already deleted?)',
          publicId,
          imageUrl,
          result: result.result,
        },
      });
    } else {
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
    logError(AuditEvent.ARTIST_OPERATION_ERROR, undefined, {
      details: {
        reason: 'Failed to delete image from Cloudinary',
        imageUrl,
        folder,
        errorMessage: error.message,
      },
      error: err,
    });
  }
}
