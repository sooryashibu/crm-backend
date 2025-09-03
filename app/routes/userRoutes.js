import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { adminOnly } from '../middleware/roles.js';
import {
  createUser,
  listUsers,
  getUser,
  updateUser,
  deleteUser
} from '../controllers/userController.js';

const router = Router();

// Admin-only routes
router.use(authRequired);
router.use(adminOnly);

router.post('/', createUser);
router.get('/', listUsers);
router.get('/:id', getUser);
router.patch('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
