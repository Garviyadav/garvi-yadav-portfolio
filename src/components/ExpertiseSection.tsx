import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Server,
  Wrench,
} from 'lucide-react';
import { ADDITIONAL_EXPOSURE, CORE_SKILLS } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../lib/motion';
import { Reveal } from './MotionPrimitives';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Code2,
  backend: Server,
  ai: Cpu,
  ml: BarChart3,
  databases: Database,
  tools: Wrench,
};

export const ExpertiseSection: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    'frontend',
    'backend',
    'ai',
    'ml',
    'databases',
    'tools',
  ]);

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allExpanded = expandedIds.length === CORE_SKILLS.length;

  return (
    <section id="expertise" className="py-20 sm:py-28 lg:py-32 bg-[#E5E7E0]/45 border-b border-[#222222]/12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-12 border-b border-[#222222]/12">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#798568]">
            03 // TECHNICAL EXPERTISE
          </div>
          <button
            type="button"
            onClick={() =>
              setExpandedIds(allExpanded ? [] : CORE_SKILLS.map((category) => category.id))
            }
            className="self-start sm:self-auto font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#29392D] underline underline-offset-4 hover:text-[#798568] cursor-pointer"
          >
            {allExpanded ? 'Collapse All Categories' : 'Expand All Categories'}
          </button>
        </div>

        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.05] text-[#222222]">
              Behind everything I build.
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-base text-[#222222]/75 leading-relaxed">
              A focused engineering toolkit spanning modern web architecture, backend APIs,
              generative &amp; agentic AI systems, and statistical machine learning—presented cleanly
              without arbitrary percentage bars.
            </p>
          </div>
        </Reveal>

        {/* Expandable Editorial Category Rows */}
        <div className="border-t border-[#222222]/15">
          {CORE_SKILLS.map((category, idx) => {
            const isOpen = expandedIds.includes(category.id);
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                className="border-b border-[#222222]/15 transition-colors duration-200 hover:bg-[#F7F7F3]/75"
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  aria-expanded={isOpen}
                  className="w-full py-6 sm:py-8 px-2 sm:px-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4 sm:gap-8">
                    <span className="font-mono-tech text-xs sm:text-sm text-[#798568] w-7">
                      {category.index}
                    </span>
                    <div className="w-10 h-10 rounded-full border border-[#222222]/15 flex items-center justify-center bg-[#F7F7F3] text-[#29392D] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#222222]">
                        {category.title}
                      </h3>
                      <p className="hidden sm:block text-sm text-[#222222]/65 mt-0.5">
                        {category.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="hidden md:inline font-mono-tech text-[11px] uppercase tracking-widest text-[#798568]">
                      {category.skills.length} Technologies
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border border-[#222222]/15 flex items-center justify-center transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-[#29392D] text-[#F7F7F3] border-[#29392D]' : 'text-[#222222]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 sm:px-4 pb-8 pt-1 sm:pl-[6.5rem]">
                        <p className="sm:hidden text-sm text-[#222222]/70 mb-4">{category.summary}</p>
                        <div className="flex flex-wrap gap-2.5">
                          {category.skills.map((skill, sIdx) => (
                            <motion.span
                              key={skill}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.25, delay: sIdx * 0.025 }}
                              whileHover={{ y: -2 }}
                              className="inline-flex items-center px-4 py-2 bg-[#F7F7F3] border border-[#222222]/14 text-sm font-medium text-[#222222] hover:border-[#29392D] hover:bg-[#29392D] hover:text-[#F7F7F3] transition-colors duration-200 cursor-default"
                            >
                              {skill}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Distinctly Separated Additional Technical Exposure */}
        <Reveal className="mt-14 p-6 sm:p-8 bg-[#F7F7F3] border border-[#222222]/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#798568] mb-2">
              Complementary Stack // Distinct from Core Expertise
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#222222]">
              {ADDITIONAL_EXPOSURE.title}
            </h3>
            <p className="text-sm text-[#222222]/70 mt-1">{ADDITIONAL_EXPOSURE.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            {ADDITIONAL_EXPOSURE.skills.map((skill) => (
              <span
                key={skill}
                className="font-mono-tech text-xs uppercase tracking-[0.12em] px-4 py-2.5 border border-[#798568]/45 text-[#29392D] bg-[#E5E7E0]/55"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
