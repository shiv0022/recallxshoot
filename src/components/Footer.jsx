import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ShootixLogo } from './Logo';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'Who We Are' },
  { to: '/services', label: 'What We Do' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/shoot-gallery', label: 'Shoot Gallery' },
  { to: '/creator-gallery', label: 'Content Creators' },
  { to: '/articles', label: 'Articles' },
  { to: '/contact', label: 'Contact Us' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050606]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 lg:flex-row lg:items-center">
          <div className="space-y-4">
            <Link to="/" aria-label="SHOOTIX home">
              <ShootixLogo />
            </Link>
            <p className="font-mono-tech text-xs tracking-[0.2em] text-[#7c8781] uppercase">
              Est. 2021 · New Delhi &amp; Pan-India Cinema Production
            </p>
          </div>

          <h2 className="font-display max-w-md text-2xl font-bold leading-snug text-[#f4f6f5] sm:text-3xl">
            Let&apos;s create something worth watching.
          </h2>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-md border border-white/20 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-[#f4f6f5] transition-all duration-200 hover:border-[#14f14c] hover:bg-[#14f14c] hover:text-[#050606]"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm text-[#9aa39e] transition-colors hover:text-[#14f14c]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="font-mono-tech text-xs text-[#6f7973]">
            &copy; {new Date().getFullYear()} SHOOTIX STUDIO · ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
}
