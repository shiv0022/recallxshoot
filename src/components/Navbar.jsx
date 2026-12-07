import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ShootixLogo } from './Logo';

const navLinks = [
  { to: '/about', label: 'Who We Are' },
  { to: '/services', label: 'What We Do' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/shoot-gallery', label: 'Shoot Gallery' },
  { to: '/creator-gallery', label: 'Content Creators' },
  { to: '/articles', label: 'Articles' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#050606]/90 backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#050606]/90 via-[#050606]/50 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" aria-label="SHOOTIX home" className="shrink-0">
          <ShootixLogo />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1.5 text-[13.5px] font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-[#f4f6f5]' : 'text-[#a3aca7] hover:text-[#f4f6f5]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#14f14c] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#14f14c] px-4 py-2.5 text-xs font-bold tracking-[0.1em] text-[#050606] uppercase transition-all duration-200 hover:bg-[#32ff65] hover:shadow-[0_0_24px_rgba(20,241,76,0.45)]"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#f4f6f5] transition hover:border-[#14f14c]/60 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#050606]/98 px-6 py-6 backdrop-blur-2xl lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded-lg px-3 py-3 text-base font-medium transition ${
                  isActive ? 'bg-[#14f14c]/12 text-[#14f14c]' : 'text-[#d1d7d3] hover:bg-white/5'
                }`
              }
            >
              Home
            </NavLink>
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base font-medium transition ${
                    isActive ? 'bg-[#14f14c]/12 text-[#14f14c]' : 'text-[#d1d7d3] hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-[#14f14c] px-5 py-3.5 text-sm font-bold tracking-wider text-[#050606] uppercase"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
