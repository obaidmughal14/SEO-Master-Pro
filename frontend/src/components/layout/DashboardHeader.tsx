import React from 'react';
import { useNavigate } from 'react-router-dom';
import logoSvg from '@assets/images/logo.svg';

interface DashboardHeaderProps { onLogout?: () => void; className?: string; }

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onLogout, className = '' }) => {
  const navigate = useNavigate();
  return (
    <header className={`sticky top-0 z-40 border-b border-white/10 bg-[#070b14]/82 backdrop-blur-xl ${className}`}>
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate('/')} className="flex items-center gap-2.5 md:hidden" aria-label="SEO Master Pro home">
          <img src={logoSvg} alt="" className="h-9 w-9" />
          <span className="font-display font-bold text-white">SEO Master <span className="text-gradient">Pro</span></span>
        </button>
        <div className="hidden md:block">
          <p className="font-display text-lg font-bold text-white">Workspace</p>
          <p className="text-xs text-slate-400">Get found. Get followed. Get hired.</p>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1.5 text-xs font-semibold text-lime-300 sm:inline-flex">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime-400" /> Pro plan active
          </span>
          <button onClick={onLogout} className="btn-secondary px-4 py-2 text-sm">Log out</button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
