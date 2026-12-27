import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logoSvg from '@assets/images/logo.svg';

/* SEO Master Pro - new landing experience by Obaid Mughal.
   Get found. Get followed. Get hired. */

const Icon = ({ d, className = 'w-6 h-6' }: { d: string; className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const ICONS = {
  radar: 'M12 12h.01M12 3a9 9 0 109 9M12 7a5 5 0 105 5M12 12l5.5-5.5',
  spark: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  shield: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zM9 12l2 2 4-4',
  bolt: 'M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z',
  target: 'M12 21a9 9 0 110-18 9 9 0 010 18zM12 17a5 5 0 110-10 5 5 0 010 10zM12 13a1 1 0 110-2 1 1 0 010 2z',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5',
  check: 'M5 13l4 4L19 7',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  star: 'M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8L12 3z',
  users: 'M16 19a4 4 0 00-8 0M12 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM19 19a4 4 0 00-3-3.9M17.5 4.6a3.5 3.5 0 010 6.8',
  card: 'M3 8a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8zM3 10h18',
};

const TOOLS = [
  { icon: ICONS.radar, name: 'Profile Radar', tag: 'Live now', text: 'Drop in a LinkedIn profile and get a full visibility scan - headline, about, experience and skills, scored in seconds.' },
  { icon: ICONS.spark, name: 'AI Optimiser', tag: 'Live now', text: 'Keyword-rich rewrites for every section, tuned to your target role, city and industry. You approve, it polishes.' },
  { icon: ICONS.pen, name: 'Post Studio', tag: 'Live now', text: 'Turn one topic into a scroll-stopping LinkedIn post with a hook, body and keywords. Save it, schedule it, ship it.' },
  { icon: ICONS.target, name: 'Gap Finder', tag: 'Live now', text: 'See exactly which keywords and sections recruiters search for that your profile is missing - ranked by impact.' },
  { icon: ICONS.chart, name: 'Score History', tag: 'Live now', text: 'Every scan is saved. Watch your SEO score climb from first audit to final polish, run after run.' },
  { icon: ICONS.target, name: 'Local Radar', tag: 'Live now', text: 'Google Maps and local search scored check by check - profile, reviews, photos, services and the description that sells.' },
  { icon: ICONS.bolt, name: 'Video Signal', tag: 'Live now', text: 'YouTube titles, descriptions, tags and chapters tuned to rank in search and earn the click.' },
  { icon: ICONS.layers, name: 'Article Engine + Site Audit', tag: 'Live now', text: 'Keyword density, readability, headings, meta and structure for articles and any page - measured, not guessed.' },
];

const STEPS = [
  { n: '01', title: 'Connect or paste', text: 'Link your LinkedIn profile or paste your headline, about and experience. No password ever leaves your hands.' },
  { n: '02', title: 'Get your score', text: 'Four sub-scores - keywords, completeness, skill match and structure - roll into one clear SEO score out of 100.' },
  { n: '03', title: 'Apply the fixes', text: 'AI rewrites, recommended skills and a checklist tell you precisely what to change, in priority order.' },
  { n: '04', title: 'Post and grow', text: 'Generate posts that match your new positioning and keep the momentum going week after week.' },
];

const PLANS = [
  { name: 'Starter', price: '$9', blurb: 'For your first audit', features: ['50 credits', '5,000 AI words', '50 keywords tracked', 'Profile Radar scans'], hot: false },
  { name: 'Pro', price: '$29', blurb: 'For creators and job seekers', features: ['500 credits', '50,000 AI words', 'AI Optimiser + Post Studio', 'Score history and gap finder'], hot: true },
  { name: 'Agency', price: '$79', blurb: 'For teams and clients', features: ['2,000 credits', '250,000 AI words', '10 seats', 'Priority support'], hot: false },
];

const FAQS = [
  { q: 'What exactly does SEO Master Pro do?', a: 'It treats your LinkedIn profile like a landing page. It scans the profile, scores how discoverable it is, rewrites weak sections with the right keywords, and helps you publish posts that reinforce your positioning.' },
  { q: 'Do I need to share my LinkedIn password?', a: 'Never. You connect through LinkedIn sign-in or simply paste your profile text. Your password stays yours.' },
  { q: 'Who built this?', a: 'Obaid Mughal, as a University Final Year Project - a React and TypeScript frontend with a Django backend, Celery workers, PostgreSQL and Stripe payments.' },
  { q: 'Can I try it before paying?', a: 'Yes. Create an account, run your first scan on the Starter plan, and upgrade only when the score starts moving.' },
];

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const go = (path: string) => { setMenuOpen(false); navigate(path); };

  return (
    <div className="min-h-dvh text-slate-100 overflow-x-hidden">
      {/* ---------- Nav ---------- */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b14]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button onClick={() => go('/')} className="flex items-center gap-2.5" aria-label="SEO Master Pro home">
            <img src={logoSvg} alt="SEO Master Pro logo" className="h-10 w-10" />
            <span className="text-left leading-tight">
              <span className="block font-display text-base font-bold sm:text-lg">SEO Master <span className="text-gradient">Pro</span></span>
              <span className="hidden text-[11px] uppercase tracking-[0.18em] text-slate-400 sm:block">by Obaid Mughal</span>
            </span>
          </button>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
            <a href="#tools" className="hover:text-white">Tools</a>
            <a href="#how" className="hover:text-white">How it works</a>
            <a href="#score" className="hover:text-white">The score</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <div className="hidden items-center gap-3 sm:flex">
            <button onClick={() => go('/signin')} className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10">Sign in</button>
            <button onClick={() => go('/signup')} className="btn-primary px-4 py-2 text-sm">Get started <Icon d={ICONS.arrow} className="h-4 w-4" /></button>
          </div>
          <button className="rounded-xl p-2 text-slate-200 hover:bg-white/10 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <Icon d={menuOpen ? ICONS.close : ICONS.menu} className="h-6 w-6" />
          </button>
        </div>
        {menuOpen && (
          <nav className="space-y-1 border-t border-white/10 px-4 py-4 lg:hidden">
            {[['Tools', '#tools'], ['How it works', '#how'], ['The score', '#score'], ['Pricing', '#pricing'], ['FAQ', '#faq']].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-3 py-2.5 font-medium text-slate-200 hover:bg-white/10">{label}</a>
            ))}
            <div className="flex gap-3 pt-3">
              <button onClick={() => go('/signin')} className="btn-secondary flex-1">Sign in</button>
              <button onClick={() => go('/signup')} className="btn-primary flex-1">Get started</button>
            </div>
          </nav>
        )}
      </header>

      {/* ---------- Hero ---------- */}
      <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-in">
            <span className="smp-chip"><span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime-400" /> University Final Year Project - live and working</span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl xl:text-6xl">
              Get found.<br />Get followed.<br /><span className="text-gradient">Get hired.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Your LinkedIn profile is a landing page - SEO Master Pro makes it rank like one.
              Scan it, score it, rewrite it with AI, then publish posts that keep you visible.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => go('/signup')} className="btn-primary px-6 py-3.5 text-base">Scan my profile <Icon d={ICONS.radar} className="h-5 w-5" /></button>
              <button onClick={() => go('/user/dashboard')} className="btn-secondary px-6 py-3.5 text-base">Open the dashboard</button>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-center sm:text-left">
              {[['86/100', 'avg. score after fixes'], ['4', 'sub-scores per scan'], ['60s', 'from paste to plan']].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-2xl font-bold text-white">{v}</dd>
                  <dd className="mt-1 text-xs leading-snug text-slate-400">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Score panel */}
          <div className="relative animate-float-slow">
            <div className="smp-glass rounded-3xl p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={logoSvg} alt="" className="h-11 w-11" />
                  <div>
                    <p className="font-display font-bold">Obaid Mughal</p>
                    <p className="text-xs text-slate-400">SEO Specialist - Karachi</p>
                  </div>
                </div>
                <span className="smp-chip">Profile Radar</span>
              </div>
              <div className="mt-6 flex items-end gap-3">
                <span className="font-display text-6xl font-extrabold leading-none sm:text-7xl">86</span>
                <span className="pb-1.5 text-slate-400">/ 100 SEO score</span>
                <span className="mb-1.5 ml-auto rounded-full bg-lime-400/15 px-2.5 py-1 text-xs font-bold text-lime-300">+24 this month</span>
              </div>
              <div className="mt-6 space-y-4">
                {[['Keyword relevance', 82], ['Profile completeness', 90], ['Skill match', 84], ['Structure quality', 88]].map(([label, value]) => (
                  <div key={label as string}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="text-slate-300">{label}</span>
                      <span className="font-semibold text-white">{value}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full" style={{ width: `${value}%`, background: 'var(--smp-grad)' }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-2.5 text-sm sm:grid-cols-2">
                {['Headline carries target keywords', 'About section tells a clear story', 'Add a Featured section', 'Request two recommendations'].map((item, i) => (
                  <p key={item} className="flex items-start gap-2 text-slate-300">
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${i < 2 ? 'bg-lime-400/20 text-lime-300' : 'bg-white/10 text-slate-400'}`}>
                      <Icon d={ICONS.check} className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Tools ---------- */}
      <section id="tools" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="smp-chip">The toolkit</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold sm:text-4xl">Eight tools. One goal - <span className="text-gradient">visibility that compounds.</span></h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {TOOLS.map((tool) => (
            <article key={tool.name} className="smp-glass group rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/30">
                  <Icon d={tool.icon} />
                </span>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${tool.tag === 'Live now' ? 'bg-lime-400/15 text-lime-300' : 'bg-white/10 text-slate-300'}`}>{tool.tag}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">{tool.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{tool.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="smp-chip">How it works</p>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">From invisible to <span className="text-gradient">unmissable</span> in four moves</h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.n} className="smp-glass rounded-3xl p-6">
              <span className="font-display text-4xl font-extrabold text-gradient">{step.n}</span>
              <h3 className="mt-4 font-display text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.text}</p>
            </li>
          ))}
        </ol>
        <div id="score" className="smp-glass mt-6 grid scroll-mt-24 items-center gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl font-bold">A score you can actually act on</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              No vanity metrics. The score blends keyword relevance, completeness, skill match and structure -
              then hands you the exact rewrites and missing keywords to move each number.
            </p>
          </div>
          <button onClick={() => go('/user/linkedin-tool')} className="btn-primary w-full px-6 py-3.5 lg:w-auto">
            Try the optimiser <Icon d={ICONS.bolt} className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section id="pricing" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="smp-chip">Pricing</p>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Pay for momentum, <span className="text-gradient">not promises</span></h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PLANS.map((plan) => (
            <article key={plan.name} className={`rounded-3xl p-6 sm:p-7 ${plan.hot ? 'smp-glass shadow-glow ring-1 ring-cyan-400/50' : 'smp-glass'}`}>
              {plan.hot && <span className="smp-chip mb-4">Most popular</span>}
              <h3 className="font-display text-xl font-bold">{plan.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{plan.blurb}</p>
              <p className="mt-5"><span className="font-display text-5xl font-extrabold">{plan.price}</span><span className="text-slate-400"> / month</span></p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2.5"><Icon d={ICONS.check} className="mt-0.5 h-4 w-4 shrink-0 text-lime-300" />{f}</li>
                ))}
              </ul>
              <button onClick={() => go('/user/plans')} className={`${plan.hot ? 'btn-primary' : 'btn-secondary'} mt-7 w-full py-3`}>
                Choose {plan.name}
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- FAQ + author ---------- */}
      <section id="faq" className="mx-auto grid max-w-7xl scroll-mt-24 gap-6 px-4 py-14 sm:px-6 lg:grid-cols-5 lg:px-8 lg:py-20">
        <div className="lg:col-span-3">
          <p className="smp-chip">Questions</p>
          <h2 className="mt-4 font-display text-3xl font-bold">Before you ask</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((faq) => (
              <details key={faq.q} className="smp-glass group rounded-2xl px-5 py-4">
                <summary className="cursor-pointer list-none font-display font-semibold marker:hidden">{faq.q}</summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className="smp-glass h-fit rounded-3xl p-6 sm:p-7 lg:col-span-2">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-fuchsia-400/10 text-fuchsia-300 ring-1 ring-fuchsia-400/30">
            <Icon d={ICONS.users} />
          </span>
          <h3 className="mt-5 font-display text-2xl font-bold">Built by Obaid Mughal</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            SEO Master Pro is my University Final Year Project - designed, built and shipped end to end:
            React and TypeScript on the front, Django, Celery, PostgreSQL and Stripe behind it.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
            {['React', 'TypeScript', 'Django', 'Celery', 'PostgreSQL', 'Stripe'].map((s) => (
              <span key={s} className="rounded-full bg-white/10 px-3 py-1.5 text-slate-200">{s}</span>
            ))}
          </div>
          <button onClick={() => go('/signup')} className="btn-primary mt-6 w-full py-3">Start your first scan</button>
          <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
            <Icon d={ICONS.shield} className="h-4 w-4 text-lime-300" /> No LinkedIn password required - ever.
          </p>
        </aside>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-white/10 bg-black/25">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <img src={logoSvg} alt="" className="h-9 w-9" />
              <span className="font-display font-bold">SEO Master <span className="text-gradient">Pro</span></span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-slate-400">Get found. Get followed. Get hired. A Final Year Project by Obaid Mughal.</p>
          </div>
          <nav className="grid grid-cols-2 gap-2 text-sm text-slate-300">
            <a href="#tools" className="hover:text-white">Tools</a>
            <a href="#how" className="hover:text-white">How it works</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <button onClick={() => go('/signin')} className="text-left hover:text-white">Sign in</button>
            <button onClick={() => go('/signup')} className="text-left hover:text-white">Create account</button>
          </nav>
          <div className="text-sm text-slate-400">
            <p className="flex items-center gap-2"><Icon d={ICONS.star} className="h-4 w-4 text-lime-300" /> Karachi, Pakistan</p>
            <p className="mt-2">m.obaidmughal14@gmail.com</p>
            <p className="mt-2">github.com/obaidmughal14</p>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
          Copyright {new Date().getFullYear()} SEO Master Pro by Obaid Mughal. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
