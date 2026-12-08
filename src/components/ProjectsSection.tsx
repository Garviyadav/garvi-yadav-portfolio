import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectFilter } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../lib/motion';
import { GitHubIcon } from './Icons';
import { MaskedReveal, OrganicOliveShape, Reveal } from './MotionPrimitives';
import { ProjectMockup } from './ProjectMockups';

const FILTERS: ProjectFilter[] = [
  'All Projects',
  'Artificial Intelligence',
  'Full Stack',
  'Data Science',
  'Cybersecurity',
  'Experimental Concepts',
];

const STATUS_BADGE_STYLES: Record<string, string> = {
  live: 'bg-[#29392D] text-[#F7F7F3] border-[#29392D]',
  completed: 'bg-[#E5E7E0] text-[#29392D] border-[#798568]/40',
  'in-development': 'bg-[#F7F7F3] text-[#798568] border-[#798568]',
  concept: 'bg-transparent text-[#222222]/75 border-[#222222]/30 border-dashed',
};

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All Projects');

  const visibleProjects = PROJECTS.filter((p) => p.filterTags.includes(activeFilter));

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 lg:py-36 bg-[#F7F7F3] border-b border-[#222222]/12 overflow-hidden"
    >
      <OrganicOliveShape
        variant="arch"
        className="hidden lg:block absolute -right-24 top-24 w-[420px] h-[420px]"
      />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-14 border-b border-[#798568]/25">
          <div className="inline-flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#798568]">
            <span className="w-2 h-2 rounded-full bg-[#798568]" />
            <span>04 // SELECTED PROJECTS</span>
          </div>
          <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#29392D]/65">
            Showing {visibleProjects.length} of {PROJECTS.length} Works
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-7">
            <MaskedReveal>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.05] text-[#29392D]">
                Engineering ideas into reality.
              </h2>
            </MaskedReveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 flex items-end">
            <p className="text-base sm:text-lg text-[#222222]/75 leading-relaxed">
              A collection of projects exploring artificial intelligence, software engineering,
              cybersecurity and data-driven innovation.
            </p>
          </Reveal>
        </div>

        {/* Category Filters with Animated Active Pill */}
        <div className="flex flex-wrap gap-2 pb-12 mb-16 border-b border-[#798568]/25">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`relative px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.13em] border transition-colors cursor-pointer ${
                  active
                    ? 'text-[#F7F7F3] border-[#29392D]'
                    : 'bg-white/60 text-[#222222]/75 border-[#798568]/25 hover:border-[#29392D] hover:text-[#29392D]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#29392D] -z-0"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Alternating Multi-Device Editorial Project Spreads */}
        <AnimatePresence mode="popLayout">
          <div className="space-y-24 sm:space-y-36">
            {visibleProjects.map((project, idx) => {
              const mockupFirst = idx % 2 === 1;
              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                  className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      mockupFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-4xl sm:text-5xl font-bold text-[#798568]/85">
                        {project.number}
                      </span>
                      <span
                        className={`font-mono-tech text-[10px] uppercase tracking-[0.14em] px-3 py-1 border ${
                          STATUS_BADGE_STYLES[project.statusTone]
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div>
                      <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#798568] mb-2">
                        {project.category}
                      </div>
                      <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#29392D]">
                        {project.name}
                      </h3>
                      <p className="font-display text-lg font-medium text-[#798568] mt-1.5">
                        {project.headline}
                      </p>
                    </div>

                    <p className="text-base text-[#222222]/78 leading-relaxed">
                      {project.description}
                    </p>

                    {project.highlightNote && (
                      <div className="p-3.5 bg-[#EFECE4] border-l-2 border-[#29392D] text-xs text-[#222222]/85 leading-relaxed">
                        {project.highlightNote}
                      </div>
                    )}

                    {/* Capabilities Preview */}
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#222222]/55 mb-2.5">
                        {project.capabilitiesHeading}
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-[#222222]/80">
                        {project.capabilities.slice(0, 4).map((cap) => (
                          <li key={cap} className="flex items-start gap-2">
                            <span className="text-[#798568] mt-1">•</span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] px-3 py-1 bg-[#EFECE4]/90 text-[#29392D] border border-[#798568]/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-2 px-5 py-3 bg-[#29392D] text-[#F7F7F3] hover:bg-[#1e2a21] font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors"
                        >
                          View Case Study
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </motion.div>

                      {project.liveUrl && (
                        <motion.a
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 border border-[#798568]/45 text-[#29392D] hover:border-[#29392D] hover:bg-[#EFECE4] font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors"
                        >
                          Live Demo
                          <ExternalLink className="w-3.5 h-3.5" />
                        </motion.a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-3 border border-[#222222]/20 text-[#222222] hover:border-[#29392D] font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors"
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Multi-Device Laptop + Floating Smartphone Column */}
                  <div
                    className={`lg:col-span-7 ${
                      mockupFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <ProjectMockup project={project} align={mockupFirst ? 'left' : 'right'} />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </AnimatePresence>
      </div>
    </section>
  );
};
