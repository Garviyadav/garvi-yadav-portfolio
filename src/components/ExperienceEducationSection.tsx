import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../lib/motion';
import { Reveal } from './MotionPrimitives';

export const ExperienceEducationSection: React.FC = () => {
  return (
    <section
      id="background"
      className="py-20 sm:py-28 lg:py-32 bg-[#F7F7F3] border-b border-[#222222]/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-12 border-b border-[#222222]/12">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#798568]">
            02 // EXPERIENCE &amp; CREDENTIALS
          </div>
          <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#222222]/60">
            Academic Foundation &amp; Applied Engineering
          </div>
        </div>

        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#222222]">
              Grounded in fundamentals.
              <br />
              <span className="text-[#798568]">Tested in real systems.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-base text-[#222222]/75 leading-relaxed">
              Bridging Computer Science &amp; Engineering (AI &amp; ML) academics at JECRC
              University with hands-on GenAI internship delivery and full stack engineering
              simulations.
            </p>
          </div>
        </Reveal>

        {/* Two-Column Split: Experience & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#29392D]">
              <Briefcase className="w-4 h-4 text-[#798568]" />
              <span>Experience &amp; Engineering Programs</span>
            </div>

            <div className="space-y-4">
              {EXPERIENCE.map((item, idx) => (
                <motion.article
                  key={item.organization + item.role}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE_EDITORIAL }}
                  whileHover={{ y: -3 }}
                  className="bg-white border border-[#222222]/12 p-6 sm:p-8 hover:border-[#29392D] transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#222222]/10">
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 bg-[#E5E7E0] text-[#29392D]">
                        {item.type}
                      </span>
                    </div>
                    <span className="font-mono-tech text-xs text-[#798568]">{item.period}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#222222]">
                    {item.role}
                  </h3>
                  <div className="font-mono-tech text-xs uppercase tracking-wider text-[#29392D] mt-1 mb-4">
                    {item.organization} · {item.location}
                  </div>

                  <p className="text-sm sm:text-base text-[#222222]/80 leading-relaxed mb-5">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech text-[11px] px-3 py-1 bg-[#F7F7F3] border border-[#222222]/12 text-[#222222]/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Education & Certifications Column */}
          <div className="lg:col-span-5 space-y-8">
            {/* Education */}
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#29392D]">
                <GraduationCap className="w-4 h-4 text-[#798568]" />
                <span>Education</span>
              </div>

              <div className="space-y-4">
                {EDUCATION.map((edu, idx) => (
                  <motion.div
                    key={edu.institution}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE_EDITORIAL }}
                    className="p-6 bg-[#E5E7E0]/55 border border-[#222222]/12"
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h3 className="font-display text-lg font-bold text-[#222222]">
                        {edu.institution}
                      </h3>
                      <span className="font-mono-tech text-[11px] text-[#798568] shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-[#222222]/80 leading-snug">{edu.degree}</p>
                    <div className="mt-3 pt-3 border-t border-[#222222]/10 flex items-center justify-between font-mono-tech text-[11px] text-[#29392D]">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {CERTIFICATIONS.map((cert, idx) => (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_EDITORIAL }}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between gap-3 px-4 py-3 bg-white border border-[#222222]/12 hover:border-[#29392D] transition-colors"
                  >
                    <span className="font-medium text-sm text-[#222222]">{cert.title}</span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 bg-[#29392D] text-[#F7F7F3] shrink-0">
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
