import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Mic,
  Clapperboard,
  Zap,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';
import { creatorFormats, creatorDisciplines } from '../data/siteData';
import { CtaBanner } from '../components/CtaBanner';
import { LightboxModal } from '../components/LightboxModal';

const formatFilters = [
  'All Formats',
  'Podcast & Long-Form',
  'Reels & Shorts Engine',
  'Founder Authority',
  'Fashion & Music Visuals',
];

const creatorPlans = {
  single: {
    label: 'Single Studio Shoot Day',
    subtitle: 'Ideal for flagship campaigns, launch episodes, or monthly reel batching.',
    features: [
      'Half-day or full-day cinema camera & gimbal crew',
      'Studio lighting setup (key + rim LED tube mood)',
      'Dual wireless lavaliers + broadcast boom mic',
      '6 to 10 color-graded & sound-designed edits',
      '72-hour fast-track delivery ready for publishing',
    ],
  },
  retainer: {
    label: 'Monthly Creator Retainer',
    subtitle: 'Full creative partner workflow for founders, influencers, and media channels.',
    features: [
      'Monthly hook ideation, script outlines & trend pacing',
      '2 dedicated studio or on-location shoot days per month',
      '12–16 high-retention vertical reels + 2 long-form YouTube/Podcast masters',
      'Custom motion captions, thumbnail stills & DaVinci DI look',
      'Direct collaboration with Abhishek Mishra & SHOOTIX post team',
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

        <h1 className="font-display mt-5 max-w-5xl text-4xl font-bold leading-[1.0] text-[#f4f6f5] sm:text-6xl lg:text-7xl">
          Cinema craft for <span className="text-[#14f14c]">modern content creators.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a3aca7] sm:text-lg">
          Built for founders, podcasters, educators, and digital talent who want unmistakably premium visuals — combining multi-cam cinema setups, crisp audio, and retention-driven editing.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/contact?type=Content%20Creator%20%2F%20Podcast%20Shoot"
            className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#050606] uppercase transition hover:bg-[#32ff65]"
          >
            Book a Creator Shoot
            <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
          </Link>
          <a
            href="#creator-formats"
            className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/[0.03] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#f4f6f5] uppercase transition hover:border-[#14f14c] hover:text-[#14f14c]"
          >
            Explore Formats
          </a>
        </div>
        <div className="mt-12 h-px w-full bg-white/10" />
      </section>

      {/* Creator Production Formats */}
      <section id="creator-formats" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#14f14c] uppercase">
              Creator Production Formats
            </span>
            <h2 className="font-display text-3xl font-bold text-[#f4f6f5] sm:text-4xl">
              Choose the engine behind your channel.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {formatFilters.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#14f14c] text-[#050606]'
                      : 'border border-white/12 bg-white/[0.03] text-[#a3aca7] hover:text-[#f4f6f5]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {visibleFormats.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] transition-all duration-300 hover:border-[#14f14c]/45"
            >
              <button
                type="button"
                onClick={() =>
                  setActiveLightbox({
                    ...item,
                    tag: 'CREATOR PRODUCTION',
                    specs: [item.turnaround, '4K CINEMA', 'SOUND MASTERED'],
                  })
                }
                className="relative block aspect-[16/10] w-full overflow-hidden text-left cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0c] via-black/20 to-transparent" />
                <div className="absolute left-5 top-5 flex items-center gap-2">
                  <span className="font-mono-tech rounded border border-white/15 bg-black/75 px-2.5 py-1 text-xs font-semibold text-[#f4f6f5] backdrop-blur-sm">
                    {item.number}
                  </span>
                  <span className="font-mono-tech rounded border border-[#14f14c]/40 bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-[#14f14c] backdrop-blur-sm">
                    {item.turnaround}
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div className="space-y-3">
                  <span className="font-mono-tech text-[11px] font-bold tracking-[0.18em] text-[#14f14c] uppercase">
                    {item.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#f4f6f5]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#a3aca7]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {item.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-[#dce2df]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/contact?type=${encodeURIComponent('Content Creator / Podcast Shoot')}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#14f14c] uppercase transition hover:underline"
                  >
                    Book {item.category}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Creator Disciplines (Direction, Cinematography, Post) */}
      <section className="border-t border-white/10 bg-[#070a08] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
              The Work Behind the Work
            </span>
            <h2 className="font-display text-3xl font-bold text-[#f4f6f5] sm:text-5xl">
              A creator studio is a team effort.
            </h2>
            <p className="text-base text-[#a3aca7]">
              Creative direction, camera framing, and high-retention editing each bring specialized discipline to your personal brand.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {creatorDisciplines.map((disc) => (
              <article
                key={disc.number}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] transition hover:border-[#14f14c]/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={disc.image}
                    alt={disc.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0c] via-black/15 to-transparent" />
                  <span className="font-mono-tech absolute bottom-4 left-5 rounded border border-white/15 bg-black/75 px-2.5 py-1 text-xs font-bold text-[#14f14c]">
                    {disc.number}
                  </span>
                </div>
                <div className="p-6">
                  <span className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#14f14c] uppercase">
                    {disc.label}
                  </span>
                  <h3 className="font-display mt-1.5 text-2xl font-bold text-[#f4f6f5]">
                    {disc.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9aa39e]">
                    {disc.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Creator Workflow Switcher */}
      <section className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-3xl border border-white/10 bg-[#0b0e0c] p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#14f14c] uppercase">
                  <SlidersHorizontal className="h-4 w-4" />
                  Creator Production Workflow
                </div>
                <h2 className="font-display mt-2 text-2xl font-bold text-[#f4f6f5] sm:text-3xl">
                  Scale your output without losing craft.
                </h2>
              </div>

              <div className="inline-flex rounded-lg border border-white/15 bg-black/50 p-1">
                <button
                  type="button"
                  onClick={() => setPlanMode('single')}
                  className={`rounded-md px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    planMode === 'single'
                      ? 'bg-[#14f14c] text-[#050606]'
                      : 'text-[#a3aca7] hover:text-white'
                  }`}
                >
                  Single Shoot Day
                </button>
                <button
                  type="button"
                  onClick={() => setPlanMode('retainer')}
                  className={`rounded-md px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    planMode === 'retainer'
                      ? 'bg-[#14f14c] text-[#050606]'
                      : 'text-[#a3aca7] hover:text-white'
                  }`}
                >
                  Monthly Retainer
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  {planMode === 'single' ? (
                    <Clapperboard className="h-6 w-6 text-[#14f14c]" />
                  ) : (
                    <Zap className="h-6 w-6 text-[#14f14c]" />
                  )}
                  <h3 className="font-display text-2xl font-bold text-[#f4f6f5]">
                    {plan.label}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#a3aca7]">
                  {plan.subtitle}
                </p>
                <Link
                  to={`/contact?type=${encodeURIComponent('Social Media Reels Package')}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-5 py-3 text-xs font-bold tracking-[0.12em] text-[#050606] uppercase transition hover:bg-[#32ff65]"
                >
                  Request Creator Package Quote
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
            </div>
          </div>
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
