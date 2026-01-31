import {AuditEvent, logSuccess} from 'src/utils/auditLogger';
import {uploadImage as uploadToCloudinary} from 'src/utils/cloudinaryUtils';

export interface UploadResult {
  url: string;
}

export const uploadImage = async (
  filePath: string,
  folder = 'artists',
): Promise<UploadResult> => {
  const url = await uploadToCloudinary(filePath, folder);

  logSuccess(AuditEvent.ARTIST_CREATED, undefined, {
    details: {
      operation: 'uploadImage',
      url,
      folder,
    },
  });

  return {url};
};

export const uploadMultipleImages = async (
  filePaths: string[],
  folder = 'artists',
): Promise<UploadResult[]> => {
  const uploadPromises = filePaths.map((filePath) =>
    uploadToCloudinary(filePath, folder),
  );

  const urls = await Promise.all(uploadPromises);

  const results = urls.map((url) => ({url}));

  logSuccess(AuditEvent.ARTIST_CREATED, undefined, {
    details: {
      operation: 'uploadMultipleImages',
      count: results.length,
      folder,
    },
  });

  return results;
};
