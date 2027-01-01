import { Router } from 'express';
import {
  getCart,
  addToCart,
  removeFromCart,
} from '../controllers/cartController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', getCart);
router.post('/items', addToCart);
router.delete('/items/:itemId', removeFromCart);

export default router;
