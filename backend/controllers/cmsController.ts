import { Request, Response } from 'express';
import { ServicePage } from '../models/ServicePage';
import { LocationPage } from '../models/LocationPage';
import { Project } from '../models/Project';
import { BlogPost } from '../models/BlogPost';
import { RedirectRule } from '../models/RedirectRule';
import { SiteSettings } from '../models/SiteSettings';
import { EstimatorConfig } from '../models/EstimatorConfig';
import { ProcessStep } from '../models/ProcessStep';
import { triggerFrontendRevalidation } from '../services/revalidateService';
import { evaluateSeoAeoReadiness } from '../utils/seoChecker';

function stripMetaFields<T extends Record<string, unknown>>(body: T): Omit<T, '_id' | '__v' | 'createdAt' | 'updatedAt'> {
  if (!body || typeof body !== 'object') return {} as Omit<T, '_id' | '__v' | 'createdAt' | 'updatedAt'>;
  const { _id, __v, createdAt, updatedAt, ...clean } = body;
  void _id;
  void __v;
  void createdAt;
  void updatedAt;
  return clean;
}

// --- SERVICES ---
export async function listAllServices(_req: Request, res: Response): Promise<void> {
  const items = await ServicePage.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
  res.json({
    success: true,
    items: items.map((s) => ({ ...s, seoAudit: evaluateSeoAeoReadiness(s) })),
  });
}

export async function upsertService(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const payload = stripMetaFields(req.body);
  const item = id
    ? await ServicePage.findByIdAndUpdate(id, payload, { new: true, runValidators: true })
    : await ServicePage.create(payload);
  if (!item) {
    res.status(404).json({ success: false, message: 'Service not found' });
    return;
  }
  await triggerFrontendRevalidation(['/', `/services/${item.slug}`, '/llms.txt', '/sitemap.xml']);
  res.json({ success: true, item, seoAudit: evaluateSeoAeoReadiness(item) });
}

export async function deleteService(req: Request, res: Response): Promise<void> {
  await ServicePage.findByIdAndDelete(req.params.id);
  await triggerFrontendRevalidation(['/', '/llms.txt', '/sitemap.xml']);
  res.json({ success: true });
}

// --- KERALA LOCATIONS ---
export async function listAllLocations(_req: Request, res: Response): Promise<void> {
  const items = await LocationPage.find().sort({ city: 1 }).lean();
  res.json({
    success: true,
    items: items.map((l) => ({ ...l, seoAudit: evaluateSeoAeoReadiness(l) })),
  });
}

export async function upsertLocation(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const payload = stripMetaFields(req.body);
  const item = id
    ? await LocationPage.findByIdAndUpdate(id, payload, { new: true, runValidators: true })
    : await LocationPage.create(payload);
  if (!item) {
    res.status(404).json({ success: false, message: 'Location not found' });
    return;
  }
  await triggerFrontendRevalidation(['/', `/kerala/${item.slug}`, '/llms.txt', '/sitemap.xml']);
  res.json({ success: true, item, seoAudit: evaluateSeoAeoReadiness(item) });
}

export async function deleteLocation(req: Request, res: Response): Promise<void> {
  await LocationPage.findByIdAndDelete(req.params.id);
  await triggerFrontendRevalidation(['/', '/llms.txt', '/sitemap.xml']);
  res.json({ success: true });
}

// --- PROJECTS ---
export async function listAllProjects(_req: Request, res: Response): Promise<void> {
  const items = await Project.find().sort({ featured: -1, createdAt: -1 }).lean();
  res.json({ success: true, items });
}

export async function upsertProject(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const payload = stripMetaFields(req.body);
  const item = id
    ? await Project.findByIdAndUpdate(id, payload, { new: true, runValidators: true })
    : await Project.create(payload);
  if (!item) {
    res.status(404).json({ success: false, message: 'Project not found' });
    return;
  }
  await triggerFrontendRevalidation(['/', '/work', `/work/${item.slug}`]);
  res.json({ success: true, item });
}

export async function deleteProject(req: Request, res: Response): Promise<void> {
  await Project.findByIdAndDelete(req.params.id);
  await triggerFrontendRevalidation(['/', '/work']);
  res.json({ success: true });
}

// --- BLOG / AEO GUIDES ---
export async function listAllPosts(_req: Request, res: Response): Promise<void> {
  const items = await BlogPost.find().sort({ publishedAt: -1 }).lean();
  res.json({
    success: true,
    items: items.map((p) => ({ ...p, seoAudit: evaluateSeoAeoReadiness(p) })),
  });
}

export async function upsertPost(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const payload = stripMetaFields(req.body);
  const item = id
    ? await BlogPost.findByIdAndUpdate(id, payload, { new: true, runValidators: true })
    : await BlogPost.create(payload);
  if (!item) {
    res.status(404).json({ success: false, message: 'Post not found' });
    return;
  }
  await triggerFrontendRevalidation(['/', '/guides', `/guides/${item.slug}`, '/llms.txt', '/sitemap.xml']);
  res.json({ success: true, item, seoAudit: evaluateSeoAeoReadiness(item) });
}

export async function deletePost(req: Request, res: Response): Promise<void> {
  await BlogPost.findByIdAndDelete(req.params.id);
  await triggerFrontendRevalidation(['/guides', '/sitemap.xml']);
  res.json({ success: true });
}

// --- SITE SETTINGS ---
export async function getSiteSettings(_req: Request, res: Response): Promise<void> {
  let settings = await SiteSettings.findOne();
  if (!settings) {
    settings = await SiteSettings.create({});
  }
  res.json({ success: true, settings });
}

export async function updateSiteSettings(req: Request, res: Response): Promise<void> {
  const payload = stripMetaFields(req.body);
  const settings = await SiteSettings.findOneAndUpdate(
    {},
    { $set: payload },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );
  await triggerFrontendRevalidation([
    '/',
    '/work',
    '/services',
    '/studio',
    '/process',
    '/guides',
    '/contact',
    '/llms.txt',
    '/llms-full.txt',
  ]);
  res.json({ success: true, settings });
}

// --- PROCESS STEPS ---
export async function listAllProcessSteps(_req: Request, res: Response): Promise<void> {
  const items = await ProcessStep.find().sort({ displayOrder: 1, stepNumber: 1 }).lean();
  res.json({ success: true, items });
}

export async function upsertProcessStep(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const payload = stripMetaFields(req.body);
  const item = id
    ? await ProcessStep.findByIdAndUpdate(id, payload, { new: true, runValidators: true })
    : await ProcessStep.create(payload);
  if (!item) {
    res.status(404).json({ success: false, message: 'Process step not found' });
    return;
  }
  await triggerFrontendRevalidation(['/', '/process']);
  res.json({ success: true, item });
}

export async function deleteProcessStep(req: Request, res: Response): Promise<void> {
  await ProcessStep.findByIdAndDelete(req.params.id);
  await triggerFrontendRevalidation(['/', '/process']);
  res.json({ success: true });
}

// --- REDIRECTS ---
export async function listRedirects(_req: Request, res: Response): Promise<void> {
  const items = await RedirectRule.find().sort({ createdAt: -1 }).lean();
  res.json({ success: true, items });
}

export async function createRedirect(req: Request, res: Response): Promise<void> {
  const item = await RedirectRule.create(stripMetaFields(req.body));
  res.status(201).json({ success: true, item });
}

export async function updateRedirect(req: Request, res: Response): Promise<void> {
  const item = await RedirectRule.findByIdAndUpdate(req.params.id, stripMetaFields(req.body), {
    new: true,
    runValidators: true,
  });
  if (!item) {
    res.status(404).json({ success: false, message: 'Redirect rule not found' });
    return;
  }
  res.json({ success: true, item });
}

export async function deleteRedirect(req: Request, res: Response): Promise<void> {
  await RedirectRule.findByIdAndDelete(req.params.id);
  res.json({ success: true });
}

// --- ESTIMATOR CONFIG ---
export async function getEstimatorConfig(_req: Request, res: Response): Promise<void> {
  let config = await EstimatorConfig.findOne();
  if (!config) {
    config = await EstimatorConfig.create({});
  }
  res.json({ success: true, config });
}

export async function updateEstimatorConfig(req: Request, res: Response): Promise<void> {
  const payload = stripMetaFields(req.body);
  const config = await EstimatorConfig.findOneAndUpdate(
    {},
    { $set: payload },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );
  await triggerFrontendRevalidation(['/']);
  res.json({ success: true, config });
}

// --- SEO CHECKER & MANUAL REVALIDATE ---
export async function runSeoAudit(req: Request, res: Response): Promise<void> {
  res.json({ success: true, audit: evaluateSeoAeoReadiness(req.body || {}) });
}

export async function revalidateAll(_req: Request, res: Response): Promise<void> {
  const ok = await triggerFrontendRevalidation([
    '/',
    '/work',
    '/guides',
    '/contact',
    '/llms.txt',
    '/llms-full.txt',
    '/sitemap.xml',
  ]);
  res.json({
    success: true,
    revalidated: ok,
    message: ok
      ? 'Next.js public cache refreshed cleanly.'
      : 'Saved. Frontend revalidation endpoint was unreachable (normal if frontend is offline).',
  });
}
