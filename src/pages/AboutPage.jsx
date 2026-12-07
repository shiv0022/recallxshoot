import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { journeyTimeline } from '../data/siteData';
import { TeamSection } from '../components/TeamSection';
import { CtaBanner } from '../components/CtaBanner';
import {
  CINEMA_EASE,
  MaskLine,
  Reveal,
  LineDraw,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

const processSteps = [
  { num: '01', label: 'Idea' },
  { num: '02', label: 'Planning' },
  { num: '03', label: 'Production' },
  { num: '04', label: 'Editing' },
  { num: '05', label: 'Final Delivery' },
];

export function AboutPage() {
  return (
    <div className="pt-20">
      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">01</span>
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
            Who We Are · Since 2021
          </span>
        </div>

        <h1 className="font-display mt-5 max-w-4xl text-4xl font-bold leading-[1.0] text-[#f4f6f5] sm:text-6xl lg:text-7xl">
          <MaskLine>We are SHOOTIX.</MaskLine>
          <MaskLine delay={0.12} className="text-[#14f14c]">
            Visual stories since 2021.
          </MaskLine>
        </h1>

        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a3aca7] sm:text-lg">
            Founded in 2021 around one standard: every frame should have a reason to exist. From corporate films and live exhibitions to content creator studios, we handle vision, shoot, and post under one roof.
          </p>
        </Reveal>

        <LineDraw className="mt-12" />
      </section>

      {/* What We Do & Timeline Since 2021 */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
              Journey · 2021 — 2026
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#f4f6f5] sm:text-5xl">
              What we build, from day one.
            </h2>
            <p className="text-base leading-relaxed text-[#a3aca7]">
              Your vision. Our camera. One powerful story — from independent 2021 shoots to full brand &amp; creator production today.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#050606] uppercase transition hover:bg-[#32ff65]"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </Link>
          </Reveal>

          <StaggerContainer className="divide-y divide-white/10 border-y border-white/10" stagger={0.09}>
            {journeyTimeline.map((item) => (
              <StaggerItem key={item.year}>
                <motion.div
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.25, ease: CINEMA_EASE }}
                  className="grid gap-3 py-7 sm:grid-cols-[120px_1fr] sm:items-baseline"
                >
                  <span className="font-display text-2xl font-bold text-[#14f14c]">
                    {item.year}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#f4f6f5]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9aa39e]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Leadership Team */}
      <TeamSection />

      {/* 02 · How a Story Takes Shape */}
      <section className="border-t border-white/10 bg-[#070a08] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">02</span>
              <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
                How a story takes shape
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#f4f6f5] sm:text-5xl">
              From the first idea to the final delivery.
            </h2>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" stagger={0.07}>
            {processSteps.map((step) => (
              <StaggerItem key={step.num}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.28, ease: CINEMA_EASE }}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0e0c] p-6 transition hover:border-[#14f14c]/45"
                >
                  <span className="font-mono-tech text-xs font-bold text-[#14f14c]">
                    {step.num}
                  </span>
                  <h3 className="font-display mt-8 text-xl font-bold text-[#f4f6f5]">
                    {step.label}
                  </h3>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaBanner
        eyebrow="The next story could be yours"
        title="Let's build the frame around your idea."
        buttonLabel="Talk to SHOOTIX"
      />
    </div>
  );
}
