import { Router } from 'express';
import { register, login, me } from '../controllers/authController.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected
router.get('/me', authRequired, me);

export default router;
