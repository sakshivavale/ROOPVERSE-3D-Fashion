import { Router } from 'express';
import {
  getProfile,
  updateProfile,
  deleteAccount,
  getSavedOutfits,
  saveOutfit,
  removeSavedOutfit,
} from '../controllers/userController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// All user storage routes require authentication
router.use(requireAuth);

router.get('/profile', getProfile);
router.patch('/profile', updateProfile);
router.delete('/profile', deleteAccount);

router.get('/outfits', getSavedOutfits);
router.post('/outfits', saveOutfit);
router.delete('/outfits/:outfitId', removeSavedOutfit);

export default router;
