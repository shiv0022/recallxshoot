import React from 'react';

export function MarqueeTicker({ items }) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#080b09] py-4 select-none">
      <div className="animate-shootix-marquee flex items-center gap-10 whitespace-nowrap">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#d5dcd8] uppercase sm:text-sm">
              {label}
            </span>
            <span className="font-display text-base font-extrabold text-[#14f14c]">
              X
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
