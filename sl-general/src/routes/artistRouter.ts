import * as artistController from 'src/controllers/artistController';
import {protectArtistRoutes} from 'src/middleware/authMiddleware';
import {upload} from 'src/middleware/multerMiddleware';
import {Router} from 'express';

const router = Router();
router.get('/', artistController.getArtists);
router.get('/:id', artistController.getArtist);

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
