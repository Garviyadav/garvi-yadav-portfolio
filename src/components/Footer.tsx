import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-[#29392D] text-[#E5E7E0] pt-14 pb-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#F7F7F3]/12">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A5AE98] mb-2">
              Software Engineer · Full Stack &amp; AI
            </div>
            <div className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#F7F7F3]">
              {PROFILE.fullName}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#E5E7E0]/85 hover:text-[#F7F7F3] transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#E5E7E0]/85 hover:text-[#F7F7F3] transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
              LinkedIn
            </a>

            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.94 }}
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-10 h-10 rounded-full border border-[#F7F7F3]/30 flex items-center justify-center text-[#F7F7F3] hover:bg-[#F7F7F3] hover:text-[#29392D] transition-colors cursor-pointer ml-2"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A5AE98]">
          <span>{PROFILE.copyright} {PROFILE.fullName}</span>
          <span>React · TypeScript · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
};
