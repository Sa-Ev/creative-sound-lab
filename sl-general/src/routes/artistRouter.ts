/**
 * Artist Router - handles CRUD operations for artists in database
 * Works with Cloudinary URLs (not files directly)
 *
 * Routes:
 * GET    /api/artists     - get all artists
 * GET    /api/artists/:id - get artist by ID
 * POST   /api/artists     - create artist (expects JSON with photoUrl)
 * PUT    /api/artists/:id - update artist
 * DELETE /api/artists/:id - delete artist (also deletes images from Cloudinary)
 */

import * as artistController from 'src/controllers/artistController';
import {protectArtistRoutes} from 'src/middleware/authMiddleware';
import {Router} from 'express';

const router = Router();
router.get('/', artistController.getArtists);
router.get('/:id', artistController.getArtist);

router.post(
  '/',
  protectArtistRoutes,
  artistController.createArtist,
);
router.put(
  '/:id',
  protectArtistRoutes,
  artistController.updateArtist,
);
router.delete('/:id', protectArtistRoutes, artistController.deleteArtist);

export {router as artistRouter};
