import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import resumePdfUrl from '../assets/Garvi-Yadav-Resume.pdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#222222]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Garvi Yadav Original Résumé"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#F7F7F3] text-[#222222] border border-[#222222]/20 w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Action Bar */}
            <div className="px-6 py-4 bg-[#29392D] text-[#F7F7F3] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em]">
                ORIGINAL RÉSUMÉ // GARVI YADAV
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#798568] hover:bg-[#697458] text-[#F7F7F3] font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <a
                  href={resumePdfUrl}
                  download="Garvi-Yadav-Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#F7F7F3]/35 hover:bg-[#F7F7F3] hover:text-[#29392D] font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close résumé preview"
                  className="w-9 h-9 rounded-full border border-[#F7F7F3]/30 flex items-center justify-center hover:bg-[#F7F7F3] hover:text-[#29392D] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Exact Original Résumé Document Sheet */}
            <div
              id="printable-resume"
              className="p-7 sm:p-12 overflow-y-auto bg-white text-[#111111]"
              style={{ fontFamily: '"Times New Roman", Georgia, serif', lineHeight: 1.4 }}
            >
              {/* Centered Classic Header */}
              <div className="text-center mb-5">
                <h2 className="text-2xl sm:text-3xl tracking-[0.1em] font-normal uppercase text-[#111111]">
                  GARVI YADAV
                </h2>
                <p className="text-sm mt-1">
                  Software Engineer | Full Stack Developer &amp; AI Engineer
                </p>
                <p className="text-[13px] mt-0.5">
                  {PROFILE.email} | {PROFILE.phone} | Jaipur, Rajasthan
                </p>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block font-bold text-sm mt-0.5 underline underline-offset-2 text-[#111111]"
                >
                  LinkedIn
                </a>
              </div>

              {/* EDUCATION */}
              <div className="mb-4">
                <h3 className="text-xs tracking-[0.14em] uppercase font-semibold border-b border-[#222222] pb-0.5 mb-2">
                  Education
                </h3>
                <div className="space-y-2 text-[13.5px]">
                  <div>
                    <div className="flex justify-between gap-4">
                      <span className="font-bold">JECRC University</span>
                      <span>Jaipur, Rajasthan</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>(AI &amp; ML) Bachelor of Technology in Computer Science &amp; Engineering</span>
                      <span className="shrink-0">2023 - 2027</span>
                    </div>
                    <div>Percentage: 79%</div>
                  </div>

                  <div>
                    <div className="flex justify-between gap-4">
                      <span className="font-bold">Maheshwari Girls Public School</span>
                      <span>Jaipur, Rajasthan</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Degree in Class 12th: 70.23% , Class 10th: 91.40%</span>
                      <span className="shrink-0">2021 - 2023</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* EXPERIENCE */}
              <div className="mb-4">
                <h3 className="text-xs tracking-[0.14em] uppercase font-semibold border-b border-[#222222] pb-0.5 mb-2">
                  Experience
                </h3>
                <div className="text-[13.5px]">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span>
                      <strong className="font-bold">Adsgrip Consultancy</strong> | SDE Intern AI/GenAI
                    </span>
                    <span>Jaipur, Rajasthan | July 2026 - December 2026</span>
                  </div>
                  <p className="pl-4 mt-1">
                    Integrated an LLM-powered chatbot for Poornima University, Jaipur, using OpenAI
                    GPT APIs, prompt engineering and response validation.
                  </p>
                </div>
              </div>

              {/* SKILLS */}
              <div className="mb-4">
                <h3 className="text-xs tracking-[0.14em] uppercase font-semibold border-b border-[#222222] pb-0.5 mb-2">
                  Skills
                </h3>
                <div className="pl-4 space-y-1 text-[13px]">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <span className="sm:col-span-4 font-medium">Programming Languages:</span>
                    <span className="sm:col-span-8">
                      JavaScript, TypeScript, SQL, Python, HTML5, CSS3
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <span className="sm:col-span-4 font-medium">Libraries/Frameworks:</span>
                    <span className="sm:col-span-8">
                      Scikit-learn, FastAPI, Next.js, Redux, .NET, Scapy, Streamlit, SQLAlchemy,
                      Tailwind CSS, React.js, Node.js, Express.js, RestAPI, Pandas, Framer Motion
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <span className="sm:col-span-4 font-medium">Tools / Platforms:</span>
                    <span className="sm:col-span-8">
                      Git, VS Code, Github, OpenAI, OpenAPI, Gemini API, Render, Vercel, Postman
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <span className="sm:col-span-4 font-medium">Databases:</span>
                    <span className="sm:col-span-8">MongoDB, MySQL, Redis</span>
                  </div>
                </div>
              </div>

              {/* PROJECTS / OPEN-SOURCE */}
              <div className="mb-4">
                <h3 className="text-xs tracking-[0.14em] uppercase font-semibold border-b border-[#222222] pb-0.5 mb-2">
                  Projects / Open-Source
                </h3>
                <div className="space-y-2.5 text-[13.5px]">
                  <div>
                    <div>
                      <strong className="font-bold">
                        TRACE HER AI Digital Safety &amp; Evidence Intelligence System
                      </strong>{' '}
                      | <strong className="font-bold">Link</strong>{' '}
                      <span className="italic ml-1">
                        Python, FastAPI, Next.js, React.js, TypeScript, NLP, Scikit-learn,
                        SQLAlchemy, REST APIs, AES-256, SHA-256
                      </span>
                    </div>
                    <p className="pl-4 mt-0.5">
                      Developed and deployed a full stack AI-powered platform for women&apos;s
                      digital safety, enabling cyber harassment detection, secure evidence
                      preservation and automated incident timeline reconstruction.
                    </p>
                  </div>

                  <div>
                    <div>
                      <strong className="font-bold">Full Stack Personal Portfolio</strong> |{' '}
                      <strong className="font-bold">Ongoing</strong>{' '}
                      <span className="italic ml-1">
                        Next.js, React.js, TypeScript, Tailwind CSS, Framer Motion, Node.js.
                      </span>
                    </div>
                    <p className="pl-4 mt-0.5">
                      Developing a responsive, interactive portfolio showcasing AI and full stack
                      projects using Next.js, React, TypeScript, Tailwind CSS and Framer Motion.
                    </p>
                  </div>

                  <div>
                    <div>
                      <strong className="font-bold">
                        PacketLook AI-Powered Network Traffic Analyzer
                      </strong>{' '}
                      |{' '}
                      <a
                        href="https://packetlook.streamlit.app"
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold underline"
                      >
                        Link
                      </a>{' '}
                      <span className="italic ml-1">
                        Python, Scapy, Rich, Streamlit, Pandas, Gemini API
                      </span>
                    </div>
                    <p className="pl-4 mt-0.5">
                      Engineered a multithreaded network analyzer for real-time packet monitoring,
                      threat detection and CSV/PCAP exports. Integrated Gemini API for AI-powered
                      network forensics and automated log analysis.
                    </p>
                  </div>

                  <div>
                    <div>
                      <strong className="font-bold">
                        Commonwealth Bank Software Engineering Job Simulation
                      </strong>{' '}
                      | <strong className="font-bold">Link</strong>
                    </div>
                    <p className="pl-4 mt-0.5">
                      Enhanced full-stack application functionality using C#, .NET, MongoDB and
                      React/Redux, with REST API testing, xUnit and Git-based version control.
                    </p>
                  </div>
                </div>
              </div>

              {/* CERTIFICATIONS */}
              <div>
                <h3 className="text-xs tracking-[0.14em] uppercase font-semibold border-b border-[#222222] pb-0.5 mb-2">
                  Certifications
                </h3>
                <ul className="pl-5 list-disc space-y-0.5 text-[13.5px]">
                  <li>
                    <strong className="font-bold">Software Engineer</strong> -{' '}
                    <strong className="font-bold">HackerRank</strong>
                  </li>
                  <li>
                    Data Visualization with Python - <strong className="font-bold">IBM</strong>
                  </li>
                  <li>
                    Machine learning with Python - <strong className="font-bold">IBM</strong>
                  </li>
                  <li>
                    SQL (Advanced) - <strong className="font-bold">HackerRank</strong>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
