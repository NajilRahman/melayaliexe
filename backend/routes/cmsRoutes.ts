import { NextFunction, Request, RequestHandler, Response, Router } from 'express';
import {
  createRedirect,
  deleteLocation,
  deletePost,
  deleteProcessStep,
  deleteProject,
  deleteRedirect,
  deleteService,
  getEstimatorConfig,
  getSiteSettings,
  listAllLocations,
  listAllPosts,
  listAllProcessSteps,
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
  upsertProcessStep,
  upsertProject,
  upsertService,
} from '../controllers/cmsController';
import { uploadCmsImage } from '../controllers/uploadController';
import { requireAdmin } from '../middlewares/authMiddleware';

function safe(fn: (req: Request, res: Response) => Promise<void>): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res)).catch(next);
  };
}

const router = Router();
router.use(requireAdmin);

router.get('/services', safe(listAllServices));
router.post('/services', safe(upsertService));
router.put('/services/:id', safe(upsertService));
router.delete('/services/:id', safe(deleteService));

router.get('/locations', safe(listAllLocations));
router.post('/locations', safe(upsertLocation));
router.put('/locations/:id', safe(upsertLocation));
router.delete('/locations/:id', safe(deleteLocation));

router.get('/projects', safe(listAllProjects));
router.post('/projects', safe(upsertProject));
router.put('/projects/:id', safe(upsertProject));
router.delete('/projects/:id', safe(deleteProject));

router.get('/posts', safe(listAllPosts));
router.post('/posts', safe(upsertPost));
router.put('/posts/:id', safe(upsertPost));
router.delete('/posts/:id', safe(deletePost));

router.get('/settings', safe(getSiteSettings));
router.put('/settings', safe(updateSiteSettings));

router.get('/estimator', safe(getEstimatorConfig));
router.put('/estimator', safe(updateEstimatorConfig));

router.get('/process', safe(listAllProcessSteps));
router.post('/process', safe(upsertProcessStep));
router.put('/process/:id', safe(upsertProcessStep));
router.delete('/process/:id', safe(deleteProcessStep));

router.get('/redirects', safe(listRedirects));
router.post('/redirects', safe(createRedirect));
router.put('/redirects/:id', safe(updateRedirect));
router.delete('/redirects/:id', safe(deleteRedirect));

router.post('/upload', uploadCmsImage);
router.post('/seo-audit', safe(runSeoAudit));
router.post('/revalidate', safe(revalidateAll));

export default router;
