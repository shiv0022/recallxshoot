import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Play, BookOpen, Sparkles } from 'lucide-react';
import {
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
import {
  CINEMA_EASE,
  MaskLine,
  Reveal,
  LineDraw,
  StaggerContainer,
  StaggerItem,
  ParallaxImage,
} from '../components/MotionPrimitives';

export function HomePage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const featured = portfolioProjects.slice(0, 3);
  const latestArticle = articlesList[0];

  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[94vh] items-center overflow-hidden pt-20">
        <motion.img
          src="https://images.unsplash.com/photo-1625690303837-654c9666d2d0?auto=format&fit=crop&w=1600&q=85"
          alt="SHOOTIX cinematographer framing a shot on a cinema production set"
          initial={{ scale: 1.08, opacity: 0.7 }}
          animate={{ scale: [1.02, 1.1, 1.02], opacity: 1 }}
          transition={{
            scale: { duration: 22, repeat: Infinity, ease: 'easeInOut' },
            opacity: { duration: 1.1, ease: CINEMA_EASE },
          }}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(5,6,6,0.97) 0%, rgba(5,6,6,0.86) 44%, rgba(5,6,6,0.45) 78%, rgba(5,6,6,0.22) 100%)',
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
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: CINEMA_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 backdrop-blur-md"
            >
              <motion.span
                animate={{ opacity: [1, 0.3, 1], scale: [1, 0.85, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2 w-2 rounded-full bg-[#14f14c] shadow-[0_0_10px_#14f14c]"
              />
              <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#dce2df] uppercase">
                A Creative Production Studio · Est. 2021
              </span>
            </motion.div>

            <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-[#f4f6f5] sm:text-6xl lg:text-[5.2rem]">
              <MaskLine delay={0.18}>We don&apos;t just shoot videos.</MaskLine>
              <MaskLine delay={0.3} className="text-[#14f14c]">
                We create experiences.
              </MaskLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.44, ease: CINEMA_EASE }}
              className="max-w-xl text-base leading-relaxed text-[#b9c2bd] sm:text-lg"
            >
              From brand films to creator productions, SHOOTIX turns ideas into moving images that hold attention.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.56, ease: CINEMA_EASE }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#050606] uppercase transition-all duration-200 hover:bg-[#32ff65] hover:shadow-[0_0_28px_rgba(20,241,76,0.45)]"
                >
                  Explore our work
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-black/40 px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#f4f6f5] uppercase backdrop-blur-sm transition-all duration-200 hover:border-[#14f14c] hover:text-[#14f14c]"
                >
                  Start a project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom HUD strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.72 }}
            className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6"
          >
            <a
              href="#vision"
              className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#9aa39e] uppercase transition hover:text-[#14f14c]"
            >
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                &darr;
              </motion.span>
              <span>Scroll to explore</span>
            </a>
            <div className="font-mono-tech text-xs tracking-[0.2em] text-[#14f14c] uppercase">
              SHOOTIX · CREATE. EDIT. GROW.
            </div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <MarqueeTicker items={marqueeItems} />

      {/* 01 · YOUR VISION. OUR CAMERA. */}
      <section id="vision" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <Reveal className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c]">
              <ParallaxImage
                src="https://images.unsplash.com/photo-1632187981988-40f3cbaeef5e?auto=format&fit=crop&w=1400&q=85"
                alt="SHOOTIX production crew crafting a story around a camera rig"
                className="aspect-[4/3] w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between">
                <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#f4f6f5] uppercase">
                  Frame with intent
                </span>
                <span className="font-mono-tech text-xs font-semibold text-[#14f14c]">
                  SHOOTIX / 01
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">01</span>
                <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
                  Your Vision. Our Camera.
                </span>
              </div>

              <h2 className="font-display text-4xl font-bold leading-[1.04] text-[#f4f6f5] sm:text-5xl">
                Your vision.
                <br />
                Our camera.
                <span className="block text-[#14f14c]">One powerful story.</span>
              </h2>

              <p className="max-w-lg text-base leading-relaxed text-[#a3aca7]">
                Started in 2021, SHOOTIX unites creative direction, cinema camera craft, and precision editing so every frame serves the story.
              </p>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#f4f6f5] uppercase transition-all hover:border-[#14f14c] hover:bg-[#14f14c] hover:text-[#050606]"
              >
                Get to know SHOOTIX
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 · WHAT WE DO */}
      <section className="border-t border-white/10 bg-[#070a08] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="02"
              eyebrow="What we do"
              title="A full production, from first thought to final frame."
              actionLabel="Explore all services"
              actionTo="/services"
            />
          </Reveal>

          <StaggerContainer className="mt-12 grid border border-white/10 md:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((srv) => (
              <StaggerItem key={srv.number}>
                <Link
                  to="/services"
                  className="group relative flex h-full flex-col justify-between border-b border-white/10 bg-[#080b09] p-7 transition-colors duration-300 hover:bg-[#0e1410] md:border-r last:border-b-0 md:[&:nth-child(even)]:border-r-0 lg:[&:nth-child(even)]:border-r lg:last:border-r-0 lg:border-b-0"
                >
                  <span className="absolute inset-x-0 top-0 h-[2px] scale-x-0 bg-[#14f14c] transition-transform duration-300 origin-left group-hover:scale-x-100" />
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
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 03 · FEATURED FRAMES */}
      <section className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="03"
              eyebrow="Featured frames"
              title="Our work speaks before we do."
              actionLabel="View the portfolio"
              actionTo="/portfolio"
            />
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 lg:grid-cols-2" stagger={0.1}>
            {featured.map((item, idx) => (
              <StaggerItem key={item.id} className={idx === 0 ? 'lg:col-span-2' : ''}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35, ease: CINEMA_EASE }}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] transition-colors duration-300 hover:border-[#14f14c]/45"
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
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* LEADERSHIP */}
      <TeamSection />

      {/* 04 · WHY SHOOTIX */}
      <section className="border-t border-white/10 bg-[#070a08] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">04</span>
              <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
                Why SHOOTIX
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.05] text-[#f4f6f5] sm:text-5xl">
              Creativity meets cinematic precision.
            </h2>
          </Reveal>

          <StaggerContainer className="divide-y divide-white/10 border-y border-white/10" stagger={0.06}>
            {whyShootixPillars.map((pillar) => (
              <StaggerItem key={pillar.number}>
                <div className="group flex items-center justify-between gap-6 py-5 transition-colors">
                  <div className="flex items-center gap-6">
                    <span className="font-mono-tech text-xs font-bold text-[#14f14c]">
                      {pillar.number}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#f4f6f5] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#14f14c] sm:text-xl">
                      {pillar.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#14f14c]" />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 05 · CONTENT CREATORS & ARTICLES */}
      <section className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <LineDraw className="mb-14" />
          <StaggerContainer className="grid gap-8 lg:grid-cols-2" stagger={0.12}>
            <StaggerItem>
              <Link
                to="/creator-gallery"
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0e0c] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#14f14c]/50"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#14f14c] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    Content Creator Studio
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#f4f6f5] sm:text-3xl">
                    Podcasts, vertical reels &amp; personal brands.
                  </h3>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold tracking-[0.14em] text-[#14f14c] uppercase">
                  <span>Explore Content Creators</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link
                to="/articles"
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0e0c] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#14f14c]/50"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#14f14c] uppercase">
                    <BookOpen className="h-3.5 w-3.5" />
                    Articles · SHOOTIX Journal
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#f4f6f5] sm:text-3xl">
                    {latestArticle.title}
                  </h3>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold tracking-[0.14em] text-[#f4f6f5] uppercase group-hover:text-[#14f14c]">
                  <span>Read Articles</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </StaggerItem>
          </StaggerContainer>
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
