import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@utils/helpers';
import logoSvg from '@assets/images/logo.svg';

interface SidebarProps { className?: string; }

const icon = (d: string) => (
  <svg className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

export const NAV_ICONS = {
  home: 'M3 11.5L12 4l9 7.5M5 10v10h5v-6h4v6h5V10',
  radar: 'M12 12h.01M12 3a9 9 0 109 9M12 7a5 5 0 105 5M12 12l5.5-5.5',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z',
  clock: 'M12 21a9 9 0 110-18 9 9 0 010 18zM12 7v5l3 2',
  card: 'M3 8a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8zM3 10h18',
  user: 'M16 19a4 4 0 00-8 0M12 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  users: 'M16 19a4 4 0 00-8 0M12 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM19 19a4 4 0 00-3-3.9M17.5 4.6a3.5 3.5 0 010 6.8',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5',
};

export function navItemsForRole(role: string | null) {
  if (role === 'admin' || role === 'superadmin' || role === 'super_admin') {
    return [
      { name: 'Overview', href: '/admin/dashboard', icon: icon(NAV_ICONS.grid) },
      { name: 'Plans', href: '/admin/plans', icon: icon(NAV_ICONS.layers) },
      { name: 'Users', href: '/admin/users', icon: icon(NAV_ICONS.users) },
      { name: 'Payments', href: '/admin/payments', icon: icon(NAV_ICONS.card) },
      { name: 'My profile', href: '/user/profile', icon: icon(NAV_ICONS.user) },
    ];
  }
  return [
    { name: 'Home', href: '/user/dashboard', icon: icon(NAV_ICONS.home) },
    { name: 'Profile Radar', href: '/user/linkedin-tool', icon: icon(NAV_ICONS.radar) },
    { name: 'Post Studio', href: '/user/linkedin-tool/posts', icon: icon(NAV_ICONS.pen) },
    { name: 'Scan history', href: '/user/linkedin-tool/history', icon: icon(NAV_ICONS.clock) },
    { name: 'Local Radar', href: '/user/tools/local-radar', icon: icon('M12 21s-7-5.6-7-11a7 7 0 1114 0c0 5.4-7 11-7 11zM12 13a3 3 0 100-6 3 3 0 000 6z') },
    { name: 'Video Signal', href: '/user/tools/video-signal', icon: icon('M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM10 9.5v5l4.5-2.5L10 9.5z') },
    { name: 'Article Engine', href: '/user/tools/article-engine', icon: icon('M7 3h7l5 5v13H7V3zM14 3v5h5M10 13h5M10 17h5') },
    { name: 'Site Audit', href: '/user/tools/site-audit', icon: icon('M12 21a9 9 0 110-18 9 9 0 010 18zM3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z') },
    { name: 'Subscription', href: '/user/plans', icon: icon(NAV_ICONS.card) },
    { name: 'My profile', href: '/user/profile', icon: icon(NAV_ICONS.user) },
  ];
}

const Sidebar: React.FC<SidebarProps> = ({ className = '' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem('smp_user_role');
  const items = navItemsForRole(role);

  return (
    <div className={cn('flex h-full flex-col border-r border-white/10 bg-[#0a101f]/90', className)}>
      <div className="p-5">
        <button onClick={() => navigate('/')} className="flex items-center gap-3 text-left" aria-label="SEO Master Pro home">
          <img src={logoSvg} alt="SEO Master Pro logo" className="h-11 w-11 shrink-0" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold text-white">SEO Master <span className="text-gradient">Pro</span></span>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-slate-400">by Obaid Mughal</span>
          </span>
        </button>
      </div>
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 pb-4" aria-label="Dashboard">
        {items.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <button
              key={item.href}
              onClick={() => navigate(item.href)}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex w-full items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all',
                isActive
                  ? 'bg-cyan-400/12 text-white ring-1 ring-cyan-400/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              )}
            >
              <span className={isActive ? 'text-cyan-300' : 'text-slate-400'}>{item.icon}</span>
              <span>{item.name}</span>
              {isActive && <span className="ml-auto h-2 w-2 rounded-full bg-lime-400" />}
            </button>
          );
        })}
      </nav>
      <div className="m-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="font-display text-sm font-bold text-white">Get found. Get hired.</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">Run a fresh scan after every profile edit and watch the score move.</p>
        <button onClick={() => navigate('/user/linkedin-tool')} className="btn-primary mt-3 w-full py-2 text-sm">New scan</button>
      </div>
    </div>
  );
};

export default Sidebar;
