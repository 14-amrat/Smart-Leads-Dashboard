import express from 'express';
import {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
} from '../controllers/leadController';
import { protect, adminOnly } from '../middlewares/authMiddleware';

const router = express.Router();

// All routes are protected
router.use(protect);

router.route('/')
  .get(getLeads)
  .post(createLead);

router.route('/:id')
  .get(getLeadById)
  .put(updateLead)
  .delete(adminOnly, deleteLead); // Only admin can delete leads

export default router;
