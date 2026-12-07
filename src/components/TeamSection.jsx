import React from 'react';
import { Camera, Award, Clock3, Aperture } from 'lucide-react';
import { leadershipTeam } from '../data/siteData';

export function TeamSection({ showTitle = true }) {
  return (
    <section className="border-t border-white/10 bg-[#050606] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {showTitle && (
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#14f14c]">
                  LEADERSHIP
                </span>
                <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#8f9993] uppercase">
                  · Est. 2021
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#f4f6f5] sm:text-5xl">
                The visionaries behind <span className="text-[#14f14c]">every frame.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#a3aca7]">
                From founding SHOOTIX in 2021 to directing commercial brand campaigns and live productions across India, our core leadership stays hands-on from first brief to final master.
              </p>
            </div>
            <div className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-[#b5beb9]">
              <Aperture className="h-3.5 w-3.5 text-[#14f14c]" />
              <span>DIRECTOR-LED PRODUCTIONS</span>
            </div>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-2">
          {leadershipTeam.map((member) => (
            <article
              key={member.id}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] transition-all duration-300 hover:border-[#14f14c]/45"
            >
              <div className="grid sm:grid-cols-[0.95fr_1.05fr]">
                {/* Portrait Box */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#080a09] sm:aspect-auto sm:min-h-[420px]">
                  {member.image ? (
                    <>
                      <img
                        src={member.image}
                        alt={`${member.name} — ${member.role}`}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e0c] via-transparent to-black/20 sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-[#0b0e0c]/75" />
                    </>
                  ) : (
                    /* Dignified studio portrait silhouette placeholder when Founder photo is pending */
                    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#101613] via-[#090c0a] to-[#050606] p-6">
                      <div className="bg-cinema-grid absolute inset-0 opacity-60" />
                      <div className="pointer-events-none absolute top-1/3 h-44 w-44 rounded-full bg-[#14f14c]/12 blur-3xl" />

                      {/* Crisp Architectural Silhouette */}
                      <svg
                        viewBox="0 0 200 240"
                        className="relative z-10 h-52 w-44 text-[#1c241f]"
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
                          strokeOpacity="0.35"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M32 224C34 168 62 140 100 140C138 140 166 168 168 224"
                          fill="#121815"
                          stroke="#14f14c"
                          strokeOpacity="0.35"
                          strokeWidth="1.5"
                        />
                        {/* Tailored lapel lines */}
                        <path
                          d="M78 144L100 192L122 144"
                          stroke="#14f14c"
                          strokeOpacity="0.5"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <div className="relative z-10 mt-3 flex flex-col items-center text-center">
                        <span className="font-mono-tech rounded-full border border-[#14f14c]/35 bg-[#14f14c]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#14f14c] uppercase">
                          Portrait Updating Soon
                        </span>
                        <span className="mt-2 text-[11px] text-[#7c8781]">
                          Founder Studio Slot Ready
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="font-mono-tech absolute left-4 top-4 rounded border border-white/15 bg-black/70 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#14f14c] uppercase backdrop-blur-md">
                    {member.badge}
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div className="space-y-4">
                    <div>
                      <p className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#14f14c] uppercase">
                        {member.role}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-bold text-[#f4f6f5] sm:text-3xl">
                        {member.name}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-[#a3aca7]">
                      {member.bio}
                    </p>

                    <div className="space-y-2 border-t border-white/10 pt-4">
                      <div className="font-mono-tech text-[11px] tracking-widest text-[#7c8781] uppercase">
                        Core Craft &amp; Ownership
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {member.specialties.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-[#dce2df]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#8f9993]">
                    <span className="inline-flex items-center gap-1.5">
                      {member.id === 'abhishek' ? (
                        <Camera className="h-3.5 w-3.5 text-[#14f14c]" />
                      ) : (
                        <Award className="h-3.5 w-3.5 text-[#14f14c]" />
                      )}
                      {member.gearOrFocus}
                    </span>
                    <span className="font-mono-tech inline-flex items-center gap-1 text-[#cfd6d2]">
                      <Clock3 className="h-3.5 w-3.5 text-[#14f14c]" />
                      {member.since}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
