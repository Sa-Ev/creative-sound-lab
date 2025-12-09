import {HTTP_STATUS} from 'src/constants/httpStatus';
import * as uploadService from 'src/services/uploadService';
import {AuditEvent, logError, logSuccess} from 'src/utils/auditLogger';
import {Request, Response} from 'express';

interface UploadedFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  destination: string;
  filename: string;
  path: string;
  size: number;
}

export const uploadImage = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({error: 'No file uploaded'});
    }

    const file = req.file as UploadedFile;
    const result = await uploadService.uploadImage(file.path);
    logSuccess(AuditEvent.ARTIST_CREATED, req, {
      details: {
        operation: 'uploadImage',
        originalName: file.originalname,
        cloudinaryUrl: result.url,
      },
    });

    res.status(HTTP_STATUS.OK).json({url: result.url});
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, req, {
      details: {operation: 'uploadImage'},
      error: err,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).json({error: 'Failed to upload image'});
  }
};

export const uploadMultipleImages = async (req: Request, res: Response) => {
  try {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({error: 'No files uploaded'});
    }

    const files = req.files as UploadedFile[];
    const filePaths = files.map((file) => file.path);

    const results = await uploadService.uploadMultipleImages(filePaths);
    logSuccess(AuditEvent.ARTIST_CREATED, req, {
      details: {
        operation: 'uploadMultipleImages',
        count: results.length,
      },
    });

    res.status(HTTP_STATUS.OK).json({images: results});
  } catch (err) {
    // ✅ Для ошибок используем ARTIST_OPERATION_ERROR
    logError(AuditEvent.ARTIST_OPERATION_ERROR, req, {
      details: {operation: 'uploadMultipleImages'},
      error: err,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).json({error: 'Failed to upload images'});
  }
};

export const deleteImageController = async (req: Request, res: Response) => {
  try {
    const {imageUrl} = req.body;

    if (!imageUrl) {
      return res.status(HTTP_STATUS.BAD_REQUEST)
        .json({error: 'No imageUrl provided'});
    }

    const {deleteImage} = await import('src/utils/cloudinaryUtils');
    await deleteImage(imageUrl, 'artists');

    logSuccess(AuditEvent.ARTIST_DELETED, req, {
      details: {
        operation: 'deleteImage',
        imageUrl,
      },
    });

    res.status(HTTP_STATUS.OK).json({message: 'Image deleted successfully'});
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, req, {
      details: {operation: 'deleteImage'},
      error: err,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).json({error: 'Failed to delete image'});
  }
};
