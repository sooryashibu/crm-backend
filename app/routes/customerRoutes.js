import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import {
  createCustomer,
  listCustomers,
  getCustomer,
  updateCustomer,
  deleteCustomer
} from '../controllers/customerController.js';

const router = Router();

// All routes require authentication
router.use(authRequired);

router.post('/', createCustomer);
router.get('/', listCustomers);
router.get('/:id', getCustomer);
router.patch('/:id', updateCustomer);
router.delete('/:id', deleteCustomer);

export default router;
