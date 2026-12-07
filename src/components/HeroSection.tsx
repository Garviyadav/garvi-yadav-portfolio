import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Mail, Upload } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { EASE_EDITORIAL } from '../lib/motion';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [customPortraitUrl, setCustomPortraitUrl] = useState<string>('/images/garvi-portrait.png');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ['start start', 'end start'],
  });

  const nameY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  // Cursor-reactive parallax depth on portrait & QR badge
  const cursorRawX = useMotionValue(0);
  const cursorRawY = useMotionValue(0);
  const portraitShiftX = useSpring(cursorRawX, { stiffness: 120, damping: 24 });
  const portraitShiftY = useSpring(cursorRawY, { stiffness: 120, damping: 24 });
  const badgeShiftX = useTransform(portraitShiftX, (v) => v * -1.4);
  const badgeShiftY = useTransform(portraitShiftY, (v) => v * -1.4);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroStageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    cursorRawX.set(nx * 14);
    cursorRawY.set(ny * 10);
  };

  const handleHeroMouseLeave = () => {
    cursorRawX.set(0);
    cursorRawY.set(0);
  };

  const handlePortraitPreview = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomPortraitUrl(url);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroStageRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative bg-[#F7F7F3] text-[#222222] pt-20 sm:pt-24 overflow-hidden"
    >
      {/* EDITORIAL MERGED CANVAS: Off-white top + Olive #798568 Giant Typography merging seamlessly into #798568 Portrait Backdrop */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6">
        <div className="relative bg-[#F7F7F3]">
          {/* Small Technical Labels Above & Around the Oversized Name */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_EDITORIAL }}
            className="grid grid-cols-3 items-end gap-2 px-2 sm:px-8 mb-0.5 relative z-20"
          >
            <div className="pl-[14%] sm:pl-[22%] font-sans text-[11px] sm:text-xs font-medium leading-tight text-[#222222]">
              Full Stack
              <br />
              Developer
            </div>
            <div className="text-center font-sans text-[11px] sm:text-xs font-medium leading-tight text-[#222222]">
              AI
              <br />
              Engineer
            </div>
            <div className="text-right pr-[2%] font-mono-tech text-[10px] sm:text-xs tracking-wide text-[#222222]/85">
              {PROFILE.location}
            </div>
          </motion.div>

          {/* MERGE HORIZON CONTAINER */}
          <div className="relative select-none">
            {/* LAYER 1 (BACK, z-10): Solid Olive "GARVI" Letters Behind Portrait */}
            <div className="relative z-10 flex justify-center overflow-hidden">
              <motion.span
                style={{ y: nameY }}
                initial={{ y: '45%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: EASE_EDITORIAL }}
                className="font-display font-extrabold uppercase text-[#798568] tracking-[-0.055em] leading-[0.76] text-[31vw] sm:text-[30vw] lg:text-[28vw] xl:text-[395px] whitespace-nowrap block translate-y-[0.04em]"
                aria-label="GARVI"
              >
                {PROFILE.firstName}
              </motion.span>
            </div>

            {/* LAYER 2 (MIDDLE, z-20): Olive Block + Portrait Rising Into "GARVI" */}
            <motion.div
              id="hero-olive-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: EASE_EDITORIAL }}
              className="relative z-20 bg-[#798568] w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[435px] flex items-end justify-center"
            >
              {/* PORTRAIT SUBJECT RISING INTO "GARVI" */}
              <motion.div
                style={{ y: portraitY, x: portraitShiftX }}
                initial={{ opacity: 0, y: 36, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.3, ease: EASE_EDITORIAL }}
                className="relative z-30 -mt-24 sm:-mt-38 lg:-mt-52 w-[310px] sm:w-[430px] lg:w-[530px] aspect-[680/778] flex items-end justify-center pointer-events-none"
              >
                <motion.img
                  style={{ y: portraitShiftY }}
                  src={customPortraitUrl}
                  alt="Garvi Yadav portrait merged with GARVI typography"
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(25,36,27,0.28)]"
                />
              </motion.div>

              {/* Right-side Editorial Matrix / Connect Badge */}
              <motion.div
                style={{ x: badgeShiftX, y: badgeShiftY }}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.45, ease: EASE_EDITORIAL }}
                className="hidden md:flex flex-col items-center gap-2 absolute right-8 lg:right-12 top-8 lg:top-12 z-30"
              >
                <motion.a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.06, rotate: 1 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Engineering profile quick link"
                  className="w-20 h-20 lg:w-24 lg:h-24 bg-[#F7F7F3] p-2.5 shadow-lg transition-shadow hover:shadow-xl"
                  title="Explore Garvi Yadav's Engineering Profile"
                >
                  <svg viewBox="0 0 64 64" className="w-full h-full text-[#222222]" fill="currentColor">
                    <rect x="4" y="4" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="10" y="10" width="6" height="6" />
                    <rect x="42" y="4" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="48" y="10" width="6" height="6" />
                    <rect x="4" y="42" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="10" y="48" width="6" height="6" />
                    <rect x="28" y="6" width="6" height="6" />
                    <rect x="28" y="18" width="6" height="12" />
                    <rect x="6" y="28" width="12" height="6" />
                    <rect x="24" y="34" width="14" height="6" />
                    <rect x="42" y="28" width="8" height="8" />
                    <rect x="54" y="28" width="6" height="14" />
                    <rect x="28" y="46" width="8" height="14" />
                    <rect x="42" y="44" width="10" height="6" />
                    <rect x="48" y="54" width="12" height="6" />
                  </svg>
                </motion.a>
                <span className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#F7F7F3]/85">
                  AI × FULL STACK
                </span>
              </motion.div>

              {/* Left-side Editorial Tag inside Olive Canvas */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.45, ease: EASE_EDITORIAL }}
                className="hidden lg:block absolute left-10 top-10 z-30 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#F7F7F3]/85 leading-relaxed"
              >
                <div>ENGINEERING PORTFOLIO</div>
                <div className="text-[#E5E7E0]/75">SYSTEMS × APPLIED AI</div>
              </motion.div>

              {/* Replaceable Portrait Upload Trigger */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePortraitPreview}
                className="hidden"
                aria-label="Upload custom editorial portrait preview"
              />
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-4 right-4 sm:right-6 z-40 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#29392D]/80 hover:bg-[#29392D] text-[#F7F7F3] border border-[#F7F7F3]/25 font-mono-tech text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                title="Upload a custom cutout PNG or portrait photo to preview"
              >
                <Upload className="w-3 h-3" />
                Change Photo
              </motion.button>
            </motion.div>

            {/* LAYER 3 (FRONT, z-30): Semi-translucent Olive "GARVI" Merge Over Upper Hair/Crown so Subject Appears Behind & Merged Through the Letters */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 z-30 flex justify-center overflow-hidden"
            >
              <motion.span
                style={{
                  y: nameY,
                  color: 'rgba(121, 133, 104, 0.72)',
                  WebkitTextStroke: '1.5px rgba(121, 133, 104, 0.92)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.85) 52%, rgba(0,0,0,0.22) 86%, rgba(0,0,0,0) 100%)',
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.85) 52%, rgba(0,0,0,0.22) 86%, rgba(0,0,0,0) 100%)',
                }}
                initial={{ y: '45%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: EASE_EDITORIAL }}
                className="font-display font-extrabold uppercase tracking-[-0.055em] leading-[0.76] text-[31vw] sm:text-[30vw] lg:text-[28vw] xl:text-[395px] whitespace-nowrap block translate-y-[0.04em]"
              >
                {PROFILE.firstName}
              </motion.span>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Off-White Editorial Headline & Actions */}
      <div className="bg-[#F7F7F3] border-b border-[#222222]/12 py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: EASE_EDITORIAL }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3 mb-4 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#798568]">
                <span className="w-8 h-[1px] bg-[#798568]" />
                <span>Software Architecture &amp; Applied AI</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.05] text-[#222222]">
                {PROFILE.heroHeadline}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE_EDITORIAL }}
              className="lg:col-span-5 space-y-6"
            >
              <p className="text-base sm:text-lg text-[#222222]/78 leading-relaxed">
                {PROFILE.heroSubtext}
              </p>

              {/* Three Functional Actions + GitHub & LinkedIn Icons */}
              <div className="flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#29392D] text-[#F7F7F3] hover:bg-[#1f2c22] font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  Explore My Work
                  <ArrowDownRight className="w-4 h-4" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#222222]/25 text-[#222222] hover:border-[#29392D] hover:bg-[#E5E7E0]/60 font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Résumé
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-transparent text-[#29392D] hover:border-[#29392D]/30 hover:bg-[#E5E7E0]/40 font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Get in Touch
                </motion.button>

                <div className="flex items-center gap-2 ml-auto sm:ml-2 pl-2 border-l border-[#222222]/15">
                  <motion.a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label="GitHub profile"
                    className="w-10 h-10 rounded-full border border-[#222222]/20 flex items-center justify-center text-[#222222] hover:bg-[#29392D] hover:text-[#F7F7F3] hover:border-[#29392D] transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label="LinkedIn profile"
                    className="w-10 h-10 rounded-full border border-[#222222]/20 flex items-center justify-center text-[#222222] hover:bg-[#29392D] hover:text-[#F7F7F3] hover:border-[#29392D] transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
