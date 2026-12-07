import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

export function CtaBanner({
  eyebrow = 'Your next frame starts here',
  title = "Have a story to tell? Let's make it unforgettable.",
  description = "Bring the brief, the idea, or just the first question.",
  buttonLabel = 'Start your project',
  to = '/contact',
}) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#070a08]">
      <div className="bg-diagonal-lines absolute inset-0 opacity-60" />
      <motion.div
        animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#14f14c]/12 blur-[110px]"
      />

      <Reveal className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:py-24">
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

        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
          <Link
            to={to}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-md bg-[#14f14c] px-7 py-4 text-xs font-bold tracking-[0.12em] text-[#050606] uppercase transition-all duration-200 hover:bg-[#32ff65] hover:shadow-[0_0_32px_rgba(20,241,76,0.4)]"
          >
            {buttonLabel}
            <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
          </Link>
        </motion.div>
      </Reveal>
    </section>
  );
}
