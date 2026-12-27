import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar, { navItemsForRole } from './Sidebar';
import DashboardHeader from './DashboardHeader';
import { cn } from '@utils/helpers';

interface DashboardLayoutProps {
  children: React.ReactNode;
  onLogout?: () => void;
  className?: string;
}

/* Responsive shell: full sidebar on tablet/desktop, bottom nav on phones. */
const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, onLogout, className = '' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem('smp_user_role');
  const items = navItemsForRole(role).slice(0, 5);

  return (
    <div className={cn('flex min-h-dvh', className)}>
      <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 md:block">
        <Sidebar />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader onLogout={onLogout} />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 pb-28 sm:px-6 sm:py-7 md:pb-10 lg:px-8">
          {children}
        </main>
      </div>
      {/* Phone bottom navigation */}
      <nav
        aria-label="Dashboard"
        className="fixed inset-x-3 bottom-3 z-50 flex items-stretch justify-between gap-1 rounded-2xl border border-white/12 bg-[#0a101f]/92 p-1.5 shadow-2xl backdrop-blur-xl md:hidden"
        style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}
      >
        {items.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <button
              key={item.href}
              onClick={() => navigate(item.href)}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex flex-1 flex-col items-center gap-1 rounded-xl px-1 py-2 text-[10px] font-semibold leading-none transition-colors',
                isActive ? 'bg-cyan-400/15 text-white' : 'text-slate-400'
              )}
            >
              <span className={isActive ? 'text-cyan-300' : ''}>{item.icon}</span>
              <span className="max-w-full truncate">{item.name.replace('Profile ', '').replace('Scan ', '')}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default DashboardLayout;
