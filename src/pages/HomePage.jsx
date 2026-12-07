import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  BookOpen,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import {
  studioStats,
  marqueeItems,
  homeServices,
  portfolioProjects,
  whyShootixPillars,
  articlesList,
} from '../data/siteData';
import { MarqueeTicker } from '../components/MarqueeTicker';
import { SectionHeading } from '../components/SectionHeading';
import { TeamSection } from '../components/TeamSection';
import { CtaBanner } from '../components/CtaBanner';
import { LightboxModal } from '../components/LightboxModal';

export function HomePage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const featured = portfolioProjects.slice(0, 3);
  const latestArticle = articlesList[0];

  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-20">
        <img
          src="https://images.unsplash.com/photo-1625690303837-654c9666d2d0?auto=format&fit=crop&w=1600&q=85"
          alt="SHOOTIX cinematographer framing a shot on a cinema production set"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(5,6,6,0.97) 0%, rgba(5,6,6,0.88) 44%, rgba(5,6,6,0.48) 78%, rgba(5,6,6,0.22) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(0deg, #050606 0%, rgba(5,6,6,0.18) 38%, transparent 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-3xl space-y-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#14f14c] shadow-[0_0_10px_#14f14c]" />
              <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#dce2df] uppercase">
                Est. 2021 · A Creative Production Studio
              </span>
            </div>

            <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-[#f4f6f5] sm:text-6xl lg:text-[5.1rem]">
              We don&apos;t just shoot videos.{' '}
              <span className="block text-[#14f14c]">We create experiences.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#b9c2bd] sm:text-lg">
              From powerful brand films and commercial campaigns to high-retention content creator productions, SHOOTIX turns ideas into moving images that hold attention and build brands.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#050606] uppercase transition-all duration-200 hover:bg-[#32ff65] hover:shadow-[0_0_28px_rgba(20,241,76,0.45)]"
              >
                Explore our work
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-black/40 px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#f4f6f5] uppercase backdrop-blur-sm transition-all duration-200 hover:border-[#14f14c] hover:text-[#14f14c]"
              >
                Start a project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Bottom HUD strip */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <a
              href="#vision"
              className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#9aa39e] uppercase transition hover:text-[#14f14c]"
            >
              <span>&darr; Scroll to explore</span>
            </a>
            <div className="font-mono-tech flex items-center gap-4 text-xs tracking-[0.2em] text-[#14f14c] uppercase">
              <span>SHOOTIX · CREATE. EDIT. GROW.</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <MarqueeTicker items={marqueeItems} />

      {/* 01 · YOUR VISION. OUR CAMERA. */}
      <section id="vision" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c]">
              <img
                src="https://images.unsplash.com/photo-1632187981988-40f3cbaeef5e?auto=format&fit=crop&w=1400&q=85"
                alt="SHOOTIX production crew crafting a story around a studio monitor"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
                <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#f4f6f5] uppercase">
                  Frame with intent
                </span>
                <span className="font-mono-tech rounded border border-[#14f14c]/40 bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-[#14f14c]">
                  SHOOTIX / EST. 2021
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">01</span>
                <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
                  Your Vision. Our Camera.
                </span>
              </div>

              <h2 className="font-display text-4xl font-bold leading-[1.05] text-[#f4f6f5] sm:text-5xl">
                Your vision.
                <br />
                Our camera.
                <span className="block text-[#14f14c]">One powerful story.</span>
              </h2>

              <p className="text-base leading-relaxed text-[#a3aca7]">
                Since starting in 2021, SHOOTIX has brought creative strategy, cinema-grade cinematography, and meticulous post-production together under one roof. From first conversation to final cut, every lens and edit choice serves the story and the audience it is made for.
              </p>

              {/* Studio Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-6 sm:grid-cols-4">
                {studioStats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-2xl font-bold text-[#f4f6f5]">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs text-[#8f9993]">{stat.label}</div>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#f4f6f5] uppercase transition-all hover:border-[#14f14c] hover:bg-[#14f14c] hover:text-[#050606]"
              >
                Our journey since 2021
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · WHAT WE DO */}
      <section className="border-t border-white/10 bg-[#070a08] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            number="02"
            eyebrow="What we do"
            title="A full production, from first thought to final frame."
            description="One creative partner for the moving image your brand, exhibition, or creator channel needs."
            actionLabel="Explore all services"
            actionTo="/services"
          />

          <div className="mt-12 grid border border-white/10 md:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((srv) => (
              <Link
                key={srv.number}
                to="/services"
                className="group relative flex flex-col justify-between border-b border-white/10 bg-[#080b09] p-7 transition-colors duration-300 hover:bg-[#0e1410] md:border-r last:border-b-0 md:[&:nth-child(even)]:border-r-0 lg:[&:nth-child(even)]:border-r lg:last:border-r-0 lg:border-b-0"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-bold text-[#14f14c]">
                      {srv.number}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#6d7872] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#14f14c]" />
                  </div>
                  <h3 className="font-display text-xl font-bold leading-snug text-[#f4f6f5]">
                    {srv.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9aa39e]">{srv.description}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {srv.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech text-[10px] tracking-wider text-[#7c8781] uppercase"
                    >
                      · {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · FEATURED FRAMES */}
      <section className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            number="03"
            eyebrow="Featured frames"
            title="Our work speaks before we do."
            description="A visual introduction to the commercial studies, corporate documentaries, and event stories SHOOTIX brings to life."
            actionLabel="View the portfolio"
            actionTo="/portfolio"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {featured.map((item, idx) => (
              <article
                key={item.id}
                className={`group overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] transition-all duration-300 hover:border-[#14f14c]/45 ${
                  idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(item)}
                  aria-label={`View ${item.title}`}
                  className="relative block w-full overflow-hidden text-left cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      idx === 0 ? 'aspect-[21/9] min-h-[260px]' : 'aspect-[16/10]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0c] via-black/15 to-transparent" />
                  <span className="font-mono-tech absolute left-5 top-5 rounded border border-white/15 bg-black/70 px-2.5 py-1 text-xs font-semibold text-[#f4f6f5] backdrop-blur-sm">
                    {item.id}
                  </span>
                  <span className="absolute bottom-5 right-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#14f14c] group-hover:bg-[#14f14c] group-hover:text-[#050606]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </button>

                <div className="flex items-center justify-between gap-4 p-6">
                  <div>
                    <p className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#14f14c] uppercase">
                      {item.category} · {item.tag}
                    </p>
                    <h3 className="font-display mt-1.5 text-xl font-bold text-[#f4f6f5] sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    aria-label={`Open ${item.title}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#b8c0bc] transition hover:border-[#14f14c] hover:text-[#14f14c] cursor-pointer"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP TEAM SPOTLIGHT (Chaudhary & Abhishek Mishra) */}
      <TeamSection />

      {/* 04 · WHY SHOOTIX */}
      <section className="border-t border-white/10 bg-[#070a08] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">04</span>
              <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
                Why SHOOTIX
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.05] text-[#f4f6f5] sm:text-5xl">
              Creativity meets cinematic precision.
            </h2>
            <p className="text-base leading-relaxed text-[#a3aca7]">
              Good production is more than what the camera captures. It is a shared creative point of view carried intentionally from prep to final sound mix.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {whyShootixPillars.map((pillar) => (
              <div
                key={pillar.number}
                className="group flex flex-col gap-2 py-6 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono-tech mt-1 text-xs font-bold text-[#14f14c]">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#f4f6f5] transition-colors group-hover:text-[#14f14c]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#8f9993]">{pillar.detail}</p>
                  </div>
                </div>
                <CheckCircle2 className="hidden h-5 w-5 shrink-0 text-white/20 transition-colors group-hover:text-[#14f14c] sm:block" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · CONTENT CREATORS & EDITORIAL JOURNAL PORTALS */}
      <section className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            number="05"
            eyebrow="Dedicated Hubs"
            title="Built for creators & industry voices."
            description="Explore our Content Creator production studio and read inside notes from set in our SHOOTIX Journal."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Content Creators Portal */}
            <Link
              to="/creator-gallery"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] p-8 transition-all duration-300 hover:border-[#14f14c]/50"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#14f14c]/30 bg-[#14f14c]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#14f14c] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Content Creator Studio
                </div>
                <h3 className="font-display text-2xl font-bold text-[#f4f6f5] sm:text-3xl">
                  Multi-cam podcasts, viral reels &amp; personal brand shoots.
                </h3>
                <p className="text-sm leading-relaxed text-[#a3aca7]">
                  Dedicated creator production formats engineered for retention, crisp wireless audio, sculpted studio light, and rapid batch turnaround.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold tracking-[0.14em] text-[#14f14c] uppercase">
                <span>Open Content Creator Page</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>

            {/* Articles / Journal Portal */}
            <Link
              to="/articles"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] p-8 transition-all duration-300 hover:border-[#14f14c]/50"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#dce2df] uppercase">
                  <BookOpen className="h-3.5 w-3.5 text-[#14f14c]" />
                  SHOOTIX Articles · {articlesList.length} Essays
                </div>
                <h3 className="font-display text-2xl font-bold text-[#f4f6f5] sm:text-3xl">
                  {latestArticle.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#a3aca7]">
                  {latestArticle.excerpt}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold tracking-[0.14em] text-[#f4f6f5] uppercase group-hover:text-[#14f14c]">
                <span>Read all SHOOTIX Articles</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />

      <LightboxModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
