import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { adminOnly } from '../middleware/roles.js';
import {
  createRole,
  listRoles,
  getRole,
  updateRole,
  deleteRole
} from '../controllers/roleController.js';

const router = Router();

// Admin-only routes
router.use(authRequired);
router.use(adminOnly);

router.post('/', createRole);
router.get('/', listRoles);
router.get('/:id', getRole);
router.patch('/:id', updateRole);
router.delete('/:id', deleteRole);

export default router;
