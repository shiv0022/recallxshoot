import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  actionLabel,
  actionTo,
  align = 'left',
}) {
  return (
    <div
      className={`flex flex-col justify-between gap-6 ${
        align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end'
      }`}
    >
      <div className={align === 'center' ? 'max-w-2xl space-y-3' : 'max-w-2xl space-y-3'}>
        <div
          className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
        >
          {number && (
            <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#14f14c]">
              {number}
            </span>
          )}
          {eyebrow && (
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
              {eyebrow}
            </span>
          )}
        </div>
        <h2 className="font-display text-3xl font-bold leading-[1.08] text-[#f4f6f5] sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="text-base leading-relaxed text-[#a3aca7] sm:text-lg">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#f4f6f5] uppercase transition-all duration-200 hover:border-[#14f14c] hover:bg-[#14f14c] hover:text-[#050606]"
        >
          {actionLabel}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
