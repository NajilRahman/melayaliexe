import { Router } from 'express';
import {
  addLeadNote,
  createManualLead,
  deleteLead,
  exportLeadsCsv,
  listLeads,
  updateLead,
} from '../controllers/leadController';
import { requireAdmin } from '../middlewares/authMiddleware';

const router = Router();

router.use(requireAdmin);
router.get('/', listLeads);
router.get('/export/csv', exportLeadsCsv);
router.post('/', createManualLead);
router.patch('/:id', updateLead);
router.post('/:id/notes', addLeadNote);
router.delete('/:id', deleteLead);

export default router;
