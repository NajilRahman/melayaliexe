import { Router } from 'express';
import {
  backfillFormLeads,
  discoverMetaForms,
  dispatchCapiForLead,
  getMetaConfig,
  receiveMetaWebhook,
  saveMetaConfig,
  simulateMetaLead,
  verifyMetaWebhook,
} from '../controllers/metaController';
import { requireAdmin } from '../middlewares/authMiddleware';
import { verifyMetaSignature } from '../middlewares/metaSignatureMiddleware';

export const metaWebhookRouter = Router();
metaWebhookRouter.get('/', verifyMetaWebhook);
metaWebhookRouter.post('/', verifyMetaSignature, receiveMetaWebhook);

export const metaAdminRouter = Router();
metaAdminRouter.use(requireAdmin);
metaAdminRouter.get('/config', getMetaConfig);
metaAdminRouter.put('/config', saveMetaConfig);
metaAdminRouter.post('/forms/discover', discoverMetaForms);
metaAdminRouter.post('/forms/:formId/sync', backfillFormLeads);
metaAdminRouter.post('/simulate', simulateMetaLead);
metaAdminRouter.post('/capi/:leadId', dispatchCapiForLead);
