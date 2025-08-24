import { Router } from 'express';
import { create, list } from '../controllers/products.js';
import { requireAuth } from '../middleware/auth.js';
const r = Router();
r.get('/', list);
r.post('/', requireAuth, create);
export default r;
