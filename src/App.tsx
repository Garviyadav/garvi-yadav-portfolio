import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { CursorFollower } from './components/CursorFollower';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';

const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal })),
);
const ProjectCaseStudy = lazy(() =>
  import('./pages/ProjectCaseStudy').then((m) => ({ default: m.ProjectCaseStudy })),
);

const ScrollHandler: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else if (pathname === '/') {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);

  return null;
};

const HomePage: React.FC<{ onOpenResume: () => void }> = ({ onOpenResume }) => (
  <main>
    <HeroSection onOpenResume={onOpenResume} />
    <AboutSection />
    <ExperienceEducationSection />
    <ExpertiseSection />
    <ProjectsSection />
    <CapabilitiesSection />
    <ContactSection onOpenResume={onOpenResume} />
  </main>
);

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollHandler />
        <ScrollProgressBar />
        <CursorFollower />
        <div className="min-h-screen flex flex-col bg-[#F7F7F3] text-[#222222] overflow-x-hidden">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Navbar onOpenResume={() => setResumeOpen(true)} variant="hero" />
                  <HomePage onOpenResume={() => setResumeOpen(true)} />
                </>
              }
            />
            <Route
              path="/projects/:slug"
              element={
                <>
                  <Navbar onOpenResume={() => setResumeOpen(true)} variant="page" />
                  <Suspense
                    fallback={
                      <div className="min-h-screen bg-[#F7F7F3] pt-36 text-center font-mono-tech text-xs uppercase tracking-widest text-[#798568]">
                        Loading Case Study...
                      </div>
                    }
                  >
                    <ProjectCaseStudy />
                  </Suspense>
                </>
              }
            />
          </Routes>
          <Footer />
          <Suspense fallback={null}>
            <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
          </Suspense>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
