import * as artistController from 'src/controllers/artistController';
import {protectArtistRoutes} from 'src/middleware/authMiddleware';
import {Router} from 'express';

const router = Router();
// Public routes
router.get('/', artistController.getArtists);
router.get('/:id', artistController.getArtist);

// Protected routes (require authentication)
router.post('/', protectArtistRoutes, artistController.createArtist);
router.put('/:id', protectArtistRoutes, artistController.updateArtist);
router.delete('/:id', protectArtistRoutes, artistController.deleteArtist);

export {router as artistRouter};
