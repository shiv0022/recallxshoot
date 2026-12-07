import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight, Film } from 'lucide-react';

export function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0e0c] shadow-[0_25px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:border-[#14f14c] hover:text-[#14f14c]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-[1.35fr_1fr]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-black md:aspect-auto md:min-h-[420px]">
            <img
              src={item.image}
              alt={item.alt || item.title}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            {item.specs && (
              <div className="font-mono-tech absolute bottom-4 left-4 flex flex-wrap gap-2 text-[11px] text-[#d5dcd8]">
                {item.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded border border-white/15 bg-black/75 px-2.5 py-1 backdrop-blur-sm"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pr-12">
                <Film className="h-3.5 w-3.5 text-[#14f14c]" />
                <span className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#14f14c] uppercase">
                  {item.category} · {item.tag || 'VISUAL STUDY'}
                </span>
              </div>

              <h2 id="lightbox-title" className="font-display text-2xl font-bold text-[#f4f6f5] sm:text-3xl">
                {item.title}
              </h2>

              <p className="text-sm leading-relaxed text-[#a3aca7]">
                {item.description}
              </p>

              {item.deliverables && (
                <div className="border-t border-white/10 pt-4">
                  <div className="font-mono-tech mb-2 text-[11px] tracking-widest text-[#7c8781] uppercase">
                    Production Scope
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-[#d6ddd9]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              <Link
                to="/contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-5 py-2.5 text-xs font-bold tracking-wider text-[#050606] uppercase transition hover:bg-[#32ff65]"
              >
                Make a film together
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-[#b8c0bc] transition hover:border-white/35 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
