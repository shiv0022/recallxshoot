import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Film, Layers, Cpu, Compass, CheckCircle2 } from 'lucide-react';
import { journeyTimeline, studioStats } from '../data/siteData';
import { TeamSection } from '../components/TeamSection';
import { CtaBanner } from '../components/CtaBanner';

const whatWeDoCore = [
  {
    icon: Compass,
    title: 'Creative Direction & Story Strategy',
    description:
      'Every project begins with clarity: identifying your brand’s voice, scripting narrative hooks, planning shot lists, and aligning creative choices to commercial outcomes.',
  },
  {
    icon: Film,
    title: 'Commercial & Corporate Cinematography',
    description:
      'Full-scale camera packages, sculpted tungsten and LED studio lighting, gimbal choreography, and on-location directing for company films, ads, and product launches.',
  },
  {
    icon: Layers,
    title: 'Exhibitions, Live Summits & Events',
    description:
      'Agile multi-cam teams deployed across India’s premier convention centers — capturing keynotes, booth energy, leadership bytes, and same-day vertical recaps.',
  },
  {
    icon: Cpu,
    title: 'Content Creator Suites & In-House Post/DI',
    description:
      'Dedicated studio workflows for creators and founders alongside precision editing, DaVinci Resolve color grading, motion graphics, and mastered sound design.',
  },
];

const processSteps = [
  { num: '01', label: 'Idea', note: 'Discovering the core message and audience hook.' },
  { num: '02', label: 'Planning', note: 'Scripting, moodboards, location scouting & lighting plots.' },
  { num: '03', label: 'Production', note: 'Principal photography led on set by our camera & lighting crew.' },
  { num: '04', label: 'Editing & DI', note: 'Pacing, sound design, motion typography, and color grading.' },
  { num: '05', label: 'Final Delivery', note: 'Mastered 16:9 & 9:16 exports tailored for every channel.' },
];

export function AboutPage() {
  return (
    <div className="pt-20">
      {/* Page Intro */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">01</span>
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
            Who We Are · Since 2021
          </span>
        </div>

        <h1 className="font-display mt-5 max-w-5xl text-4xl font-bold leading-[1.0] text-[#f4f6f5] sm:text-6xl lg:text-7xl">
          We are <span className="text-[#14f14c]">SHOOTIX.</span> Turning visions into visual stories since 2021.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a3aca7] sm:text-lg">
          A creative production studio built around one uncompromising standard: every frame must have a reason to exist. From our first independent camera shoots in 2021 to full-scale corporate films, exhibitions, and creator studios today, our focus stays unchanged.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-white/10 py-8 sm:grid-cols-4">
          {studioStats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl font-bold text-[#14f14c] sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs tracking-wide text-[#a3aca7] uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What We Do From Day One */}
      <section className="border-t border-white/10 bg-[#070a08] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="space-y-5">
              <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
                What We Do · Our Craft Since 2021
              </span>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#f4f6f5] sm:text-5xl">
                Make every frame mean something.
              </h2>
              <p className="text-base leading-relaxed text-[#a3aca7]">
                From the moment SHOOTIX rolled its first camera in 2021, we designed our studio to handle the entire lifecycle of moving images. We don&apos;t outsource the soul of a film — our leadership plans the brief, lights the scene, operates the camera, and grades the final cut.
              </p>
              <p className="font-display text-lg font-semibold text-[#f4f6f5]">
                Your vision. Our camera. One powerful story.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#050606] uppercase transition hover:bg-[#32ff65]"
                >
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </Link>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {whatWeDoCore.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-[#0b0e0c] p-6 transition hover:border-[#14f14c]/40"
                  >
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#14f14c]/30 bg-[#14f14c]/10 text-[#14f14c]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#f4f6f5]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9aa39e]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline from 2021 */}
      <section className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
              Our Timeline · 2021 — 2026
            </span>
            <h2 className="font-display text-3xl font-bold text-[#f4f6f5] sm:text-5xl">
              Five years of evolving craft &amp; studio scale.
            </h2>
            <p className="text-base text-[#a3aca7]">
              How SHOOTIX grew year by year — from independent field shoots in 2021 to an integrated production studio for brands and creators.
            </p>
          </div>

          <div className="mt-12 space-y-5">
            {journeyTimeline.map((milestone) => (
              <div
                key={milestone.year}
                className="grid gap-6 rounded-2xl border border-white/10 bg-[#0b0e0c] p-6 transition-colors hover:border-[#14f14c]/40 sm:p-8 lg:grid-cols-[200px_1fr_auto] lg:items-center"
              >
                <div>
                  <div className="font-display text-3xl font-bold text-[#14f14c] sm:text-4xl">
                    {milestone.year}
                  </div>
                  <div className="font-mono-tech mt-1 text-[11px] tracking-[0.16em] text-[#7c8781] uppercase">
                    {milestone.phase}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-[#f4f6f5]">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#a3aca7]">
                    {milestone.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 lg:max-w-[260px] lg:justify-end">
                  {milestone.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-[#dce2df]"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[#14f14c]" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team (Chaudhary - Founder & Abhishek Mishra - Cinematographer) */}
      <TeamSection />

      {/* 02 · How a Story Takes Shape */}
      <section className="border-t border-white/10 bg-[#070a08] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">02</span>
              <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
                How a story takes shape
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#f4f6f5] sm:text-5xl">
              From the first idea to the final delivery.
            </h2>
            <p className="text-base text-[#a3aca7]">
              A thoughtful, transparent five-stage workflow gives every film room to become what it needs to be.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0e0c] p-6 transition hover:border-[#14f14c]/40"
              >
                <span className="font-mono-tech text-xs font-bold text-[#14f14c]">
                  {step.num}
                </span>
                <div className="mt-8">
                  <h3 className="font-display text-xl font-bold text-[#f4f6f5]">
                    {step.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9aa39e]">
                    {step.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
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
