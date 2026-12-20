import { Request, Response } from 'express';
import { ServicePage } from '../models/ServicePage';
import { LocationPage } from '../models/LocationPage';
import { Project } from '../models/Project';
import { BlogPost } from '../models/BlogPost';
import { SiteSettings } from '../models/SiteSettings';
import { RedirectRule } from '../models/RedirectRule';
import { EstimatorConfig } from '../models/EstimatorConfig';
import { ProcessStep } from '../models/ProcessStep';

export async function getHomePayload(_req: Request, res: Response): Promise<void> {
  const [settings, services, locations, projects, posts, estimatorConfig, processSteps] =
    await Promise.all([
      SiteSettings.findOne().lean(),
      ServicePage.find({ status: 'published' }).sort({ displayOrder: 1 }).lean(),
      LocationPage.find({ status: 'published' }).sort({ city: 1 }).lean(),
      Project.find({ status: 'published' }).sort({ featured: -1, createdAt: -1 }).lean(),
      BlogPost.find({ status: 'published' }).sort({ publishedAt: -1 }).limit(6).lean(),
      EstimatorConfig.findOne().lean(),
      ProcessStep.find({ status: 'published' }).sort({ displayOrder: 1, stepNumber: 1 }).lean(),
    ]);

  const packages = services.filter((s) => s.serviceType !== 'discipline');
  const disciplines = services.filter((s) => s.serviceType === 'discipline');

  res.json({
    success: true,
    settings,
    services: packages.length > 0 ? packages : services,
    packages,
    disciplines,
    locations,
    projects,
    posts,
    estimatorConfig,
    processSteps,
  });
}

export async function getPublicServices(req: Request, res: Response): Promise<void> {
  const typeFilter = req.query.type as string | undefined;
  const filter: Record<string, unknown> = { status: 'published' };
  if (typeFilter === 'package' || typeFilter === 'discipline') {
    filter.serviceType = typeFilter;
  }

  const [services, projects, settings] = await Promise.all([
    ServicePage.find(filter).sort({ displayOrder: 1 }).lean(),
    Project.find({ status: 'published' }).sort({ featured: -1 }).lean(),
    SiteSettings.findOne().lean(),
  ]);
  res.json({ success: true, services, projects, settings });
}

export async function getPublicServiceBySlug(req: Request, res: Response): Promise<void> {
  const service = await ServicePage.findOne({ slug: req.params.slug, status: 'published' }).lean();
  if (!service) {
    res.status(404).json({ success: false, message: 'Service not found' });
    return;
  }
  const [allServices, locations, settings, relatedProjects] = await Promise.all([
    ServicePage.find({ status: 'published' }).sort({ displayOrder: 1 }).lean(),
    LocationPage.find({ status: 'published' }).select('slug city district malayalamName').lean(),
    SiteSettings.findOne().lean(),
    service.relatedProjectSlugs && service.relatedProjectSlugs.length > 0
      ? Project.find({ slug: { $in: service.relatedProjectSlugs }, status: 'published' }).lean()
      : Project.find({ status: 'published' }).limit(2).lean(),
  ]);
  res.json({ success: true, service, allServices, locations, settings, relatedProjects });
}

export async function getPublicLocations(_req: Request, res: Response): Promise<void> {
  const locations = await LocationPage.find({ status: 'published' }).sort({ city: 1 }).lean();
  res.json({ success: true, locations });
}

export async function getPublicLocationBySlug(req: Request, res: Response): Promise<void> {
  const location = await LocationPage.findOne({
    slug: req.params.city,
    status: 'published',
  }).lean();
  if (!location) {
    res.status(404).json({ success: false, message: 'Location page not found' });
    return;
  }
  const [services, projects, allLocations, settings] = await Promise.all([
    ServicePage.find({ status: 'published', serviceType: 'package' }).sort({ displayOrder: 1 }).lean(),
    Project.find({ status: 'published' }).limit(4).lean(),
    LocationPage.find({ status: 'published' }).select('slug city district malayalamName').lean(),
    SiteSettings.findOne().lean(),
  ]);
  res.json({ success: true, location, services, projects, allLocations, settings });
}

export async function getPublicProjects(req: Request, res: Response): Promise<void> {
  const category = req.query.category as string | undefined;
  const filter: Record<string, unknown> = { status: 'published' };
  if (category && category !== 'All') {
    filter.category = category;
  }
  const [projects, settings] = await Promise.all([
    Project.find(filter).sort({ featured: -1, createdAt: -1 }).lean(),
    SiteSettings.findOne().lean(),
  ]);
  res.json({ success: true, projects, settings });
}

export async function getPublicProjectBySlug(req: Request, res: Response): Promise<void> {
  const project = await Project.findOne({ slug: req.params.slug, status: 'published' }).lean();
  if (!project) {
    res.status(404).json({ success: false, message: 'Project not found' });
    return;
  }
  const [relatedProjects, settings] = await Promise.all([
    Project.find({ slug: { $ne: project.slug }, status: 'published' })
      .sort({ featured: -1 })
      .limit(3)
      .lean(),
    SiteSettings.findOne().lean(),
  ]);
  res.json({ success: true, project, relatedProjects, settings });
}

export async function getPublicPosts(_req: Request, res: Response): Promise<void> {
  const posts = await BlogPost.find({ status: 'published' }).sort({ publishedAt: -1 }).lean();
  res.json({ success: true, posts });
}

export async function getPublicPostBySlug(req: Request, res: Response): Promise<void> {
  const post = await BlogPost.findOne({ slug: req.params.slug, status: 'published' }).lean();
  if (!post) {
    res.status(404).json({ success: false, message: 'Guide not found' });
    return;
  }
  const [relatedPosts, settings] = await Promise.all([
    BlogPost.find({ slug: { $ne: post.slug }, status: 'published' })
      .sort({ publishedAt: -1 })
      .limit(3)
      .lean(),
    SiteSettings.findOne().lean(),
  ]);
  res.json({ success: true, post, relatedPosts, settings });
}

export async function getPublicLlmsData(_req: Request, res: Response): Promise<void> {
  const [settings, services, locations, posts, projects] = await Promise.all([
    SiteSettings.findOne().lean(),
    ServicePage.find({ status: 'published' }).sort({ displayOrder: 1 }).lean(),
    LocationPage.find({ status: 'published' }).sort({ city: 1 }).lean(),
    BlogPost.find({ status: 'published' }).sort({ publishedAt: -1 }).lean(),
    Project.find({ status: 'published' }).sort({ featured: -1 }).lean(),
  ]);
  res.json({ success: true, settings, services, locations, posts, projects });
}

export async function getPublicRedirects(_req: Request, res: Response): Promise<void> {
  const redirects = await RedirectRule.find({ active: true }).lean();
  res.json({ success: true, redirects });
}

export async function getPublicEstimatorConfig(_req: Request, res: Response): Promise<void> {
  const config = await EstimatorConfig.findOne().lean();
  res.json({ success: true, config });
}

export async function getPublicProcess(_req: Request, res: Response): Promise<void> {
  const [settings, steps] = await Promise.all([
    SiteSettings.findOne().lean(),
    ProcessStep.find({ status: 'published' }).sort({ displayOrder: 1, stepNumber: 1 }).lean(),
  ]);
  res.json({ success: true, settings, steps });
}

export async function getPublicStudio(_req: Request, res: Response): Promise<void> {
  const settings = await SiteSettings.findOne().lean();
  res.json({ success: true, settings });
}
