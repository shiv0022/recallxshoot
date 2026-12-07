import React from 'react';

export function ShootixLogo({ className = '', showText = true }) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#14f14c]/40 bg-[#080b09] shadow-[0_0_20px_rgba(20,241,76,0.18)]">
        <svg
          viewBox="0 0 40 40"
          className="h-6 w-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M10 11L20 20L30 11"
            stroke="#14F14C"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 29L20 20L30 29"
            stroke="#14F14C"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="20" r="2.2" fill="#F4F6F5" />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-[0.16em] text-[#f4f6f5]">
            SHOOT<span className="text-[#14f14c]">IX</span>
          </span>
          <span className="font-mono-tech mt-0.5 text-[9px] tracking-[0.22em] text-[#8f9993] uppercase">
            Create · Edit · Grow
          </span>
        </div>
      )}
    </div>
  );
}
