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
