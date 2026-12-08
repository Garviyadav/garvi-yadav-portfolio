import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Cpu, Database, Layers, Workflow } from 'lucide-react';
import { ABOUT_COPY } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../lib/motion';
import { MaskedReveal, OrganicOliveShape, Reveal } from './MotionPrimitives';
import aboutPortraitImg from '../assets/images/garvi-about.jpg';

const PILLAR_ICONS = [Layers, Cpu, Database, Workflow];

const AboutPortrait3D: React.FC = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateY = useSpring(rawX, { stiffness: 160, damping: 20 });
  const rotateX = useSpring(rawY, { stiffness: 160, damping: 20 });
  const backOffsetX = useTransform(rotateY, (v) => v * -1.4);
  const backOffsetY = useTransform(rotateX, (v) => v * 1.4);
  const floatOffsetX = useTransform(rotateY, (v) => v * 1.8);
  const floatOffsetY = useTransform(rotateX, (v) => v * -1.8);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set((px - 0.5) * 14);
    rawY.set((0.5 - py) * 12);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={cardRef}
      data-cursor="laptop"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1300 }}
      className="relative w-full max-w-[320px] sm:max-w-[345px] mx-auto py-6 px-4 select-none"
    >
      {/* Organic Olive Arch Backdrop Behind Portrait */}
      <OrganicOliveShape
        variant="arch"
        className="hidden sm:block absolute -top-16 -right-16 w-[340px] h-[340px] -z-0"
      />

      {/* Decorative Editorial Orbital Seal */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="hidden sm:flex items-center justify-center absolute -bottom-8 -left-10 w-24 h-24 rounded-full border border-dashed border-[#798568]/50 text-[#798568] z-0"
      >
        <span className="font-mono-tech text-[8px] uppercase tracking-[0.22em]">
          CSE · AI · ML
        </span>
      </motion.div>

      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, y: 26, rotateX: 5 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
        className="relative z-10"
      >
        {/* Back Architectural Olive/Forest Depth Plate */}
        <motion.div
          aria-hidden="true"
          style={{ x: backOffsetX, y: backOffsetY, z: -32 }}
          className="absolute -inset-2.5 sm:-inset-3.5 bg-[#29392D] border border-[#798568]/40 shadow-[0_28px_60px_rgba(41,57,45,0.22)]"
        />

        {/* Subtle Warm Sand Offset Frame */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(-14px)' }}
          className="absolute inset-1.5 translate-x-2.5 translate-y-2.5 border border-[#A5AE98]/70 bg-[#E6E1D5]/55"
        />

        {/* Primary 3D Portrait Plane — Original Photo As-Is (Zero Filters / Zero Enlargement) */}
        <div
          style={{ transform: 'translateZ(16px)' }}
          className="relative z-10 overflow-hidden bg-[#EFECE4] border border-[#222222]/15 shadow-[0_20px_50px_rgba(34,34,34,0.16)]"
        >
          <img
            src={aboutPortraitImg}
            alt="Garvi Yadav portrait"
            loading="lazy"
            className="w-full h-auto block"
          />
        </div>

        {/* Foreground Floating Depth Tag — Top Left */}
        <motion.div
          style={{ x: floatOffsetX, y: floatOffsetY, z: 56 }}
          className="hidden sm:block absolute -top-3 -left-3 sm:-left-5 z-30"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#FFFFFF]/95 backdrop-blur-md border border-[#798568]/30 shadow-lg font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#29392D]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#798568]" />
            <span>Garvi Yadav · 01</span>
          </motion.div>
        </motion.div>

        {/* Foreground Floating Depth Tag — Bottom Right */}
        <motion.div
          style={{ x: floatOffsetX, y: floatOffsetY, z: 68 }}
          className="absolute -bottom-3 right-0 sm:-right-4 z-30"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
            className="px-3.5 py-2 bg-[#29392D] text-[#F7F7F3] border border-[#A5AE98]/40 shadow-xl font-mono-tech text-[10px] uppercase tracking-[0.16em]"
          >
            Engineering × Intelligence
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const watermarkY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [35, -35],
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-36 bg-[#F7F7F3] border-b border-[#222222]/12 overflow-hidden"
    >
      {/* Subtle Ambient Warm Ivory & Olive Corner Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[55%] h-[75%] bg-gradient-to-bl from-[#E6E1D5]/45 via-[#798568]/[0.06] to-transparent"
      />

      {/* Parallax Editorial Watermark Number */}
      <motion.div
        style={{ y: watermarkY }}
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute -left-8 top-28 font-display font-bold text-[220px] leading-none text-[#798568]/[0.08] tracking-tighter"
      >
        01
      </motion.div>

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-14 sm:mb-20 border-b border-[#798568]/25">
          <div className="inline-flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#798568]">
            <span className="w-2 h-2 rounded-full bg-[#798568]" />
            <span>01 // ABOUT ME</span>
          </div>
          <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#29392D]/65">
            Engineering Identity &amp; Perspective
          </div>
        </div>

        {/* Asymmetrical Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative Column (7 cols for generous magazine measure) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-1">
              <MaskedReveal>
                <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#29392D]">
                  {ABOUT_COPY.headingLine1}
                </h2>
              </MaskedReveal>
              <MaskedReveal delay={0.1}>
                <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#798568]">
                  {ABOUT_COPY.headingLine2}
                </h2>
              </MaskedReveal>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-[#798568]/40 space-y-5 text-base sm:text-[17px] text-[#222222]/82 leading-[1.78] max-w-2xl">
              {ABOUT_COPY.paragraphs.map((para, idx) => (
                <Reveal key={idx} delay={0.08 * idx} y={16}>
                  <p
                    className={
                      idx === ABOUT_COPY.paragraphs.length - 1
                        ? 'font-display font-semibold text-[#29392D] tracking-tight text-xl pt-3 flex items-center gap-3'
                        : ''
                    }
                  >
                    {idx === ABOUT_COPY.paragraphs.length - 1 && (
                      <span className="inline-block w-6 h-[1.5px] bg-[#798568]" />
                    )}
                    <span>{para}</span>
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Column: Compact 3D Un-filtered Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <AboutPortrait3D />
            <Reveal delay={0.2} className="mt-5 flex items-center gap-3 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#798568]">
              <span className="w-4 h-[1px] bg-[#798568]/60" />
              <span>Jaipur · Building Globally</span>
              <span className="w-4 h-[1px] bg-[#798568]/60" />
            </Reveal>
          </div>
        </div>

        {/* Asymmetrical Editorial Focus Strips (Replacing Plain 4-Box Grid) */}
        <div className="mt-20 sm:mt-24 pt-12 border-t border-[#798568]/25">
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#798568]">
              Core Engineering Pillars
            </span>
            <span className="font-mono-tech text-[11px] text-[#29392D]/60">01 — 04</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {ABOUT_COPY.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index];
              const isOffset = index % 2 === 1;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: EASE_EDITORIAL }}
                  whileHover={{ x: 4 }}
                  className={`group relative overflow-hidden p-6 sm:p-7 border border-[#798568]/25 transition-all duration-300 ${
                    isOffset
                      ? 'bg-[#EFECE4]/70 hover:bg-[#29392D] hover:text-[#F7F7F3]'
                      : 'bg-white hover:bg-[#29392D] hover:text-[#F7F7F3]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="font-display text-2xl font-bold text-[#798568] group-hover:text-[#A5AE98] transition-colors">
                        {pillar.index}
                      </span>
                      <div className="w-9 h-9 rounded-full border border-[#798568]/30 group-hover:border-[#A5AE98]/40 flex items-center justify-center text-[#29392D] group-hover:text-[#F7F7F3] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#798568] opacity-50 group-hover:opacity-100 group-hover:text-[#A5AE98] transition-all" />
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight mt-5 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm opacity-75 leading-relaxed">{pillar.caption}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
