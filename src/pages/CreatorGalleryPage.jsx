import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { creatorFormats } from '../data/siteData';
import { CtaBanner } from '../components/CtaBanner';
import { LightboxModal } from '../components/LightboxModal';
import {
  CINEMA_EASE,
  MaskLine,
  Reveal,
  LineDraw,
  AnimatedTabs,
} from '../components/MotionPrimitives';

const formatFilters = [
  'All Formats',
  'Podcast & Long-Form',
  'Reels & Shorts',
  'Founder Authority',
  'Brand Drops',
];

const creatorPlans = {
  single: {
    label: 'Single Studio Shoot Day',
    subtitle: 'Ideal for flagship shoots or batching vertical content in one session.',
    features: [
      'Cinema camera & gimbal crew',
      'Studio key + rim LED lighting',
      'Dual wireless lavs + boom audio',
      '6–10 edited & color-graded cuts',
    ],
  },
  retainer: {
    label: 'Monthly Creator Retainer',
    subtitle: 'Continuous production partner for founders, podcasters, and channels.',
    features: [
      'Hook scripting & visual direction',
      '2 shoot days per month',
      '12+ vertical reels + long-form masters',
      '48–72hr cut turnaround',
    ],
  },
};

export function CreatorGalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Formats');
  const [planMode, setPlanMode] = useState('retainer');
  const [activeLightbox, setActiveLightbox] = useState(null);

  const visibleFormats =
    selectedCategory === 'All Formats'
      ? creatorFormats
      : creatorFormats.filter((f) => f.category === selectedCategory);

  const plan = creatorPlans[planMode];

  return (
    <div className="pt-20">
      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">05</span>
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
            Content Creator Studio
          </span>
        </div>

        <h1 className="font-display mt-5 max-w-4xl text-4xl font-bold leading-[1.0] text-[#f4f6f5] sm:text-6xl lg:text-7xl">
          <MaskLine>Cinema craft for</MaskLine>
          <MaskLine delay={0.12} className="text-[#14f14c]">
            modern content creators.
          </MaskLine>
        </h1>

        <Reveal delay={0.18}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#a3aca7] sm:text-lg">
            Multi-cam podcasts, high-retention reels, and personal brand films built to hold attention.
          </p>
        </Reveal>

        <LineDraw className="mt-10" />
      </section>

      {/* Creator Formats */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="mb-10">
          <AnimatedTabs
            tabs={formatFilters}
            activeTab={selectedCategory}
            onChange={setSelectedCategory}
            layoutId="creator-filter-pill"
            ariaLabel="Filter creator formats"
          />
        </div>

        <motion.div layout className="grid gap-8 md:grid-cols-2">
          {visibleFormats.map((item) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: CINEMA_EASE }}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] transition-colors duration-300 hover:border-[#14f14c]/45"
            >
              <button
                type="button"
                onClick={() => setActiveLightbox({ ...item, tag: item.turnaround })}
                className="relative block aspect-[16/10] w-full overflow-hidden text-left cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0c] via-black/15 to-transparent" />
                <span className="font-mono-tech absolute left-5 top-5 rounded border border-white/15 bg-black/75 px-2.5 py-1 text-xs font-semibold text-[#f4f6f5]">
                  {item.number}
                </span>
              </button>

              <div className="flex items-end justify-between gap-4 p-6 sm:p-7">
                <div className="space-y-2">
                  <span className="font-mono-tech text-[11px] font-bold tracking-[0.18em] text-[#14f14c] uppercase">
                    {item.category} · {item.turnaround}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#f4f6f5]">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#9aa39e]">
                    {item.description}
                  </p>
                </div>

                <Link
                  to={`/contact?type=${encodeURIComponent('Content Creator / Podcast Shoot')}`}
                  aria-label={`Book ${item.title}`}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#b8c0bc] transition hover:border-[#14f14c] hover:text-[#14f14c]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* Creator Workflow Switcher */}
      <section className="border-t border-white/10 bg-[#070a08] py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal className="rounded-3xl border border-white/10 bg-[#0b0e0c] p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-7 md:flex-row md:items-center">
              <div>
                <span className="font-mono-tech text-xs font-bold tracking-[0.18em] text-[#14f14c] uppercase">
                  Creator Workflow
                </span>
                <h2 className="font-display mt-1.5 text-2xl font-bold text-[#f4f6f5] sm:text-3xl">
                  Pick your production cadence.
                </h2>
              </div>

              <div className="inline-flex rounded-lg border border-white/15 bg-black/50 p-1">
                {(['single', 'retainer']).map((mode) => {
                  const active = planMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPlanMode(mode)}
                      className={`relative rounded-md px-4 py-2 text-xs font-bold transition cursor-pointer ${
                        active ? 'text-[#050606]' : 'text-[#a3aca7] hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="creator-plan-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-md bg-[#14f14c]"
                        />
                      )}
                      <span className="relative z-10">
                        {mode === 'single' ? 'Single Shoot Day' : 'Monthly Retainer'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={planMode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: CINEMA_EASE }}
                className="mt-8 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center"
              >
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-bold text-[#f4f6f5]">
                    {plan.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#a3aca7]">
                    {plan.subtitle}
                  </p>
                  <Link
                    to="/contact?type=Content%20Creator%20%2F%20Podcast%20Shoot"
                    className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-5 py-3 text-xs font-bold tracking-[0.12em] text-[#050606] uppercase transition hover:bg-[#32ff65]"
                  >
                    Book Creator Shoot
                    <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                  </Link>
                </div>

                <ul className="space-y-3 rounded-2xl border border-white/10 bg-[#070a08] p-6">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-[#dce2df]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14f14c]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="Bring your point of view"
        title="Ready to elevate your creator presence?"
        buttonLabel="Start a creator shoot"
        to="/contact?type=Content%20Creator%20%2F%20Podcast%20Shoot"
      />

      <LightboxModal item={activeLightbox} onClose={() => setActiveLightbox(null)} />
    </div>
  );
}
