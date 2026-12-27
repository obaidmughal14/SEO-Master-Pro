import React from 'react';
import logoSvg from '@assets/images/logo.svg';

interface FooterProps { className?: string; }

const Footer: React.FC<FooterProps> = ({ className = '' }) => (
  <footer className={`border-t border-white/10 bg-black/25 ${className}`}>
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
      <div className="flex items-center gap-2.5">
        <img src={logoSvg} alt="" className="h-8 w-8" />
        <span className="text-sm text-slate-300">
          Copyright {new Date().getFullYear()} SEO Master Pro by <strong className="text-white">Obaid Mughal</strong>. All rights reserved.
        </span>
      </div>
      <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
        <a href="#privacy" className="hover:text-white">Privacy</a>
        <a href="#terms" className="hover:text-white">Terms</a>
        <a href="mailto:m.obaidmughal14@gmail.com" className="hover:text-white">Contact</a>
      </nav>
    </div>
  </footer>
);

export default Footer;
