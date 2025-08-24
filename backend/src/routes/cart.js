import { Router } from 'express';
import { getCart, addToCart, removeFromCart } from '../controllers/cart.js';
import { requireAuth } from '../middleware/auth.js';
const r = Router();
r.get('/', requireAuth, getCart);
r.post('/add', requireAuth, addToCart);
r.post('/remove', requireAuth, removeFromCart);
export default r;
