import { Router } from 'express';
import {
  createRedirect,
  deleteLocation,
  deletePost,
  deleteProject,
  deleteRedirect,
  deleteService,
  getEstimatorConfig,
  getSiteSettings,
  listAllLocations,
  listAllPosts,
  listAllProjects,
  listAllServices,
  listRedirects,
  revalidateAll,
  runSeoAudit,
  updateEstimatorConfig,
  updateRedirect,
  updateSiteSettings,
  upsertLocation,
  upsertPost,
  upsertProject,
  upsertService,
} from '../controllers/cmsController';
import { uploadCmsImage } from '../controllers/uploadController';
import { requireAdmin } from '../middlewares/authMiddleware';

const router = Router();
router.use(requireAdmin);

router.get('/services', listAllServices);
router.post('/services', upsertService);
router.put('/services/:id', upsertService);
router.delete('/services/:id', deleteService);

router.get('/locations', listAllLocations);
router.post('/locations', upsertLocation);
router.put('/locations/:id', upsertLocation);
router.delete('/locations/:id', deleteLocation);

router.get('/projects', listAllProjects);
router.post('/projects', upsertProject);
router.put('/projects/:id', upsertProject);
router.delete('/projects/:id', deleteProject);

router.get('/posts', listAllPosts);
router.post('/posts', upsertPost);
router.put('/posts/:id', upsertPost);
router.delete('/posts/:id', deletePost);

router.get('/settings', getSiteSettings);
router.put('/settings', updateSiteSettings);

router.get('/estimator', getEstimatorConfig);
router.put('/estimator', updateEstimatorConfig);

router.get('/redirects', listRedirects);
router.post('/redirects', createRedirect);
router.put('/redirects/:id', updateRedirect);
router.delete('/redirects/:id', deleteRedirect);

router.post('/upload', uploadCmsImage);
router.post('/seo-audit', runSeoAudit);
router.post('/revalidate', revalidateAll);

export default router;
