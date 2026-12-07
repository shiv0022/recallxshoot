import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { allServices } from '../data/siteData';
import { CtaBanner } from '../components/CtaBanner';

export function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">02</span>
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
            What We Do
          </span>
        </div>

        <h1 className="font-display mt-5 max-w-4xl text-4xl font-bold leading-[1.0] text-[#f4f6f5] sm:text-6xl lg:text-7xl">
          One production partner. Every kind of story.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a3aca7] sm:text-lg">
          From the first creative brief to the color-graded master cut, SHOOTIX brings cinema production discipline to every format in front of us.
        </p>
        <div className="mt-10 h-px w-full bg-white/10" />
      </section>

      {/* Services List */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="divide-y divide-white/10">
          {allServices.map((service) => (
            <article
              key={service.number}
              className="group grid gap-8 py-12 lg:grid-cols-[80px_1fr_1.1fr] lg:items-start lg:gap-10"
            >
              <span className="font-mono-tech text-sm font-bold text-[#14f14c]">
                {service.number}
              </span>

              <div className="space-y-5">
                <h2 className="font-display text-2xl font-bold leading-tight text-[#f4f6f5] transition-colors group-hover:text-[#14f14c] sm:text-3xl">
                  {service.title}
                </h2>

                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-[#cfd6d2]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-[#a3aca7] sm:text-base">
                  {service.description}
                </p>

                <Link
                  to={`/contact?type=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#14f14c] uppercase transition hover:underline"
                >
                  Enquire about this format
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c]">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        eyebrow="Have a brief in mind?"
        title="Let's choose the right format for your story."
        buttonLabel="Enquire about a project"
      />
    </div>
  );
}
