import React, { useState } from 'react';
import { Expand } from 'lucide-react';
import { shootGalleryItems } from '../data/siteData';
import { LightboxModal } from '../components/LightboxModal';
import { CtaBanner } from '../components/CtaBanner';

export function ShootGalleryPage() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="pt-20">
      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">04</span>
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
            Shoot Gallery
          </span>
        </div>

        <h1 className="font-display mt-5 max-w-4xl text-4xl font-bold leading-[1.0] text-[#f4f6f5] sm:text-6xl lg:text-7xl">
          The frame is only part of the story.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a3aca7] sm:text-lg">
          Behind the camera — a look into our production crews, gimbal rigs, studio lighting setups, and on-set moments shaping every SHOOTIX film.
        </p>
        <div className="mt-10 h-px w-full bg-white/10" />
      </section>

      {/* Gallery Grid */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shootGalleryItems.map((item, idx) => (
            <article
              key={item.id}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] transition-all duration-300 hover:border-[#14f14c]/45 ${
                idx === 1 || idx === 4 ? 'lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  setSelected({
                    ...item,
                    tag: 'BEHIND THE LENS',
                    specs: ['ON SET', 'BTS STILL', 'SHOOTIX CREW'],
                  })
                }
                aria-label={`Open image: ${item.title}`}
                className="relative block h-full w-full text-left cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    idx === 1 || idx === 4 ? 'h-80 sm:h-96' : 'h-80 sm:h-96'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4 text-[#14f14c]" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="font-mono-tech text-[11px] font-bold tracking-[0.18em] text-[#14f14c] uppercase">
                    {item.category}
                  </span>
                  <h2 className="font-display mt-1 text-xl font-bold text-[#f4f6f5] sm:text-2xl">
                    {item.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs text-[#b2bbb6]">
                    {item.description}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />

      <LightboxModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
