import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../lib/motion';
import { MaskedReveal, OrganicOliveShape, Reveal } from './MotionPrimitives';

export const ExperienceEducationSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section
      id="background"
      className="relative py-20 sm:py-28 lg:py-36 bg-gradient-to-b from-[#F7F7F3] via-[#EFECE4]/75 to-[#F7F7F3] border-b border-[#222222]/12 overflow-hidden"
    >
      {/* Floating Organic Olive Backdrop Accent */}
      <OrganicOliveShape
        variant="orb"
        className="hidden lg:block absolute -right-24 top-16 w-[380px] h-[380px]"
      />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-14 sm:mb-20 border-b border-[#798568]/25">
          <div className="inline-flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#798568]">
            <span className="w-2 h-2 rounded-full bg-[#798568]" />
            <span>02 // EXPERIENCE &amp; CREDENTIALS</span>
          </div>
          <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#29392D]/65">
            Academic Foundation &amp; Applied Engineering
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 space-y-1">
            <MaskedReveal>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#29392D]">
                Grounded in fundamentals.
              </h2>
            </MaskedReveal>
            <MaskedReveal delay={0.1}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#798568]">
                Tested in real systems.
              </h2>
            </MaskedReveal>
          </div>
          <Reveal delay={0.12} className="lg:col-span-5 flex items-end">
            <p className="text-base text-[#222222]/75 leading-relaxed">
              Bridging Computer Science &amp; Engineering (AI &amp; ML) academics at JECRC
              University with hands-on GenAI internship delivery and full stack engineering
              simulations.
            </p>
          </Reveal>
        </div>

        {/* Asymmetrical Split: Animated Vertical Timeline + Education/Certifications Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Animated Experience Timeline (7 cols) */}
          <div ref={timelineRef} className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#29392D] mb-6">
              <Briefcase className="w-4 h-4 text-[#798568]" />
              <span>Experience &amp; Engineering Timeline</span>
            </div>

            <div className="relative pl-7 sm:pl-10 space-y-8">
              {/* Background Static Track */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[1.5px] bg-[#798568]/25"
              />
              {/* Animated Scroll-Linked Olive Spine */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineProgress }}
                className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[#29392D] origin-top"
              />

              {EXPERIENCE.map((item, idx) => (
                <motion.article
                  key={item.organization + item.role}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.65, delay: idx * 0.12, ease: EASE_EDITORIAL }}
                  whileHover={{ y: -3 }}
                  className="relative bg-white border border-[#798568]/25 p-6 sm:p-8 shadow-[0_14px_40px_rgba(41,57,45,0.05)] hover:border-[#29392D] transition-all"
                >
                  {/* Animated Milestone Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[33px] top-8 w-4 h-4 rounded-full bg-[#F7F7F3] border-2 border-[#29392D] flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#798568]" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E6E1D5]">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.15em] px-3 py-1 bg-[#798568]/15 text-[#29392D] border border-[#798568]/25">
                      {item.type}
                    </span>
                    <span className="font-mono-tech text-xs text-[#798568]">{item.period}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#29392D]">
                    {item.role}
                  </h3>
                  <div className="font-mono-tech text-xs uppercase tracking-wider text-[#798568] mt-1 mb-4">
                    {item.organization} · {item.location}
                  </div>

                  <p className="text-sm sm:text-base text-[#222222]/80 leading-relaxed mb-5">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech text-[11px] px-3 py-1 bg-[#EFECE4]/80 text-[#29392D] border border-[#798568]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Education & Certifications Dossier (5 cols) */}
          <div className="lg:col-span-5 space-y-10">
            {/* Education */}
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#29392D]">
                <GraduationCap className="w-4 h-4 text-[#798568]" />
                <span>Academic Background</span>
              </div>

              <div className="space-y-4">
                {EDUCATION.map((edu, idx) => (
                  <motion.div
                    key={edu.institution}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE_EDITORIAL }}
                    whileHover={{ x: 4 }}
                    className={`p-6 border transition-colors ${
                      idx === 0
                        ? 'bg-[#29392D] text-[#F7F7F3] border-[#29392D]'
                        : 'bg-white text-[#222222] border-[#798568]/25'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                        {edu.institution}
                      </h3>
                      <span
                        className={`font-mono-tech text-[11px] shrink-0 ${
                          idx === 0 ? 'text-[#A5AE98]' : 'text-[#798568]'
                        }`}
                      >
                        {edu.period}
                      </span>
                    </div>
                    <p
                      className={`text-sm leading-snug ${
                        idx === 0 ? 'text-[#E5E7E0]/90' : 'text-[#222222]/80'
                      }`}
                    >
                      {edu.degree}
                    </p>
                    <div
                      className={`mt-3 pt-3 border-t flex items-center justify-between font-mono-tech text-[11px] ${
                        idx === 0
                          ? 'border-[#F7F7F3]/15 text-[#A5AE98]'
                          : 'border-[#E6E1D5] text-[#29392D]'
                      }`}
                    >
                      <span>{edu.location}</span>
                      <span className="font-semibold">{edu.score}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#29392D]">
                <Award className="w-4 h-4 text-[#798568]" />
                <span>Verified Certifications</span>
              </div>

              <div className="bg-white border border-[#798568]/25 divide-y divide-[#E6E1D5]">
                {CERTIFICATIONS.map((cert, idx) => (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_EDITORIAL }}
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-[#EFECE4]/50 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 font-medium text-sm text-[#222222]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#798568] shrink-0" />
                      {cert.title}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 bg-[#798568]/15 text-[#29392D] border border-[#798568]/25 shrink-0">
                      {cert.issuer}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
