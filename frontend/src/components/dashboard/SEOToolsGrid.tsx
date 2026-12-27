import React from 'react';
import { cn } from '@utils/helpers';
import { useNavigate } from 'react-router-dom';

/* Dashboard tool launcher - Midnight Signal redesign by Obaid Mughal */

interface SEOTool {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  enabled: boolean;
  href?: string;
  accent: string;
}

const icon = (d: string) => (
  <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const TOOLS: SEOTool[] = [
  { id: 'linkedin-profile', name: 'Profile Radar', description: 'Scan your LinkedIn profile, get your SEO score and the exact fixes to raise it.', enabled: true, href: '/user/linkedin-tool', accent: 'bg-cyan-400/10 text-cyan-300 ring-cyan-400/30', icon: icon('M12 12h.01M12 3a9 9 0 109 9M12 7a5 5 0 105 5M12 12l5.5-5.5') },
  { id: 'linkedin-post-generator', name: 'Post Studio', description: 'Turn one topic into a hook-first LinkedIn post with keywords that rank.', enabled: true, href: '/user/linkedin-tool/posts', accent: 'bg-fuchsia-400/10 text-fuchsia-300 ring-fuchsia-400/30', icon: icon('M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z') },
  { id: 'scan-history', name: 'Scan History', description: 'Every audit saved in one place. Watch your score climb run after run.', enabled: true, href: '/user/linkedin-tool/history', accent: 'bg-lime-400/10 text-lime-300 ring-lime-400/30', icon: icon('M4 20V10M10 20V4M16 20v-7M2 20h20') },
  { id: 'saved-posts', name: 'Saved Posts', description: 'Your generated posts, ready to copy, edit and publish when it counts.', enabled: true, href: '/user/linkedin-tool/posts/saved', accent: 'bg-violet-400/10 text-violet-300 ring-violet-400/30', icon: icon('M6 3h12v18l-6-4-6 4V3z') },
  { id: 'google-maps', name: 'Local Radar', description: 'Google Maps and local search optimisation for businesses that serve a city.', enabled: true, href: '/user/tools/local-radar', accent: 'bg-cyan-400/10 text-cyan-300 ring-cyan-400/30', icon: icon('M12 21s-7-5.6-7-11a7 7 0 1114 0c0 5.4-7 11-7 11zM12 13a3 3 0 100-6 3 3 0 000 6z') },
  { id: 'youtube', name: 'Video Signal', description: 'YouTube channel and video SEO - titles, descriptions and discoverability.', enabled: true, href: '/user/tools/video-signal', accent: 'bg-cyan-400/10 text-cyan-300 ring-cyan-400/30', icon: icon('M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM10 9.5v5l4.5-2.5L10 9.5z') },
  { id: 'article', name: 'Article Engine', description: 'Blog and article SEO with keyword coverage and structure scoring.', enabled: true, href: '/user/tools/article-engine', accent: 'bg-cyan-400/10 text-cyan-300 ring-cyan-400/30', icon: icon('M7 3h7l5 5v13H7V3zM14 3v5h5M10 13h5M10 17h5') },
  { id: 'website', name: 'Site Audit', description: 'Full website optimisation - pages, keywords and technical health in one view.', enabled: true, href: '/user/tools/site-audit', accent: 'bg-cyan-400/10 text-cyan-300 ring-cyan-400/30', icon: icon('M12 21a9 9 0 110-18 9 9 0 010 18zM3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z') },
];

const SEOToolsGrid: React.FC<{ className?: string }> = ({ className = '' }) => {
  const navigate = useNavigate();
  return (
    <div className={cn('space-y-6 sm:space-y-8', className)}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="smp-chip">Your workspace</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Pick your <span className="text-gradient">next move</span></h2>
          <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">Scan, fix, post, repeat. Every tool here feeds the same goal - a profile that gets found.</p>
        </div>
        <button onClick={() => navigate('/user/linkedin-tool')} className="btn-primary px-5 py-3 text-sm">Run a new scan</button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
        {TOOLS.map((tool) => (
          <button
            key={tool.id}
            type="button"
            disabled={!tool.enabled}
            onClick={() => tool.enabled && tool.href && navigate(tool.href)}
            className={cn(
              'smp-glass group rounded-3xl p-5 text-left transition-all duration-200 sm:p-6',
              tool.enabled ? 'cursor-pointer hover:-translate-y-1 hover:ring-1 hover:ring-cyan-400/40' : 'cursor-not-allowed opacity-55'
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <span className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1', tool.accent)}>{tool.icon}</span>
              <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide', tool.enabled ? 'bg-lime-400/15 text-lime-300' : 'bg-white/10 text-slate-300')}>
                {tool.enabled ? 'Live' : 'Soon'}
              </span>
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-white">{tool.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{tool.description}</p>
            {tool.enabled && (
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300">
                Open tool
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SEOToolsGrid;
