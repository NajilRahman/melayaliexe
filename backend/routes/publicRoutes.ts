import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  getHomePayload,
  getPublicLlmsData,
  getPublicLocationBySlug,
  getPublicLocations,
  getPublicPostBySlug,
  getPublicPosts,
  getPublicProjectBySlug,
  getPublicProjects,
  getPublicRedirects,
  getPublicEstimatorConfig,
  getPublicProcess,
  getPublicServiceBySlug,
  getPublicServices,
  getPublicStudio,
} from '../controllers/publicController';
import { submitPublicLead } from '../controllers/leadController';

const leadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many submissions. Please try again in a few minutes.' },
});

const router = Router();

router.get('/home', getHomePayload);
router.get('/services', getPublicServices);
router.get('/services/:slug', getPublicServiceBySlug);
router.get('/locations', getPublicLocations);
router.get('/locations/:city', getPublicLocationBySlug);
router.get('/projects', getPublicProjects);
router.get('/projects/:slug', getPublicProjectBySlug);
router.get('/posts', getPublicPosts);
router.get('/posts/:slug', getPublicPostBySlug);
router.get('/llms-data', getPublicLlmsData);
router.get('/redirects', getPublicRedirects);
router.get('/estimator', getPublicEstimatorConfig);
router.get('/process', getPublicProcess);
router.get('/studio', getPublicStudio);
router.post('/leads', leadLimiter, submitPublicLead);

export default router;
