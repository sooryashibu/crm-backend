import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import {
  createCase,
  listCases,
  getCase,
  updateCase,
  deleteCase
} from '../controllers/caseController.js';

const router = Router();

// All routes require authentication
router.use(authRequired);

router.post('/', createCase);
router.get('/', listCases);
router.get('/:id', getCase);
router.patch('/:id', updateCase);
router.delete('/:id', deleteCase);

export default router;
