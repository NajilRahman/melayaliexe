export interface SeoAuditInput {
  title?: string;
  metaTitle?: string;
  metaDescription?: string;
  answerFirstSummary?: string;
  body?: string;
  faqs?: Array<{ question?: string; answer?: string }>;
  keywords?: string[];
}

export interface SeoAuditResult {
  score: number;
  wordCount: number;
  checks: Array<{
    id: string;
    label: string;
    passed: boolean;
    hint: string;
  }>;
}

export function evaluateSeoAeoReadiness(input: SeoAuditInput): SeoAuditResult {
  const metaTitle = (input.metaTitle || input.title || '').trim();
  const metaDesc = (input.metaDescription || '').trim();
  const summary = (input.answerFirstSummary || '').trim();
  const bodyWords = (input.body || '').trim().split(/\s+/).filter(Boolean).length;
  const summaryWords = summary.split(/\s+/).filter(Boolean).length;
  const faqCount = (input.faqs || []).filter((f) => f.question?.trim() && f.answer?.trim()).length;
  const keywordCount = (input.keywords || []).filter((k) => k.trim()).length;

  const checks = [
    {
      id: 'meta_title',
      label: 'Meta Title Length (35–65 chars)',
      passed: metaTitle.length >= 35 && metaTitle.length <= 65,
      hint: `Current: ${metaTitle.length} chars`,
    },
    {
      id: 'meta_desc',
      label: 'Meta Description Length (90–160 chars)',
      passed: metaDesc.length >= 90 && metaDesc.length <= 160,
      hint: `Current: ${metaDesc.length} chars`,
    },
    {
      id: 'answer_first',
      label: 'AEO Answer-First Summary (25–75 words)',
      passed: summaryWords >= 25 && summaryWords <= 75,
      hint: `Current: ${summaryWords} words (ideal for AI Overviews & featured snippets)`,
    },
    {
      id: 'faqs',
      label: 'FAQPage Schema Coverage (3+ Q&As)',
      passed: faqCount >= 3,
      hint: `Current: ${faqCount} Q&A pairs`,
    },
    {
      id: 'depth',
      label: 'Anti-Thin Content Depth (180+ words)',
      passed: bodyWords >= 180,
      hint: `Current: ${bodyWords} words`,
    },
    {
      id: 'keywords',
      label: 'Kerala Target Keywords Defined (3+)',
      passed: keywordCount >= 3,
      hint: `Current: ${keywordCount} keywords`,
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  return { score, wordCount: bodyWords, checks };
}
