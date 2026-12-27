import React from 'react';
import { AuthButtonGroup } from '../ui';
import logoSvg from '@assets/images/logo.svg';

interface SimpleHeaderProps {
  onSignIn?: () => void;
  onGetStarted?: () => void;
  onLogoClick?: () => void;
  onDashboardClick?: () => void;
  isAuthenticated?: boolean;
  signInLoading?: boolean;
  getStartedLoading?: boolean;
  className?: string;
}

const SimpleHeader: React.FC<SimpleHeaderProps> = ({
  onSignIn, onGetStarted, onLogoClick, onDashboardClick,
  isAuthenticated = false, signInLoading = false, getStartedLoading = false, className = '',
}) => (
  <header className={`sticky top-0 z-50 border-b border-white/10 bg-[#070b14]/82 backdrop-blur-xl ${className}`}>
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
      <button onClick={onLogoClick} className="flex min-w-0 items-center gap-2.5" aria-label="Go to homepage">
        <img src={logoSvg} alt="SEO Master Pro logo" className="h-10 w-10 shrink-0" />
        <span className="truncate text-left leading-tight">
          <span className="block font-display text-base font-bold text-white sm:text-lg">SEO Master <span className="text-gradient">Pro</span></span>
          <span className="hidden text-[11px] uppercase tracking-[0.18em] text-slate-400 sm:block">by Obaid Mughal</span>
        </span>
      </button>
      <div className="shrink-0">
        {isAuthenticated ? (
          <button onClick={onDashboardClick} className="btn-primary px-4 py-2 text-sm">Go to dashboard</button>
        ) : (
          <AuthButtonGroup onSignIn={onSignIn} onGetStarted={onGetStarted} signInLoading={signInLoading} getStartedLoading={getStartedLoading} />
        )}
      </div>
    </div>
  </header>
);

export default SimpleHeader;
