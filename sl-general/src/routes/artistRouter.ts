/// artistRouter.ts
/**
 * Artist Router - handles CRUD operations for artists in database
 * Works with Cloudinary URLs (not files directly)
 *
 * Routes:
 * GET    /artists     - get all artists
 * GET    /artists/:id - get artist by ID
 * POST   /artists     - create artist (expects JSON with photoUrl)
 * PUT    /artists/:id - update artist
 * DELETE /artists/:id - delete artist (also deletes images from Cloudinary)
 */

import * as artistController from 'src/controllers/artistController';
import {protectArtistRoutes} from 'src/middleware/authMiddleware';
import {Router} from 'express';

const router = Router();
// Public routes
router.get('/', artistController.getArtists);
router.get('/:id', artistController.getArtist);

// Protected routes (require authentication) + upload.single('photo'),
router.post(
  '/',
  protectArtistRoutes,
  artistController.createArtist,
);
// Added upload.single('photo')
router.put(
  '/:id',
  protectArtistRoutes,
  artistController.updateArtist,
);
router.delete('/:id', artistController.deleteArtist);

export {router as artistRouter};
