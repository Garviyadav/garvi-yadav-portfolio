import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Cpu, Database, Layers, Workflow } from 'lucide-react';
import { ABOUT_COPY } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../lib/motion';
import { Reveal } from './MotionPrimitives';

const PILLAR_ICONS = [Layers, Cpu, Database, Workflow];

const AboutPortrait3D: React.FC = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const rotateY = useSpring(rawX, { stiffness: 160, damping: 20 });
  const rotateX = useSpring(rawY, { stiffness: 160, damping: 20 });
  const backOffsetX = useTransform(rotateY, (v) => v * -1.4);
  const backOffsetY = useTransform(rotateX, (v) => v * 1.4);
  const floatOffsetX = useTransform(rotateY, (v) => v * 1.8);
  const floatOffsetY = useTransform(rotateX, (v) => v * -1.8);

  const smoothSheenX = useSpring(sheenX, { stiffness: 140, damping: 24 });
  const smoothSheenY = useSpring(sheenY, { stiffness: 140, damping: 24 });
  const glare = useMotionTemplate`radial-gradient(circle at ${smoothSheenX}% ${smoothSheenY}%, rgba(247, 247, 243, 0.24) 0%, rgba(165, 174, 152, 0.06) 40%, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set((px - 0.5) * 16);
    rawY.set((0.5 - py) * 14);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    sheenX.set(50);
    sheenY.set(30);
  };

  return (
    <div
      ref={cardRef}
      data-cursor="laptop"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1300 }}
      className="relative w-full max-w-[520px] mx-auto lg:ml-auto py-4 px-3 sm:px-6 select-none"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, y: 30, rotateX: 6 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
        className="relative"
      >
        {/* Back Architectural Olive/Forest Depth Plate */}
        <motion.div
          aria-hidden="true"
          style={{ x: backOffsetX, y: backOffsetY, z: -36 }}
          className="absolute -inset-3 sm:-inset-4 bg-[#29392D] border border-[#798568]/40 shadow-[0_32px_70px_rgba(41,57,45,0.24)]"
        />

        {/* Secondary Sage Offset Frame */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(-16px)' }}
          className="absolute inset-1.5 translate-x-3 translate-y-3 border border-[#798568]/60 bg-[#798568]/15"
        />

        {/* Primary 3D Portrait Plane */}
        <div
          style={{ transform: 'translateZ(16px)' }}
          className="relative z-10 overflow-hidden bg-[#E5E7E0] border border-[#222222]/15 shadow-[0_24px_60px_rgba(34,34,34,0.20)] group"
        >
          <motion.img
            src="/images/garvi-about.jpg"
            alt="Garvi Yadav editorial portrait in black blazer"
            loading="lazy"
            whileHover={{ scale: 1.035 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="w-full aspect-[777/840] object-cover object-top block"
          />

          {/* Subtle Olive Tone Vignette at Base */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#29392D]/65 via-[#29392D]/20 to-transparent" />

          {/* Cursor-Reactive Glass Reflection Sweep */}
          <motion.div
            aria-hidden="true"
            style={{ background: glare }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Precision Corner Reticles */}
          <span className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-[#F7F7F3]/75" />
          <span className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t border-r border-[#F7F7F3]/75" />
          <span className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#F7F7F3]/75" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#F7F7F3]/75" />
        </div>

        {/* Foreground Floating Depth Tag — Top Left */}
        <motion.div
          style={{ x: floatOffsetX, y: floatOffsetY, z: 60 }}
          className="hidden sm:block absolute -top-3 -left-2 sm:-left-5 z-30"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center gap-2 px-3.5 py-2 bg-[#F7F7F3]/95 backdrop-blur-md border border-[#222222]/15 shadow-lg font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#29392D]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#798568]" />
            <span>Garvi Yadav · 01</span>
          </motion.div>
        </motion.div>

        {/* Foreground Floating Depth Tag — Bottom Right */}
        <motion.div
          style={{ x: floatOffsetX, y: floatOffsetY, z: 72 }}
          className="absolute -bottom-3 right-2 sm:-right-4 z-30"
        >
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
            className="px-4 py-2.5 bg-[#29392D] text-[#F7F7F3] border border-[#A5AE98]/35 shadow-xl font-mono-tech text-[10px] uppercase tracking-[0.16em]"
          >
            Engineering × Intelligence
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 lg:py-32 bg-[#F7F7F3] border-b border-[#222222]/12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-12 sm:mb-16 border-b border-[#222222]/12">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#798568]">
            01 // ABOUT ME
          </div>
          <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#222222]/60">
            Engineering Identity &amp; Perspective
          </div>
        </div>

        {/* Two-Column Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative Column */}
          <Reveal className="lg:col-span-6 space-y-8">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#222222]">
              {ABOUT_COPY.headingLine1}
              <br />
              <span className="text-[#798568]">{ABOUT_COPY.headingLine2}</span>
            </h2>

            <div className="space-y-5 text-base sm:text-[17px] text-[#222222]/82 leading-[1.75]">
              {ABOUT_COPY.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === ABOUT_COPY.paragraphs.length - 1
                      ? 'font-display font-semibold text-[#29392D] tracking-tight text-lg pt-2'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Right Column: Multi-Layered 3D Motion Portrait */}
          <div className="lg:col-span-6">
            <AboutPortrait3D />
          </div>
        </div>

        {/* Four Engineering Focus Pillars */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-[#222222]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ABOUT_COPY.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: EASE_EDITORIAL }}
                whileHover={{ y: -4 }}
                className="group p-6 bg-[#F7F7F3] border border-[#222222]/12 hover:border-[#29392D] hover:bg-[#E5E7E0]/45 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-tech text-xs text-[#798568]">{pillar.index}</span>
                  <Icon className="w-4 h-4 text-[#29392D]/70 group-hover:text-[#29392D] transition-colors" />
                </div>
                <h3 className="font-display text-lg font-bold tracking-tight text-[#222222] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#222222]/70 leading-relaxed">{pillar.caption}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
