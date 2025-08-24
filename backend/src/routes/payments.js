import { Router } from 'express';
import { createPaymentIntent } from '../controllers/payments.js';
import { requireAuth } from '../middleware/auth.js';
const r = Router();
r.post('/intent', requireAuth, createPaymentIntent);
export default r;
