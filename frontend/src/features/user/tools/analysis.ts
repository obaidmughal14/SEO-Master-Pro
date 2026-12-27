/* SEO Master Pro - transparent scoring engines by Obaid Mughal.
   Every score is computed deterministically from the user's own input:
   each check shows its weight, pass/fail state and the measured value,
   so a result can always be traced back to the evidence. No invented
   numbers, no hidden model - rule-based SEO checks, honestly labelled. */

export interface Check {
  label: string;
  ok: boolean;
  weight: number;
  detail: string;
  fix: string;
}

export interface ToolResult {
  score: number;
  grade: string;
  checks: Check[];
  metrics: { label: string; value: string }[];
  suggestions: string[];
  generatedTitle: string;
  generated: string;
}

export const words = (text: string) =>
  (text.toLowerCase().match(/[a-z0-9']+/g) ?? []);

export const countPhrase = (text: string, phrase: string) => {
  const hay = ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, ' ')} `;
  const needle = ` ${phrase.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
  if (!needle.trim()) return 0;
  let count = 0;
  let i = hay.indexOf(needle);
  while (i !== -1) {
    count += 1;
    i = hay.indexOf(needle, i + needle.length - 1);
  }
  return count;
};

const syllables = (word: string) => {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (w.length <= 3) return 1;
  return Math.max(1, (w.replace(/e$/, '').match(/[aeiouy]+/g) ?? []).length);
};

export const flesch = (text: string) => {
  const ws = words(text);
  const sentences = Math.max(1, (text.match(/[.!?]+/g) ?? []).length);
  if (!ws.length) return 0;
  const syl = ws.reduce((sum, w) => sum + syllables(w), 0);
  const score = 206.835 - 1.015 * (ws.length / sentences) - 84.6 * (syl / ws.length);
  return Math.max(0, Math.min(100, Math.round(score)));
};

const grade = (score: number) =>
  score >= 90 ? 'Excellent' : score >= 75 ? 'Strong' : score >= 55 ? 'Fair' : score >= 35 ? 'Weak' : 'Needs work';

const finish = (
  checks: Check[],
  metrics: ToolResult['metrics'],
  generatedTitle: string,
  generated: string
): ToolResult => {
  const total = checks.reduce((s, c) => s + c.weight, 0) || 1;
  const earned = checks.reduce((s, c) => s + (c.ok ? c.weight : 0), 0);
  const score = Math.round((earned / total) * 100);
  return {
    score,
    grade: grade(score),
    checks,
    metrics,
    suggestions: checks.filter((c) => !c.ok).map((c) => c.fix),
    generatedTitle,
    generated,
  };
};

const has = (text: string, phrase: string) =>
  phrase.trim() !== '' && countPhrase(text, phrase) > 0;

/* ---------------- Local Radar (Google Maps / local SEO) ---------------- */
export function analyseLocal(f: Record<string, string>): ToolResult {
  const services = f.services.split(',').map((s) => s.trim()).filter(Boolean);
  const reviews = Number(f.reviews) || 0;
  const rating = Number(f.rating) || 0;
  const photos = Number(f.photos) || 0;
  const descWords = words(f.description).length;
  const checks: Check[] = [
    { label: 'Business name carries category or city', weight: 12, ok: has(f.business, f.category) || has(f.business, f.city), detail: `"${f.business || '-'}"`, fix: `Work "${f.category || 'your category'}" or "${f.city || 'your city'}" into the business name where the real name allows it.` },
    { label: 'Description length 150-750 characters', weight: 14, ok: f.description.length >= 150 && f.description.length <= 750, detail: `${f.description.length} characters, ${descWords} words`, fix: 'Write a 150-750 character description: who you serve, where, and your top services.' },
    { label: 'Description mentions city + category', weight: 14, ok: has(f.description, f.city) && has(f.description, f.category), detail: `city ${has(f.description, f.city) ? 'yes' : 'no'}, category ${has(f.description, f.category) ? 'yes' : 'no'}`, fix: `Mention "${f.category} in ${f.city}" naturally in the first two lines.` },
    { label: 'At least 5 services listed', weight: 12, ok: services.length >= 5, detail: `${services.length} services`, fix: 'List at least 5 specific services - each one is a search entry point.' },
    { label: 'Phone number present', weight: 8, ok: f.phone.replace(/\D/g, '').length >= 10, detail: f.phone || 'missing', fix: 'Add a local phone number customers can tap to call.' },
    { label: 'Website uses https', weight: 8, ok: /^https:\/\//i.test(f.website.trim()), detail: f.website || 'missing', fix: 'Link an https website - it is a trust and ranking signal.' },
    { label: 'Opening hours filled in', weight: 8, ok: f.hours.trim().length >= 5, detail: f.hours || 'missing', fix: 'Add full opening hours, including weekends and holidays.' },
    { label: '10+ reviews at 4.2 stars or higher', weight: 14, ok: reviews >= 10 && rating >= 4.2, detail: `${reviews} reviews, ${rating || '-'} stars`, fix: 'Ask happy customers for reviews after every job - volume and rating both move local rank.' },
    { label: '10+ photos uploaded', weight: 10, ok: photos >= 10, detail: `${photos} photos`, fix: 'Upload 10+ real photos: front, inside, team and finished work.' },
  ];
  const generated =
    `${f.business || 'Your business'} is a trusted ${f.category || 'local service'} in ${f.city || 'your city'}` +
    `${services.length ? `, specialising in ${services.slice(0, 4).join(', ')}` : ''}. ` +
    `Local customers choose us for honest pricing, fast response and work that lasts. ` +
    `${f.hours ? `Open ${f.hours}. ` : ''}${f.phone ? `Call ${f.phone} today for a free quote.` : 'Message us today for a free quote.'}`;
  return finish(checks, [
    { label: 'Services', value: String(services.length) },
    { label: 'Reviews', value: String(reviews) },
    { label: 'Rating', value: rating ? `${rating} / 5` : '-' },
    { label: 'Photos', value: String(photos) },
  ], 'Optimised Google Business description', generated);
}

/* ---------------- Video Signal (YouTube SEO) ---------------- */
export function analyseVideo(f: Record<string, string>): ToolResult {
  const tags = f.tags.split(',').map((s) => s.trim()).filter(Boolean);
  const hashtags = (f.description.match(/#\w+/g) ?? []).length;
  const chapters = (f.description.match(/\b\d{1,2}:\d{2}\b/g) ?? []).length;
  const kwAt = f.title.toLowerCase().indexOf(f.keyword.toLowerCase());
  const checks: Check[] = [
    { label: 'Keyword in the first half of the title', weight: 18, ok: kwAt >= 0 && kwAt <= Math.max(10, f.title.length / 2), detail: kwAt >= 0 ? `starts at character ${kwAt + 1}` : 'keyword missing from title', fix: `Lead the title with "${f.keyword}" - front-loaded keywords earn more clicks and rank.` },
    { label: 'Title length 40-70 characters', weight: 12, ok: f.title.length >= 40 && f.title.length <= 70, detail: `${f.title.length} characters`, fix: 'Aim for 40-70 characters so the title never truncates in search.' },
    { label: 'Title has a hook (number, bracket or question)', weight: 10, ok: /\d|\[|\]|\(|\)|\?/.test(f.title), detail: f.title || '-', fix: 'Add a number, bracketed promise or question - proven click drivers.' },
    { label: 'Description 200+ characters', weight: 12, ok: f.description.length >= 200, detail: `${f.description.length} characters`, fix: 'Write 200+ characters: summary, value, links and chapters.' },
    { label: 'Keyword in first 100 description characters', weight: 14, ok: has(f.description.slice(0, 100), f.keyword), detail: f.description.slice(0, 60) || '-', fix: `Open the description with "${f.keyword}" in the first sentence.` },
    { label: '8-15 tags', weight: 10, ok: tags.length >= 8 && tags.length <= 15, detail: `${tags.length} tags`, fix: 'Use 8-15 tags: exact keyword, variations and topic tags.' },
    { label: 'Exact keyword is a tag', weight: 8, ok: tags.some((t) => t.toLowerCase() === f.keyword.toLowerCase()), detail: tags.slice(0, 3).join(', ') || 'no tags', fix: `Add "${f.keyword}" itself as the first tag.` },
    { label: 'Chapters with timestamps', weight: 8, ok: chapters >= 3, detail: `${chapters} timestamps`, fix: 'Add 3+ chapter timestamps - they win extra search real estate.' },
    { label: 'Call to action present', weight: 8, ok: /subscribe|comment|watch|download|link|follow/i.test(f.description), detail: 'CTA words scanned', fix: 'Tell viewers the next step: subscribe, comment or watch next.' },
  ];
  const cap = f.keyword.replace(/\b\w/g, (c) => c.toUpperCase());
  const generated = [
    `${cap}: 7 Fixes That Actually Work (2026)`,
    `I Tried ${cap} for 30 Days - Honest Results`,
    `${cap} Explained in 10 Minutes [Full Guide]`,
    '',
    `${f.keyword} - everything you need in one video. We cover the exact steps, common mistakes and the checklist at the end.`,
    '',
    '00:00 Intro',
    '01:20 The core idea',
    '04:10 Step by step',
    '08:30 Checklist and recap',
    '',
    `Subscribe for weekly ${f.keyword} breakdowns and tell me your biggest question in the comments.`,
  ].join('\n');
  return finish(checks, [
    { label: 'Title length', value: `${f.title.length} chars` },
    { label: 'Tags', value: String(tags.length) },
    { label: 'Hashtags', value: String(hashtags) },
    { label: 'Chapters', value: String(chapters) },
  ], 'Optimised title options + description', generated);
}

/* ---------------- Article Engine ---------------- */
export function analyseArticle(f: Record<string, string>): ToolResult {
  const ws = words(f.content);
  const hits = countPhrase(f.content, f.keyword);
  const density = ws.length ? (hits * Math.max(1, words(f.keyword).length) * 100) / ws.length : 0;
  const headings = (f.content.match(/^#{1,3}\s+.+$/gm) ?? []).length;
  const paragraphs = f.content.split(/\n\s*\n/).filter((p) => p.trim().length > 40).length;
  const links = (f.content.match(/https?:\/\/\S+/g) ?? []).length;
  const read = flesch(f.content);
  const first100 = ws.slice(0, 100).join(' ');
  const checks: Check[] = [
    { label: 'Keyword in the title', weight: 14, ok: has(f.title, f.keyword), detail: f.title || '-', fix: `Put "${f.keyword}" in the title, ideally near the front.` },
    { label: 'Title length 40-65 characters', weight: 8, ok: f.title.length >= 40 && f.title.length <= 65, detail: `${f.title.length} characters`, fix: 'Keep titles at 40-65 characters to avoid truncation in Google.' },
    { label: 'Keyword in first 100 words', weight: 12, ok: has(first100, f.keyword), detail: `${hits} total mentions`, fix: 'Introduce the keyword in the opening paragraph.' },
    { label: 'Keyword density 0.8-2.0%', weight: 14, ok: density >= 0.8 && density <= 2.0, detail: `${density.toFixed(2)}% (${hits} mentions / ${ws.length} words)`, fix: density < 0.8 ? 'Use the keyword and natural variations more often.' : 'Ease off - over-optimisation reads as spam to Google and humans.' },
    { label: '800+ words of substance', weight: 12, ok: ws.length >= 800, detail: `${ws.length} words`, fix: 'Expand toward 800+ words with examples, steps and answers.' },
    { label: 'Subheadings structure the piece', weight: 10, ok: headings >= 3, detail: `${headings} markdown headings`, fix: 'Break the article with 3+ subheadings (##) that carry related keywords.' },
    { label: 'Readable paragraphs', weight: 8, ok: paragraphs >= 5, detail: `${paragraphs} paragraphs`, fix: 'Short paragraphs win mobile readers - aim for 5+ tight blocks.' },
    { label: 'Reading ease 60+', weight: 12, ok: read >= 60, detail: `Flesch score ${read}`, fix: 'Shorter sentences and simpler words lift reading ease above 60.' },
    { label: 'Links out to sources', weight: 10, ok: links >= 2, detail: `${links} links`, fix: 'Link 2+ trusted sources - citations build topical trust.' },
  ];
  const firstSentences = f.content.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).slice(0, 2).join(' ');
  const generated = `${f.keyword.replace(/\b\w/g, (c) => c.toUpperCase())}: ${firstSentences}`.slice(0, 158).trim();
  return finish(checks, [
    { label: 'Words', value: String(ws.length) },
    { label: 'Density', value: `${density.toFixed(2)}%` },
    { label: 'Reading ease', value: String(read) },
    { label: 'Headings', value: String(headings) },
  ], 'Meta description draft (158 chars)', generated);
}

/* ---------------- Site Audit ---------------- */
export function analyseSite(f: Record<string, string>): ToolResult {
  const ws = words(f.content);
  const hits = countPhrase(f.content, f.keyword);
  const density = ws.length ? (hits * Math.max(1, words(f.keyword).length) * 100) / ws.length : 0;
  const h1s = (f.content.match(/<h1[\s>]/gi) ?? []).length;
  const h2s = (f.content.match(/<h2[\s>]/gi) ?? []).length;
  const imgs = (f.content.match(/<img[\s>]/gi) ?? []).length;
  const alts = (f.content.match(/<img[^>]+alt="[^"]+"/gi) ?? []).length;
  const links = (f.content.match(/href="https?:\/\/[^"]+"/gi) ?? []).length;
  let slug = '';
  try { slug = new URL(f.url).pathname; } catch { slug = f.url; }
  const checks: Check[] = [
    { label: 'Served over https', weight: 12, ok: /^https:\/\//i.test(f.url.trim()), detail: f.url || '-', fix: 'Install an SSL certificate - https is a confirmed ranking signal.' },
    { label: 'Keyword in the URL slug', weight: 10, ok: has(slug.replace(/[-_/]/g, ' '), f.keyword), detail: slug || '-', fix: `Use a short slug containing "${f.keyword}".` },
    { label: 'Title tag 40-65 chars with keyword', weight: 16, ok: f.title.length >= 40 && f.title.length <= 65 && has(f.title, f.keyword), detail: `${f.title.length} chars`, fix: 'One clear title: keyword first, benefit second, 40-65 characters.' },
    { label: 'Meta description 120-160 chars', weight: 14, ok: f.meta.length >= 120 && f.meta.length <= 160, detail: `${f.meta.length} chars`, fix: 'Write a 120-160 character meta description with the keyword and a reason to click.' },
    { label: 'Exactly one H1', weight: 12, ok: h1s === 1, detail: `${h1s} H1 tags found in pasted HTML`, fix: 'One H1 per page, carrying the main keyword.' },
    { label: 'H2 structure present', weight: 8, ok: h2s >= 2, detail: `${h2s} H2 tags`, fix: 'Organise sections under 2+ descriptive H2 headings.' },
    { label: '300+ words of page content', weight: 10, ok: ws.length >= 300, detail: `${ws.length} words pasted`, fix: 'Thin pages rarely rank - build toward 300+ useful words.' },
    { label: 'Keyword density 0.8-2.0%', weight: 10, ok: density >= 0.8 && density <= 2.0, detail: `${density.toFixed(2)}%`, fix: 'Tune keyword use into the 0.8-2.0% band, naturally.' },
    { label: 'Images carry alt text', weight: 8, ok: imgs === 0 || alts === imgs, detail: imgs ? `${alts}/${imgs} images with alt` : 'no images in paste', fix: 'Give every image descriptive alt text with relevant keywords.' },
  ];
  const cap = f.keyword.replace(/\b\w/g, (c) => c.toUpperCase());
  const generated = [
    `Title: ${cap} - Practical Guide, Tips and Examples`,
    `Meta: Learn ${f.keyword} step by step with clear examples, a ready checklist and mistakes to avoid. Start ranking higher today.`,
    `H1: ${cap}`,
    `Slug: /${f.keyword.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/`,
  ].join('\n');
  return finish(checks, [
    { label: 'Words', value: String(ws.length) },
    { label: 'Density', value: `${density.toFixed(2)}%` },
    { label: 'Links', value: String(links) },
    { label: 'Images', value: imgs ? `${alts}/${imgs} alt` : '0' },
  ], 'Optimised title, meta, H1 and slug', generated);
}
