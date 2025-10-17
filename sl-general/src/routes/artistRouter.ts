import * as artistController from 'src/controllers/artistController';
import {Router} from 'express';

const router = Router();

router.get('/', artistController.getArtists);
router.get('/:id', artistController.getArtist);
router.post('/', artistController.createArtist);
router.put('/:id', artistController.updateArtist);
router.delete('/:id', artistController.deleteArtist);

export {router as artistRouter};
