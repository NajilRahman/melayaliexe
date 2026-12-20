import { Request, Response } from 'express';
import { z } from 'zod';
import { Lead, normalizeIndianPhone } from '../models/Lead';
import { MetaIntegration } from '../models/MetaIntegration';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';
import { notifyNewLead } from '../services/notificationService';
import { sendMetaCapiLeadEvent } from '../services/metaCapiService';
import { calculateResponseMinutes, formatIST } from '../utils/istTime';

const publicLeadSchema = z.object({
  name: z.string().min(2, 'Name is required').max(120),
  phone: z.string().min(7, 'Valid phone/WhatsApp is required').max(30),
  email: z.string().email().optional().or(z.literal('')),
  businessName: z.string().max(150).optional(),
  district: z.string().max(80).optional(),
  serviceInterest: z.string().max(150).optional(),
  estimatedBudget: z.string().max(80).optional(),
  message: z.string().max(2000).optional(),
  source: z
    .enum(['website_form', 'chaya_estimator', 'whatsapp_click', 'manual'])
    .optional(),
  estimatorBreakdown: z
    .object({
      packageTier: z.string().optional(),
      timeline: z.string().optional(),
      addOns: z.array(z.string()).optional(),
      estimatedRange: z.string().optional(),
    })
    .optional(),
});

export async function submitPublicLead(req: Request, res: Response): Promise<void> {
  const parsed = publicLeadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: parsed.error.errors[0]?.message || 'Invalid submission data',
    });
    return;
  }

  const normalizedPhone = normalizeIndianPhone(parsed.data.phone);
  const existing = normalizedPhone
    ? await Lead.findOne({ normalizedPhone }).sort({ createdAt: -1 })
    : null;

  const priority =
    parsed.data.source === 'chaya_estimator' ||
    (parsed.data.estimatedBudget && parsed.data.estimatedBudget.includes('25'))
      ? 'hot'
      : 'warm';

  const now = new Date();
  const lead = await Lead.create({
    ...parsed.data,
    email: parsed.data.email || undefined,
    normalizedPhone,
    source: parsed.data.source || 'website_form',
    priority,
    isDuplicate: Boolean(existing),
    duplicateOf: existing?._id,
    submittedAt: now,
    ingestedAt: now,
    tags: [
      parsed.data.district ? parsed.data.district : 'Kerala',
      parsed.data.source === 'chaya_estimator' ? 'Estimator' : 'Web Inquiry',
    ],
  });

  // Fire instant async notifications without blocking HTTP response
  void notifyNewLead(lead);

  res.status(201).json({
    success: true,
    message: 'Submitted! Malayali.exe team will reach out shortly.',
    leadId: lead._id,
    submittedAtIst: formatIST(lead.submittedAt),
  });
}

export async function listLeads(req: AuthenticatedRequest, res: Response): Promise<void> {
  const {
    status,
    source,
    district,
    formId,
    search,
    fromDate,
    toDate,
    page = '1',
    limit = '50',
  } = req.query as Record<string, string | undefined>;

  const filter: Record<string, unknown> = {};
  if (status && status !== 'all') filter.status = status;
  if (source && source !== 'all') filter.source = source;
  if (district && district !== 'all') filter.district = new RegExp(district, 'i');
  if (formId && formId !== 'all') filter['meta.formId'] = formId;

  if (fromDate || toDate) {
    const dateRange: Record<string, Date> = {};
    if (fromDate) dateRange.$gte = new Date(fromDate);
    if (toDate) {
      const end = new Date(toDate);
      end.setHours(23, 59, 59, 999);
      dateRange.$lte = end;
    }
    filter.submittedAt = dateRange;
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [
      { name: regex },
      { phone: regex },
      { email: regex },
      { businessName: regex },
      { district: regex },
      { serviceInterest: regex },
      { 'meta.formName': regex },
      { 'meta.campaignName': regex },
    ];
  }

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(200, Math.max(1, Number(limit) || 50));

  const [leads, total] = await Promise.all([
    Lead.find(filter)
      .sort({ submittedAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)
      .lean(),
    Lead.countDocuments(filter),
  ]);

  const enriched = leads.map((lead) => ({
    ...lead,
    submittedAtIst: formatIST(lead.submittedAt),
    ingestedAtIst: formatIST(lead.ingestedAt),
    firstContactedAtIst: formatIST(lead.firstContactedAt),
  }));

  res.json({
    success: true,
    leads: enriched,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    },
  });
}

export async function createManualLead(req: AuthenticatedRequest, res: Response): Promise<void> {
  const parsed = publicLeadSchema.safeParse({ ...req.body, source: 'manual' });
  if (!parsed.success) {
    res.status(400).json({ success: false, message: parsed.error.errors[0]?.message });
    return;
  }

  const normalizedPhone = normalizeIndianPhone(parsed.data.phone);
  const existing = normalizedPhone ? await Lead.findOne({ normalizedPhone }) : null;

  const lead = await Lead.create({
    ...parsed.data,
    email: parsed.data.email || undefined,
    normalizedPhone,
    source: 'manual',
    dealValueInr: Number(req.body.dealValueInr) || 0,
    isDuplicate: Boolean(existing),
    duplicateOf: existing?._id,
    submittedAt: req.body.submittedAt ? new Date(req.body.submittedAt) : new Date(),
    ingestedAt: new Date(),
  });

  res.status(201).json({ success: true, lead });
}

export async function updateLead(req: AuthenticatedRequest, res: Response): Promise<void> {
  const lead = await Lead.findById(req.params.id);
  if (!lead) {
    res.status(404).json({ success: false, message: 'Lead not found' });
    return;
  }

  const previousStatus = lead.status;
  const allowedFields = [
    'status',
    'priority',
    'dealValueInr',
    'district',
    'serviceInterest',
    'estimatedBudget',
    'followUpAt',
    'tags',
    'businessName',
  ] as const;

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      (lead as unknown as Record<string, unknown>)[field] = req.body[field];
    }
  }

  // Automatically record firstContactedAt & Speed-to-Lead when moving out of "new"
  if (
    previousStatus === 'new' &&
    lead.status !== 'new' &&
    !lead.firstContactedAt
  ) {
    lead.firstContactedAt = new Date();
    const mins = calculateResponseMinutes(lead.submittedAt, lead.firstContactedAt);
    if (mins !== null) lead.responseTimeMinutes = mins;
  }

  if (req.body.markContactedNow && !lead.firstContactedAt) {
    lead.firstContactedAt = new Date();
    const mins = calculateResponseMinutes(lead.submittedAt, lead.firstContactedAt);
    if (mins !== null) lead.responseTimeMinutes = mins;
    if (lead.status === 'new') lead.status = 'contacted';
  }

  await lead.save();

  // Optional automated CAPI feedback if requested
  let capiResult = null;
  if (req.body.syncCapi && (lead.status === 'proposal_sent' || lead.status === 'won')) {
    const integration = await MetaIntegration.findOne();
    capiResult = await sendMetaCapiLeadEvent(
      lead,
      lead.status === 'won' ? 'Purchase' : 'QualifiedLead',
      integration
    );
  }

  res.json({
    success: true,
    lead: {
      ...lead.toObject(),
      submittedAtIst: formatIST(lead.submittedAt),
      firstContactedAtIst: formatIST(lead.firstContactedAt),
    },
    capiResult,
  });
}

export async function addLeadNote(req: AuthenticatedRequest, res: Response): Promise<void> {
  const { text } = req.body as { text?: string };
  if (!text || !text.trim()) {
    res.status(400).json({ success: false, message: 'Note text is required' });
    return;
  }

  const lead = await Lead.findById(req.params.id);
  if (!lead) {
    res.status(404).json({ success: false, message: 'Lead not found' });
    return;
  }

  lead.notes.push({
    text: text.trim(),
    author: req.admin?.name || 'Admin',
    createdAt: new Date(),
  });
  await lead.save();

  res.json({ success: true, lead });
}

export async function deleteLead(req: AuthenticatedRequest, res: Response): Promise<void> {
  const deleted = await Lead.findByIdAndDelete(req.params.id);
  if (!deleted) {
    res.status(404).json({ success: false, message: 'Lead not found' });
    return;
  }
  res.json({ success: true, message: 'Lead deleted' });
}

export async function exportLeadsCsv(req: AuthenticatedRequest, res: Response): Promise<void> {
  const { status, source } = req.query as Record<string, string | undefined>;
  const filter: Record<string, unknown> = {};
  if (status && status !== 'all') filter.status = status;
  if (source && source !== 'all') filter.source = source;

  const leads = await Lead.find(filter).sort({ submittedAt: -1 }).lean();

  const headers = [
    'ID',
    'Name',
    'Phone',
    'Email',
    'Business',
    'District',
    'Service',
    'Budget',
    'Deal Value (INR)',
    'Source',
    'Status',
    'Submitted At (IST)',
    'Response Time (Min)',
    'Meta Form',
    'Meta Campaign',
    'Meta Ad',
  ];

  const escapeCsv = (val: unknown) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = leads.map((l) =>
    [
      l._id,
      l.name,
      l.phone,
      l.email || '',
      l.businessName || '',
      l.district || '',
      l.serviceInterest || '',
      l.estimatedBudget || '',
      l.dealValueInr || 0,
      l.source,
      l.status,
      formatIST(l.submittedAt),
      l.responseTimeMinutes ?? '',
      l.meta?.formName || '',
      l.meta?.campaignName || '',
      l.meta?.adName || '',
    ]
      .map(escapeCsv)
      .join(',')
  );

  const csv = [headers.join(','), ...rows].join('\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="malayali-exe-leads.csv"');
  res.send(csv);
}
