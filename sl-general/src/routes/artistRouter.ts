import * as artistController from 'src/controllers/artistController';
import {protectArtistRoutes} from 'src/middleware/authMiddleware';
import {Router} from 'express';
import multer from 'multer';

const upload = multer({dest: 'uploads/'});

const router = Router();
// Public routes
router.get('/', artistController.getArtists);
router.get('/:id', artistController.getArtist);

// Protected routes (require authentication)
router.post(
  '/',
  protectArtistRoutes,
  upload.single('photo'),
  artistController.createArtist,
);
router.put(
  '/:id',
  protectArtistRoutes,
  upload.single('photo'),
  artistController.updateArtist,
);
router.delete('/:id', protectArtistRoutes, artistController.deleteArtist);

export {router as artistRouter};
