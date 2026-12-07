import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { portfolioProjects } from '../data/siteData';
import { LightboxModal } from '../components/LightboxModal';
import { CtaBanner } from '../components/CtaBanner';

const categories = [
  'All Projects',
  'Corporate Videos',
  'Brand Promotions',
  'Exhibition & Events',
  'Cinematic Films',
  'Web Series',
  'Commercial Videos',
  'Social Media Content',
];

export function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [selected, setSelected] = useState(null);

  const filtered =
    activeCategory === 'All Projects'
      ? portfolioProjects
      : portfolioProjects.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-20">
      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">03</span>
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
            Portfolio
          </span>
        </div>

        <h1 className="font-display mt-5 max-w-4xl text-4xl font-bold leading-[1.0] text-[#f4f6f5] sm:text-6xl lg:text-7xl">
          Our work speaks before we do.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a3aca7] sm:text-lg">
          A curated visual range across corporate stories, commercial brand films, live exhibitions, creator productions, and episodic series.
        </p>
        <div className="mt-10 h-px w-full bg-white/10" />
      </section>

      {/* Filter Bar + Grid */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-md px-4 py-2 text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                  active
                    ? 'bg-[#14f14c] text-[#050606] shadow-[0_0_20px_rgba(20,241,76,0.3)]'
                    : 'border border-white/12 bg-white/[0.03] text-[#a3aca7] hover:border-white/30 hover:text-[#f4f6f5]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] transition-all duration-300 hover:border-[#14f14c]/45"
            >
              <button
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`View ${item.title}`}
                className="relative block w-full overflow-hidden text-left cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0c] via-black/15 to-transparent" />
                <span className="font-mono-tech absolute left-5 top-5 rounded border border-white/15 bg-black/75 px-2.5 py-1 text-xs font-semibold text-[#f4f6f5] backdrop-blur-sm">
                  {item.id}
                </span>
                <span className="absolute bottom-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#14f14c] group-hover:bg-[#14f14c] group-hover:text-[#050606]">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
              </button>

              <div className="flex items-start justify-between gap-4 p-6">
                <div>
                  <p className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#14f14c] uppercase">
                    {item.category} · {item.tag}
                  </p>
                  <h2 className="font-display mt-1.5 text-2xl font-bold text-[#f4f6f5]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#9aa39e]">{item.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-label={`Open ${item.title}`}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#b8c0bc] transition hover:border-[#14f14c] hover:text-[#14f14c] cursor-pointer"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />

      <LightboxModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
