import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { allServices } from '../data/siteData';
import { CtaBanner } from '../components/CtaBanner';
import {
  CINEMA_EASE,
  MaskLine,
  Reveal,
  LineDraw,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export function ServicesPage() {
  return (
    <div className="pt-20">
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">02</span>
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
            What We Do
          </span>
        </div>

        <h1 className="font-display mt-5 max-w-4xl text-4xl font-bold leading-[1.0] text-[#f4f6f5] sm:text-6xl lg:text-7xl">
          <MaskLine>One production partner.</MaskLine>
          <MaskLine delay={0.12} className="text-[#14f14c]">
            Every kind of story.
          </MaskLine>
        </h1>

        <Reveal delay={0.18}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#a3aca7] sm:text-lg">
            From brief to color-graded master, cinema craft tailored to your format.
          </p>
        </Reveal>
        <LineDraw className="mt-10" />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <StaggerContainer className="divide-y divide-white/10" stagger={0.08}>
          {allServices.map((service) => (
            <StaggerItem key={service.number}>
              <article className="group grid gap-8 py-12 lg:grid-cols-[72px_1fr_1.05fr] lg:items-center lg:gap-10">
                <span className="font-mono-tech text-sm font-bold text-[#14f14c]">
                  {service.number}
                </span>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold leading-tight text-[#f4f6f5] transition-colors group-hover:text-[#14f14c] sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="font-mono-tech text-xs tracking-wider text-[#7c8781] uppercase">
                    {service.tags.join(' · ')}
                  </p>

                  <p className="max-w-md text-sm leading-relaxed text-[#a3aca7] sm:text-base">
                    {service.description}
                  </p>

                  <Link
                    to={`/contact?type=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold tracking-[0.14em] text-[#14f14c] uppercase transition hover:underline"
                  >
                    Enquire
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.35, ease: CINEMA_EASE }}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c]"
                >
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <CtaBanner
        eyebrow="Have a brief in mind?"
        title="Let's choose the right format for your story."
        buttonLabel="Enquire about a project"
      />
    </div>
  );
}
