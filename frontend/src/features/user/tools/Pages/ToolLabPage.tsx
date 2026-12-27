import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@components/layout/DashboardLayout';
import { clearTokens } from '@utils/tokenStorage';
import { analyseArticle, analyseLocal, analyseSite, analyseVideo, type ToolResult } from '../analysis';

/* Tool Lab - the four new SEO Master Pro tools by Obaid Mughal.
   Local Radar, Video Signal, Article Engine and Site Audit.
   Scores are computed live from your input with visible checks. */

export type ToolId = 'local-radar' | 'video-signal' | 'article-engine' | 'site-audit';

interface Field { key: string; label: string; placeholder: string; area?: boolean; rows?: number; }
interface ToolDef {
  id: ToolId;
  name: string;
  tagline: string;
  icon: string;
  fields: Field[];
  sample: Record<string, string>;
  run: (f: Record<string, string>) => ToolResult;
}

const TOOLS: Record<ToolId, ToolDef> = {
  'local-radar': {
    id: 'local-radar', name: 'Local Radar', tagline: 'Google Maps and local search, scored check by check.',
    icon: 'M12 21s-7-5.6-7-11a7 7 0 1114 0c0 5.4-7 11-7 11zM12 13a3 3 0 100-6 3 3 0 000 6z',
    fields: [
      { key: 'business', label: 'Business name', placeholder: 'Karachi SEO Studio' },
      { key: 'category', label: 'Main category', placeholder: 'SEO agency' },
      { key: 'city', label: 'City', placeholder: 'Karachi' },
      { key: 'services', label: 'Services (comma separated)', placeholder: 'Local SEO, Google Business setup, Reviews, Web design, Content' },
      { key: 'description', label: 'Business description', placeholder: 'Tell customers who you serve and why...', area: true, rows: 4 },
      { key: 'phone', label: 'Phone', placeholder: '+92 320 2414 825' },
      { key: 'website', label: 'Website', placeholder: 'https://example.com' },
      { key: 'hours', label: 'Opening hours', placeholder: 'Mon-Sat 9am-9pm' },
      { key: 'reviews', label: 'Review count', placeholder: '42' },
      { key: 'rating', label: 'Average rating (1-5)', placeholder: '4.8' },
      { key: 'photos', label: 'Photo count', placeholder: '18' },
    ],
    sample: {
      business: 'Karachi SEO Studio', category: 'SEO agency', city: 'Karachi',
      services: 'Local SEO, Google Business setup, Review management, Web design, Content writing',
      description: 'Karachi SEO Studio is an SEO agency in Karachi helping local businesses get found on Google Maps and search. We handle local SEO, Google Business profiles, reviews and fast websites for shops, clinics and services across Karachi.',
      phone: '+92 320 2414 825', website: 'https://obaidmughal14.github.io', hours: 'Mon-Sat 9am-9pm',
      reviews: '42', rating: '4.8', photos: '18',
    },
    run: analyseLocal,
  },
  'video-signal': {
    id: 'video-signal', name: 'Video Signal', tagline: 'YouTube title, description and tags - tuned to rank and get clicked.',
    icon: 'M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM10 9.5v5l4.5-2.5L10 9.5z',
    fields: [
      { key: 'keyword', label: 'Target keyword', placeholder: 'linkedin profile optimisation' },
      { key: 'title', label: 'Video title', placeholder: 'LinkedIn Profile Optimisation: 7 Fixes That Work (2026)' },
      { key: 'description', label: 'Description', placeholder: 'Open with the keyword, add chapters and a call to action...', area: true, rows: 7 },
      { key: 'tags', label: 'Tags (comma separated)', placeholder: 'linkedin profile optimisation, linkedin seo, personal branding' },
    ],
    sample: {
      keyword: 'linkedin profile optimisation',
      title: 'LinkedIn Profile Optimisation: 7 Fixes That Work (2026)',
      description: 'LinkedIn profile optimisation made simple - the exact headline, about and skills fixes that get you found by recruiters.\n\n00:00 Intro\n01:20 Headline fixes\n04:10 About section\n08:30 Checklist\n\nSubscribe for weekly LinkedIn growth breakdowns and comment your biggest profile question below.',
      tags: 'linkedin profile optimisation, linkedin seo, linkedin headline, personal branding, linkedin tips, profile optimisation, get hired, linkedin growth, seo master pro',
    },
    run: analyseVideo,
  },
  'article-engine': {
    id: 'article-engine', name: 'Article Engine', tagline: 'Keyword density, readability and structure - measured, not guessed.',
    icon: 'M7 3h7l5 5v13H7V3zM14 3v5h5M10 13h5M10 17h5',
    fields: [
      { key: 'keyword', label: 'Target keyword', placeholder: 'local seo checklist' },
      { key: 'title', label: 'Article title', placeholder: 'Local SEO Checklist: 12 Steps to Rank on Google Maps' },
      { key: 'content', label: 'Article content (markdown headings with ##)', placeholder: 'Paste the full article here...', area: true, rows: 10 },
    ],
    sample: {
      keyword: 'local seo checklist',
      title: 'Local SEO Checklist: 12 Steps to Rank on Google Maps',
      content: '',
    },
    run: analyseArticle,
  },
  'site-audit': {
    id: 'site-audit', name: 'Site Audit', tagline: 'Title, meta, headings and keyword health for any page.',
    icon: 'M12 21a9 9 0 110-18 9 9 0 010 18zM3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z',
    fields: [
      { key: 'url', label: 'Page URL', placeholder: 'https://example.com/local-seo-checklist/' },
      { key: 'keyword', label: 'Target keyword', placeholder: 'local seo checklist' },
      { key: 'title', label: 'Title tag', placeholder: 'Local SEO Checklist - Rank Higher on Google Maps' },
      { key: 'meta', label: 'Meta description', placeholder: '120-160 characters with the keyword and a reason to click...', area: true, rows: 3 },
      { key: 'content', label: 'Page HTML or visible text', placeholder: 'Paste the page HTML (best) or its visible text...', area: true, rows: 8 },
    ],
    sample: {
      url: 'https://example.com/local-seo-checklist/',
      keyword: 'local seo checklist',
      title: 'Local SEO Checklist - Rank Higher on Google Maps',
      meta: 'Use this local seo checklist to rank higher on Google Maps: profile, reviews, photos, services and on-page fixes, step by step.',
      content: '',
    },
    run: analyseSite,
  },
};

const sampleArticle = `A local seo checklist keeps your business visible where it matters most: the map results your customers actually tap. This local seo checklist walks through every step in plain language.

## Start with your Google Business profile

Claim your profile and complete every field. Add your real category, services, hours and photos. A complete profile earns more calls than a half-empty one, every single week.

## Reviews are your local ranking fuel

Ask happy customers for reviews right after the job. Reply to every review with thanks and a keyword-rich line about the service you delivered.

## Keep your details identical everywhere

Your name, address and phone number must match across your website, maps listing and directories. Inconsistent details confuse Google and cost you rank.

## Publish helpful local content

Write short posts that answer local questions. Each post is another door into your business from search.

## Measure and repeat

Check calls, direction requests and search views each month. This local seo checklist works because it is a loop, not a one-time task. Sources: https://developers.google.com/search and https://support.google.com/business explain the basics in depth.

Follow this local seo checklist monthly and your local seo checklist results will compound: more views, more calls and more customers from the neighbourhoods you serve.`;

const sampleHtml = `<html><head><title>Local SEO Checklist</title></head><body>
<h1>Local SEO Checklist</h1>
<p>A local seo checklist helps your business rank on Google Maps and local search. This local seo checklist covers your profile, reviews, photos and on-page signals in one practical pass.</p>
<h2>Profile basics</h2>
<p>Complete every field, choose the right category and list your services clearly so nearby customers can find and call you fast.</p>
<img src="shop.jpg" alt="Local seo checklist example shop front in Karachi">
<h2>Reviews and photos</h2>
<p>Fresh reviews and real photos build trust. Ask every happy customer, reply to each review and upload new photos every month.</p>
<a href="https://developers.google.com/search">Google Search Central</a>
<p>Work through this local seo checklist monthly, measure calls and direction requests, and keep improving the pages that bring local customers.</p>
</body></html>`;

TOOLS['article-engine'].sample.content = sampleArticle.repeat(3);
TOOLS['site-audit'].sample.content = sampleHtml;

const ToolLabPage: React.FC<{ toolId: ToolId }> = ({ toolId }) => {
  const tool = TOOLS[toolId];
  const navigate = useNavigate();
  const [values, setValues] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ToolResult | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => { setValues({}); setResult(null); setCopied(false); }, [toolId]);
  const filled = useMemo(() => tool.fields.filter((f) => (values[f.key] ?? '').trim()).length, [values, tool]);

  const set = (key: string, value: string) => setValues((v) => ({ ...v, [key]: value }));
  const loadSample = () => { setValues(tool.sample); setResult(tool.run(tool.sample)); };
  const analyse = () => {
    const full: Record<string, string> = {};
    tool.fields.forEach((f) => { full[f.key] = values[f.key] ?? ''; });
    setResult(tool.run(full));
    setCopied(false);
  };
  const copyGenerated = async () => {
    if (!result) return;
    try { await navigator.clipboard.writeText(result.generated); setCopied(true); } catch { setCopied(false); }
  };

  return (
    <DashboardLayout onLogout={() => { clearTokens(); navigate('/'); }}>
      <div className="mx-auto max-w-6xl">
        <p className="smp-chip">Tool Lab - new</p>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/30">
              <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={tool.icon} /></svg>
            </span>
            <div>
              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{tool.name}</h1>
              <p className="mt-1 max-w-xl text-sm text-slate-300 sm:text-base">{tool.tagline}</p>
            </div>
          </div>
          <button onClick={loadSample} className="btn-secondary px-4 py-2.5 text-sm">Load sample data</button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="smp-glass rounded-3xl p-5 sm:p-6" aria-label={`${tool.name} inputs`}>
            <div className="space-y-4">
              {tool.fields.map((field) => (
                <div key={field.key}>
                  <label htmlFor={`${tool.id}-${field.key}`} className="mb-1.5 block text-sm font-medium text-slate-300">{field.label}</label>
                  {field.area ? (
                    <textarea
                      id={`${tool.id}-${field.key}`} rows={field.rows ?? 4}
                      value={values[field.key] ?? ''} placeholder={field.placeholder}
                      onChange={(e) => set(field.key, e.target.value)}
                      className="w-full rounded-xl px-3.5 py-2.5"
                    />
                  ) : (
                    <input
                      id={`${tool.id}-${field.key}`} type="text"
                      value={values[field.key] ?? ''} placeholder={field.placeholder}
                      onChange={(e) => set(field.key, e.target.value)}
                      className="w-full rounded-xl px-3.5 py-2.5"
                    />
                  )}
                </div>
              ))}
            </div>
            <button onClick={analyse} className="btn-primary mt-6 w-full py-3.5 text-base">
              Analyse now ({filled}/{tool.fields.length} fields filled)
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-slate-400">
              Transparent scoring: every check shows its weight and the measured value from your input.
              Rule-based SEO checks, honestly labelled - no invented numbers.
            </p>
          </section>

          <section className="smp-glass rounded-3xl p-5 sm:p-6" aria-label={`${tool.name} results`} aria-live="polite">
            {!result ? (
              <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-slate-400 ring-1 ring-white/10">
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 20V10M10 20V4M16 20v-7M2 20h20" /></svg>
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-white">Your score will land here</h2>
                <p className="mt-1.5 max-w-sm text-sm text-slate-400">Fill the form - or load the sample - and hit Analyse. You get a score, every check behind it, and ready-to-use optimised copy.</p>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-end gap-3">
                  <span className="font-display text-6xl font-extrabold leading-none text-white">{result.score}</span>
                  <span className="pb-1 text-slate-400">/ 100</span>
                  <span className="mb-1 ml-auto rounded-full bg-lime-400/15 px-3 py-1 text-sm font-bold text-lime-300">{result.grade}</span>
                </div>
                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${result.score}%`, background: 'var(--smp-grad)' }} />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {result.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl bg-white/5 p-3 text-center ring-1 ring-white/10">
                      <p className="font-display text-lg font-bold text-white">{m.value}</p>
                      <p className="text-[11px] uppercase tracking-wide text-slate-400">{m.label}</p>
                    </div>
                  ))}
                </div>
                <ul className="mt-6 space-y-2.5">
                  {result.checks.map((check) => (
                    <li key={check.label} className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${check.ok ? 'bg-lime-400/20 text-lime-300' : 'bg-red-400/15 text-red-300'}`}>
                        {check.ok ? 'OK' : '!'}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-white">{check.label} <span className="font-normal text-slate-400">({check.weight} pts)</span></span>
                        <span className="block truncate text-xs text-slate-400" title={check.detail}>{check.detail}</span>
                        {!check.ok && <span className="mt-1 block text-xs leading-relaxed text-amber-200">{check.fix}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl bg-cyan-400/8 p-4 ring-1 ring-cyan-400/25">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-white">{result.generatedTitle}</h3>
                    <button onClick={copyGenerated} className="btn-secondary px-3 py-1.5 text-xs">{copied ? 'Copied' : 'Copy'}</button>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-slate-200">{result.generated}</pre>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ToolLabPage;
