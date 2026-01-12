/// uploadRouter.ts
/**
 * Upload Router - handles file operations with Cloudinary
 * Separated from artistRouter to follow SRP
 *
 * Routes:
 * POST   /api/upload/image  - upload single image to Cloudinary
 * POST   /api/upload/images - upload multiple images to Cloudinary
 * DELETE /api/upload/image  - delete image from Cloudinary
 */

import * as uploadController from 'src/controllers/uploadController';
import {protectArtistRoutes} from 'src/middleware/authMiddleware';
import {upload} from 'src/middleware/multerMiddleware';
import {Router} from 'express';

const router = Router();

// Protected route for image upload
router.post(
  '/image',
  protectArtistRoutes,
  upload.single('image'),
  uploadController.uploadImage,
);

// Protected route for multiple images upload
const MAX_IMAGES = 10;
router.post(
  '/images',
  protectArtistRoutes,
  upload.array('images', MAX_IMAGES), /// max 10 images
  uploadController.uploadMultipleImages,
);

router.delete(
  '/image',
  protectArtistRoutes,
  uploadController.deleteImageController,
);

export {router as uploadRouter};
