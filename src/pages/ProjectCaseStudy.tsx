import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ExternalLink, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectMockup } from '../components/ProjectMockups';

export const ProjectCaseStudy: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[currentIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!project) {
    return (
      <main className="min-h-screen bg-[#F7F7F3] pt-36 pb-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#798568]">
            404 // CASE STUDY NOT FOUND
          </div>
          <h1 className="font-display text-4xl font-bold text-[#222222]">
            This project dossier does not exist.
          </h1>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#29392D] text-[#F7F7F3] font-mono-tech text-xs uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Portfolio
          </Link>
        </div>
      </main>
    );
  }

  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <main className="min-h-screen bg-[#F7F7F3] text-[#222222] pt-28 sm:pt-32 pb-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#222222]/12">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#29392D] hover:text-[#798568] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Selected Projects
          </Link>

          <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#798568]">
            Case Study {project.number} // {project.status}
          </div>
        </div>

        {/* Case Study Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-8 space-y-4">
            <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#798568]">
              {project.category}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.06]">
              {project.name}
            </h1>
            <p className="font-display text-xl sm:text-2xl text-[#29392D] font-medium">
              {project.headline}
            </p>
            <p className="text-base sm:text-lg text-[#222222]/80 leading-relaxed max-w-2xl pt-2">
              {project.description}
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#E5E7E0]/60 border border-[#222222]/12 p-6 space-y-5 self-start">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#798568] mb-1">
                Project Status
              </div>
              <div className="font-display font-semibold text-base text-[#29392D]">
                {project.status}
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#798568] mb-2">
                Technology Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-[11px] px-2.5 py-1 bg-[#F7F7F3] border border-[#222222]/12"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#29392D] text-[#F7F7F3] hover:bg-[#1e2a21] font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors"
              >
                Open Live Deployment
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Disclaimer / Experimental Note if Present */}
        {project.caseStudy.disclaimer && (
          <div className="mb-12 p-5 bg-[#E5E7E0] border-l-4 border-[#29392D] text-sm text-[#222222]/85">
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#29392D] block mb-1">
              Transparency &amp; Scope Notice
            </span>
            {project.caseStudy.disclaimer}
          </div>
        )}

        {/* Minimal Titanium Laptop Interface Preview */}
        <div className="mb-16 max-w-5xl mx-auto">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#798568] mb-3 text-center">
            Application Interface — {project.name}
          </div>
          <ProjectMockup project={project} />
        </div>

        {/* Structured Case Study Sections */}
        <div className="space-y-14">
          {/* Problem Statement & Proposed Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[#222222]/12">
            <div className="space-y-3">
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#798568]">
                01 // Problem Statement
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.06]">
                Core Engineering Challenge
              </h2>
              <p className="text-base text-[#222222]/80 leading-relaxed">
                {project.caseStudy.problemStatement}
              </p>
            </div>

            <div className="space-y-3">
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#798568]">
                02 // Proposed Solution
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.06]">
                Architectural Approach
              </h2>
              <p className="text-base text-[#222222]/80 leading-relaxed">
                {project.caseStudy.proposedSolution}
              </p>
            </div>
          </div>

          {/* Key Functionalities: Implemented vs Proposed Distinction */}
          <div className="pt-10 border-t border-[#222222]/12 space-y-6">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#798568] mb-2">
                03 // Key Functionalities
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.06]">
                Implemented vs. Proposed Scope
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#222222]/12 p-6 space-y-4">
                <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#29392D]">
                  <CheckCircle2 className="w-4 h-4" />
                  Implemented Functionality
                </div>
                <ul className="space-y-3 text-sm text-[#222222]/82 leading-relaxed">
                  {project.caseStudy.implementedFunctionalities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#29392D] font-bold mt-0.5">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.caseStudy.proposedFunctionalities && (
                <div className="bg-[#E5E7E0]/55 border border-dashed border-[#798568] p-6 space-y-4">
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#798568]">
                    <Clock className="w-4 h-4" />
                    Proposed / Planned Functionality
                  </div>
                  <ul className="space-y-3 text-sm text-[#222222]/80 leading-relaxed">
                    {project.caseStudy.proposedFunctionalities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#798568] mt-0.5">◦</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* System Architecture */}
          <div className="pt-10 border-t border-[#222222]/12 space-y-6">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#798568] mb-2">
                04 // System Architecture
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.06]">
                Layered Technical Blueprint
              </h2>
              <p className="text-base text-[#222222]/75 mt-2 max-w-3xl">
                {project.caseStudy.systemArchitecture.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.caseStudy.systemArchitecture.layers.map((layer, index) => (
                <div
                  key={layer.name}
                  className="bg-[#29392D] text-[#F7F7F3] p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#A5AE98]">
                    <span>LAYER 0{index + 1}</span>
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-2">
                      {layer.name}
                    </h3>
                    <p className="text-xs text-[#E5E7E0]/85 leading-relaxed">{layer.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Integration, Impact & Future Development */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-10 border-t border-[#222222]/12">
            <div className="bg-white border border-[#222222]/12 p-6 space-y-3">
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#798568]">
                05 // AI &amp; Analytical Integration
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                Applied Intelligence
              </h3>
              <p className="text-sm text-[#222222]/80 leading-relaxed">
                {project.caseStudy.aiIntegration}
              </p>
            </div>

            <div className="bg-white border border-[#222222]/12 p-6 space-y-3">
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#798568]">
                06 // Impact &amp; Value
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                Domain Significance
              </h3>
              <p className="text-sm text-[#222222]/80 leading-relaxed">
                {project.caseStudy.socialOrDomainImpact}
              </p>
            </div>

            <div className="bg-white border border-[#222222]/12 p-6 space-y-3">
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#798568]">
                07 // Future Development
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                Engineering Roadmap
              </h3>
              <ul className="space-y-2 text-sm text-[#222222]/80 leading-relaxed">
                {project.caseStudy.futureDevelopment.map((next) => (
                  <li key={next} className="flex items-start gap-2">
                    <span className="text-[#798568]">→</span>
                    <span>{next}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Next / Previous Case Study Navigation */}
        <div className="mt-20 pt-10 border-t border-[#222222]/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group p-5 border border-[#222222]/15 hover:border-[#29392D] bg-white flex items-center gap-4 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#798568] group-hover:-translate-x-1 transition-transform" />
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#798568]">
                  Previous Project
                </div>
                <div className="font-display font-bold text-lg">{prevProject.name}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group p-5 border border-[#222222]/15 hover:border-[#29392D] bg-white flex items-center justify-between sm:justify-end gap-4 transition-colors"
            >
              <div className="sm:text-right">
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#798568]">
                  Next Project
                </div>
                <div className="font-display font-bold text-lg">{nextProject.name}</div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#798568] group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>
      </div>
    </main>
  );
};
