import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { projectTypes } from '../data/siteData';
import { MaskLine, Reveal, LineDraw } from '../components/MotionPrimitives';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    projectType: '',
    description: '',
    expectedDate: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const prefill = searchParams.get('type');
    if (prefill) {
      const matched = projectTypes.find(
        (t) =>
          t.toLowerCase() === prefill.toLowerCase() ||
          prefill.toLowerCase().includes(t.toLowerCase().split(' ')[0])
      );
      setFormData((prev) => ({
        ...prev,
        projectType: matched || prefill,
      }));
    }
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Please enter your name.';
    if (!formData.email.trim() || !formData.email.includes('@')) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.projectType.trim()) {
      nextErrors.projectType = 'Please choose a project type.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">07</span>
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
            Contact Us
          </span>
        </div>

        <h1 className="font-display mt-5 max-w-4xl text-4xl font-bold leading-[1.0] text-[#f4f6f5] sm:text-6xl lg:text-7xl">
          <MaskLine>Let&apos;s make your next</MaskLine>
          <MaskLine delay={0.12} className="text-[#14f14c]">
            project unforgettable.
          </MaskLine>
        </h1>

        <Reveal delay={0.18}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#a3aca7] sm:text-lg">
            Share the first details of your idea and the SHOOTIX team will take it from there.
          </p>
        </Reveal>
        <LineDraw className="mt-10" />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="space-y-4">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
              A good story starts somewhere
            </span>
            <h2 className="font-display text-3xl font-bold text-[#f4f6f5]">
              Tell us what you&apos;re making.
            </h2>
            <p className="text-sm leading-relaxed text-[#a3aca7]">
              Whether the brief is locked or still taking shape, start with what you know.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl border border-white/10 bg-[#0b0e0c] p-7 sm:p-10">
            {submitted ? (
              <div className="space-y-6 py-8 text-center">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#14f14c]/40 bg-[#14f14c]/15 text-[#14f14c]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div className="space-y-2">
                  <span className="font-mono-tech text-xs font-bold tracking-[0.18em] text-[#14f14c] uppercase">
                    Brief Received
                  </span>
                  <h2 className="font-display text-3xl font-bold text-[#f4f6f5]">
                    Thank you, {formData.fullName}.
                  </h2>
                  <p className="mx-auto max-w-md text-sm text-[#a3aca7]">
                    We&apos;ve logged your <strong className="text-[#f4f6f5]">{formData.projectType}</strong> enquiry and will reply to <strong className="text-[#f4f6f5]">{formData.email}</strong> shortly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      companyName: '',
                      email: '',
                      phone: '',
                      projectType: '',
                      description: '',
                      expectedDate: '',
                    });
                  }}
                  className="rounded-md border border-white/20 px-5 py-2.5 text-xs font-semibold text-[#f4f6f5] uppercase transition hover:border-[#14f14c] hover:text-[#14f14c] cursor-pointer"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
                    Project Enquiry
                  </span>
                  <h2 className="font-display mt-1 text-2xl font-bold text-[#f4f6f5] sm:text-3xl">
                    Let&apos;s talk about the details.
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-[#cfd6d2]">
                      Full name <span className="text-[#14f14c]">*</span>
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full rounded-lg border border-white/15 bg-[#050606] px-4 py-2.5 text-sm text-[#f4f6f5] placeholder-[#6b7570] focus:border-[#14f14c] focus:outline-none"
                    />
                    {errors.fullName && (
                      <span className="block text-xs text-red-400">{errors.fullName}</span>
                    )}
                  </label>

                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-[#cfd6d2]">
                      Company / brand
                    </span>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={(e) =>
                        setFormData({ ...formData, companyName: e.target.value })
                      }
                      placeholder="Company or creator channel"
                      className="w-full rounded-lg border border-white/15 bg-[#050606] px-4 py-2.5 text-sm text-[#f4f6f5] placeholder-[#6b7570] focus:border-[#14f14c] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-[#cfd6d2]">
                      Email address <span className="text-[#14f14c]">*</span>
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-white/15 bg-[#050606] px-4 py-2.5 text-sm text-[#f4f6f5] placeholder-[#6b7570] focus:border-[#14f14c] focus:outline-none"
                    />
                    {errors.email && (
                      <span className="block text-xs text-red-400">{errors.email}</span>
                    )}
                  </label>

                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-[#cfd6d2]">
                      Contact number
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-lg border border-white/15 bg-[#050606] px-4 py-2.5 text-sm text-[#f4f6f5] placeholder-[#6b7570] focus:border-[#14f14c] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-2 sm:col-span-2">
                    <span className="text-xs font-medium text-[#cfd6d2]">
                      Type of project <span className="text-[#14f14c]">*</span>
                    </span>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData({ ...formData, projectType: e.target.value })
                      }
                      className="w-full rounded-lg border border-white/15 bg-[#050606] px-4 py-2.5 text-sm text-[#f4f6f5] focus:border-[#14f14c] focus:outline-none"
                    >
                      <option value="">Choose a project type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <span className="block text-xs text-red-400">
                        {errors.projectType}
                      </span>
                    )}
                  </label>

                  <label className="block space-y-2 sm:col-span-2">
                    <span className="text-xs font-medium text-[#cfd6d2]">
                      Project description
                    </span>
                    <textarea
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      placeholder="Tell us about the story, audience, and what you have in mind."
                      className="w-full rounded-lg border border-white/15 bg-[#050606] px-4 py-2.5 text-sm text-[#f4f6f5] placeholder-[#6b7570] focus:border-[#14f14c] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-2 sm:col-span-2">
                    <span className="text-xs font-medium text-[#cfd6d2]">
                      Expected project date
                    </span>
                    <input
                      type="date"
                      name="expectedDate"
                      value={formData.expectedDate}
                      onChange={(e) =>
                        setFormData({ ...formData, expectedDate: e.target.value })
                      }
                      className="w-full rounded-lg border border-white/15 bg-[#050606] px-4 py-2.5 text-sm text-[#f4f6f5] focus:border-[#14f14c] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-[#7c8781]">
                    Fields marked with <span className="text-[#14f14c]">*</span> are required.
                  </span>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#050606] uppercase transition hover:bg-[#32ff65] cursor-pointer"
                  >
                    Send enquiry
                    <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
