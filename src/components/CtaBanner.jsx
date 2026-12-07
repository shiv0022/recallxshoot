import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function CtaBanner({
  eyebrow = '07 · Your next frame starts here',
  title = "Have a story to tell? Let's make it unforgettable.",
  description = "Bring the brief, the big idea, or just the first question. We'll shape the next steps together.",
  buttonLabel = 'Start your project',
  to = '/contact',
}) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#070a08]">
      <div className="bg-diagonal-lines absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#14f14c]/10 blur-[110px]" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:py-24">
        <div className="max-w-2xl space-y-4">
          <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl font-bold leading-[1.05] text-[#f4f6f5] sm:text-5xl">
            {title}
          </h2>
          {description && (
            <p className="max-w-xl text-base leading-relaxed text-[#a3aca7]">
              {description}
            </p>
          )}
        </div>

        <Link
          to={to}
          className="inline-flex shrink-0 items-center gap-2.5 rounded-md bg-[#14f14c] px-7 py-4 text-xs font-bold tracking-[0.12em] text-[#050606] uppercase transition-all duration-200 hover:bg-[#32ff65] hover:shadow-[0_0_32px_rgba(20,241,76,0.4)]"
        >
          {buttonLabel}
          <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
        </Link>
      </div>
    </section>
  );
}
