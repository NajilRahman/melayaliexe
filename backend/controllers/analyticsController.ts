import { Request, Response } from 'express';
import { Lead } from '../models/Lead';
import { ServicePage } from '../models/ServicePage';
import { LocationPage } from '../models/LocationPage';
import { BlogPost } from '../models/BlogPost';
import { Project } from '../models/Project';
import { MetaIntegration } from '../models/MetaIntegration';
import { formatIST } from '../utils/istTime';

export async function getDashboardAnalytics(_req: Request, res: Response): Promise<void> {
  const now = new Date();
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);

  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(now.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const [
    totalLeads,
    todayLeads,
    newUncontacted,
    wonLeads,
    bySourceAgg,
    byStatusAgg,
    byDistrictAgg,
    responseAgg,
    recentLeads,
    publishedServices,
    publishedLocations,
    publishedPosts,
    publishedProjects,
    metaIntegration,
  ] = await Promise.all([
    Lead.countDocuments(),
    Lead.countDocuments({ submittedAt: { $gte: startOfToday } }),
    Lead.countDocuments({ status: 'new' }),
    Lead.find({ status: 'won' }).select('dealValueInr').lean(),
    Lead.aggregate([{ $group: { _id: '$source', count: { $sum: 1 } } }]),
    Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Lead.aggregate([
      { $match: { district: { $exists: true, $ne: '' } } },
      { $group: { _id: '$district', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 },
    ]),
    Lead.aggregate([
      { $match: { responseTimeMinutes: { $exists: true, $ne: null } } },
      { $group: { _id: null, avgMinutes: { $avg: '$responseTimeMinutes' } } },
    ]),
    Lead.find().sort({ submittedAt: -1 }).limit(6).lean(),
    ServicePage.countDocuments({ status: 'published' }),
    LocationPage.countDocuments({ status: 'published' }),
    BlogPost.countDocuments({ status: 'published' }),
    Project.countDocuments({ status: 'published' }),
    MetaIntegration.findOne().select('status lastWebhookAt subscribedForms').lean(),
  ]);

  const totalRevenueInr = wonLeads.reduce((sum, l) => sum + (l.dealValueInr || 0), 0);
  const avgResponseMinutes = responseAgg[0]?.avgMinutes
    ? Math.round(responseAgg[0].avgMinutes)
    : null;

  const metaLeadCount = bySourceAgg
    .filter((s) => s._id === 'meta_ig' || s._id === 'meta_fb')
    .reduce((sum, s) => sum + s.count, 0);

  res.json({
    success: true,
    summary: {
      totalLeads,
      todayLeads,
      newUncontacted,
      metaLeadCount,
      wonDealsCount: wonLeads.length,
      totalRevenueInr,
      avgResponseMinutes,
      cmsCounts: {
        services: publishedServices,
        locations: publishedLocations,
        posts: publishedPosts,
        projects: publishedProjects,
      },
      metaStatus: metaIntegration?.status || 'needs_setup',
      metaLastWebhookIst: formatIST(metaIntegration?.lastWebhookAt),
    },
    breakdowns: {
      bySource: bySourceAgg,
      byStatus: byStatusAgg,
      byDistrict: byDistrictAgg,
    },
    recentLeads: recentLeads.map((l) => ({
      ...l,
      submittedAtIst: formatIST(l.submittedAt),
    })),
  });
}
