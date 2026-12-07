import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, User, ArrowUpRight, Sparkles } from 'lucide-react';
import { CINEMA_EASE } from './MotionPrimitives';

export function ArticleModal({ article, onClose }) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.34, ease: CINEMA_EASE }}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0e0c] shadow-[0_25px_80px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0b0e0c]/95 px-6 py-4 backdrop-blur-md">
              <span className="font-mono-tech text-xs tracking-[0.18em] text-[#14f14c] uppercase">
                {article.category} · SHOOTIX JOURNAL
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#14f14c] hover:text-[#14f14c] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative h-64 w-full overflow-hidden sm:h-80">
              <img
                src={article.coverImage}
                alt={article.title}
                className="h-full w-full object-cover object-[center_25%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0c] via-black/35 to-transparent" />
            </div>

            <div className="space-y-6 px-6 pb-8 pt-2 sm:px-10">
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#9aa39e]">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-[#14f14c]" />
                  <strong className="font-medium text-[#f4f6f5]">{article.author}</strong> — {article.authorRole}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#14f14c]" />
                  {article.readTime}
                </span>
                <span className="font-mono-tech text-[#7c8781]">{article.date}</span>
              </div>

              <h2 id="article-modal-title" className="font-display text-2xl font-bold leading-tight text-[#f4f6f5] sm:text-4xl">
                {article.title}
              </h2>

              <p className="border-l-2 border-[#14f14c] pl-4 text-base italic leading-relaxed text-[#cfd6d2]">
                {article.excerpt}
              </p>

              <div className="space-y-4 text-[15px] leading-relaxed text-[#b2bbb6]">
                {article.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {article.takeaways && (
                <div className="rounded-xl border border-[#14f14c]/25 bg-[#14f14c]/[0.05] p-5">
                  <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#14f14c] uppercase">
                    <Sparkles className="h-4 w-4" />
                    Key Takeaways
                  </div>
                  <ul className="space-y-2 text-sm text-[#dce2df]">
                    {article.takeaways.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono-tech mt-0.5 text-xs text-[#14f14c]">0{idx + 1}</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <p className="font-display text-base font-semibold text-[#f4f6f5]">
                  Ready to produce your next film?
                </p>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-5 py-2.5 text-xs font-bold tracking-wider text-[#050606] uppercase transition hover:bg-[#32ff65]"
                >
                  Start a project
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
