import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { EASE_EDITORIAL } from '../lib/motion';

interface NavbarProps {
  onOpenResume: () => void;
  variant?: 'hero' | 'page';
}

const NAV_ITEMS = [
  { num: '01', label: 'About', target: 'about' },
  { num: '02', label: 'Experience & Education', target: 'background' },
  { num: '03', label: 'Expertise', target: 'expertise' },
  { num: '04', label: 'Selected Projects', target: 'projects' },
  { num: '05', label: 'Capabilities', target: 'capabilities' },
  { num: '06', label: 'Contact', target: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavigate = (sectionId: string) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F7F3]/95 backdrop-blur-md border-b border-[#222222]/10 py-3.5'
            : 'bg-[#F7F7F3]/90 backdrop-blur-sm py-4 sm:py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Upper-left: Circular Hamburger Menu + Identity & Availability */}
          <div className="flex items-center gap-3.5 sm:gap-5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-[#222222]/25 bg-[#F7F7F3] text-[#222222] hover:bg-[#29392D] hover:text-[#F7F7F3] hover:border-[#29392D] transition-colors duration-300 cursor-pointer shrink-0"
            >
              <span className="flex flex-col gap-1.5 w-4">
                <span className="block h-[1.5px] w-full bg-current" />
                <span className="block h-[1.5px] w-3/4 bg-current" />
              </span>
            </motion.button>

            <button
              type="button"
              onClick={() => {
                if (location.pathname !== '/') navigate('/');
                else window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#222222] cursor-pointer"
            >
              {PROFILE.fullName}
            </button>

            <span className="hidden md:inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-wider uppercase px-3 py-1 rounded-full border border-[#29392D]/20 text-[#29392D] bg-[#E5E7E0]/60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {PROFILE.availability}
            </span>
          </div>

          {/* Upper-right: Minimal Links, Résumé & ©2026 */}
          <div className="flex items-center gap-3 sm:gap-5">
            <nav className="hidden lg:flex items-center gap-6 mr-1">
              {[
                { label: 'About', target: 'about' },
                { label: 'Experience', target: 'background' },
                { label: 'Expertise', target: 'expertise' },
                { label: 'Selected Projects', target: 'projects' },
                { label: 'Capabilities', target: 'capabilities' },
              ].map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleNavigate(item.target)}
                  className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#222222]/70 hover:text-[#222222] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] px-3.5 py-2 rounded-full border border-[#222222]/20 text-[#222222] hover:bg-[#29392D] hover:text-[#F7F7F3] hover:border-[#29392D] transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              Résumé
            </motion.button>

            <span className="font-mono-tech text-xs font-medium text-[#222222]">
              {PROFILE.copyright}
            </span>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Animated Editorial Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-4%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-3%' }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-50 bg-[#29392D] text-[#F7F7F3] flex flex-col justify-between p-5 sm:p-8 lg:p-10 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="flex items-center justify-between border-b border-[#F7F7F3]/15 pb-4">
              <div className="flex items-center gap-4">
                <span className="font-display text-sm font-semibold tracking-[0.16em] uppercase">
                  {PROFILE.fullName}
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#A5AE98]">
                  {PROFILE.location}
                </span>
              </div>

              <motion.button
                type="button"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full border border-[#F7F7F3]/35 flex items-center justify-center hover:bg-[#F7F7F3] hover:text-[#29392D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            <nav className="my-auto py-4">
              <ul className="space-y-1.5 sm:space-y-2.5">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.target}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.06 + idx * 0.05, ease: EASE_EDITORIAL }}
                    className="border-b border-[#F7F7F3]/10 pb-2 sm:pb-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => handleNavigate(item.target)}
                      className="group w-full flex items-baseline justify-between text-left cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-8">
                        <span className="font-mono-tech text-xs sm:text-sm text-[#A5AE98]">
                          {item.num}
                        </span>
                        <span className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight group-hover:translate-x-3 transition-transform duration-300">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-[#A5AE98] opacity-60 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </button>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#F7F7F3]/15">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#E5E7E0]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {PROFILE.availability}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenResume();
                  }}
                  className="font-mono-tech text-xs uppercase tracking-widest underline underline-offset-4 text-[#A5AE98] hover:text-[#F7F7F3] cursor-pointer"
                >
                  Download Résumé
                </button>
              </div>

              <div className="flex items-center gap-5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#E5E7E0] hover:text-white"
                >
                  <GitHubIcon className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#E5E7E0] hover:text-white"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  LinkedIn
                </a>
                <span className="font-mono-tech text-xs text-[#A5AE98]">{PROFILE.copyright}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
