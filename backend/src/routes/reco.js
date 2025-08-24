import { Router } from 'express';
import { userReco } from '../controllers/reco.js';
import { requireAuth } from '../middleware/auth.js';
const r = Router();
r.get('/me', requireAuth, userReco);
export default r;
