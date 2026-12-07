import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Film } from 'lucide-react';
import { CINEMA_EASE } from './MotionPrimitives';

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

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.34, ease: CINEMA_EASE }}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0e0c] shadow-[0_25px_80px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:border-[#14f14c] hover:text-[#14f14c] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid md:grid-cols-[1.3fr_1fr]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black md:aspect-auto md:min-h-[380px]">
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pr-12">
                    <Film className="h-3.5 w-3.5 shrink-0 text-[#14f14c]" />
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
                    className="rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-[#b8c0bc] transition hover:border-white/35 hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
