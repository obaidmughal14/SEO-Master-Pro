import React, { useState } from 'react';
import { AuthButtonGroup } from '../ui';
import logoSvg from '@assets/images/logo.svg';

interface HeaderProps {
  onSignIn?: () => void;
  onGetStarted?: () => void;
  signInLoading?: boolean;
  getStartedLoading?: boolean;
  className?: string;
}

const LINKS = [
  ['Tools', '#tools'],
  ['How it works', '#how'],
  ['Pricing', '#pricing'],
  ['FAQ', '#faq'],
] as const;

const Header: React.FC<HeaderProps> = ({ onSignIn, onGetStarted, signInLoading = false, getStartedLoading = false, className = '' }) => {
  const [open, setOpen] = useState(false);
  return (
    <header className={`sticky top-0 z-50 border-b border-white/10 bg-[#070b14]/82 backdrop-blur-xl ${className}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5">
          <img src={logoSvg} alt="SEO Master Pro logo" className="h-10 w-10 shrink-0" />
          <span className="truncate font-display text-base font-bold text-white sm:text-lg">SEO Master <span className="text-gradient">Pro</span></span>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-white">{label}</a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <AuthButtonGroup onSignIn={onSignIn} onGetStarted={onGetStarted} signInLoading={signInLoading} getStartedLoading={getStartedLoading} className="hidden sm:flex" />
          <button className="rounded-xl p-2 text-slate-200 hover:bg-white/10 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="space-y-1 border-t border-white/10 px-4 py-4 lg:hidden">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 font-medium text-slate-200 hover:bg-white/10">{label}</a>
          ))}
          <div className="pt-3 sm:hidden">
            <AuthButtonGroup onSignIn={onSignIn} onGetStarted={onGetStarted} signInLoading={signInLoading} getStartedLoading={getStartedLoading} className="flex-col space-y-2" />
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
