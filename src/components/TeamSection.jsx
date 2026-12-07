import React from 'react';
import { motion } from 'framer-motion';
import { leadershipTeam } from '../data/siteData';
import { CINEMA_EASE, Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

export function TeamSection({ showTitle = true }) {
  return (
    <section className="border-t border-white/10 bg-[#050606] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {showTitle && (
          <Reveal className="mb-12 max-w-xl space-y-3">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
              Leadership · Est. 2021
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#f4f6f5] sm:text-5xl">
              Minds behind the frame.
            </h2>
          </Reveal>
        )}

        <StaggerContainer className="grid gap-8 md:grid-cols-2" stagger={0.14}>
          {leadershipTeam.map((member) => (
            <StaggerItem key={member.id}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: CINEMA_EASE }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] transition-colors duration-300 hover:border-[#14f14c]/45"
              >
                <div className="grid sm:grid-cols-[0.92fr_1.08fr]">
                  {/* Portrait */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#080a09] sm:aspect-auto sm:min-h-[360px]">
                    {member.image ? (
                      <>
                        <img
                          src={member.image}
                          alt={`${member.name} — ${member.role}`}
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e0c]/70 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#0b0e0c]/60" />
                      </>
                    ) : (
                      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#101613] via-[#090c0a] to-[#050606] p-6">
                        <div className="bg-cinema-grid absolute inset-0 opacity-50" />
                        <svg
                          viewBox="0 0 200 240"
                          className="relative z-10 h-44 w-36"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-label={`${member.name} portrait placeholder`}
                        >
                          <circle
                            cx="100"
                            cy="74"
                            r="36"
                            fill="#121815"
                            stroke="#14f14c"
                            strokeOpacity="0.4"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M32 224C34 168 62 140 100 140C138 140 166 168 168 224"
                            fill="#121815"
                            stroke="#14f14c"
                            strokeOpacity="0.4"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M78 144L100 192L122 144"
                            stroke="#14f14c"
                            strokeOpacity="0.55"
                            strokeWidth="1.5"
                          />
                        </svg>
                        <span className="font-mono-tech relative z-10 mt-2 text-[10px] tracking-[0.18em] text-[#14f14c]/80 uppercase">
                          Portrait Coming Soon
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Minimal Info */}
                  <div className="flex flex-col justify-center p-7 sm:p-9">
                    <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
                      {member.role}
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-bold text-[#f4f6f5] sm:text-3xl">
                      {member.name}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#a3aca7]">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
