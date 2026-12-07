import React from 'react';
import { motion } from 'framer-motion';
import { CAPABILITIES } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../lib/motion';
import { Reveal } from './MotionPrimitives';

const CapabilityVisual: React.FC<{ number: string }> = ({ number }) => {
  switch (number) {
    case '01':
      return (
        <svg viewBox="0 0 280 140" className="w-full h-36" aria-hidden="true">
          <rect x="12" y="16" width="76" height="44" fill="#F7F7F3" stroke="#29392D" strokeWidth="1.2" />
          <text x="22" y="42" fontSize="10" fontFamily="monospace" fill="#29392D">NEXT.JS UI</text>
          <line x1="88" y1="38" x2="118" y2="38" stroke="#798568" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="118" y="16" width="76" height="44" fill="#29392D" />
          <text x="128" y="42" fontSize="10" fontFamily="monospace" fill="#F7F7F3">REST / API</text>
          <line x1="156" y1="60" x2="156" y2="86" stroke="#798568" strokeWidth="1.5" />
          <rect x="96" y="86" width="120" height="36" fill="#E5E7E0" stroke="#29392D" strokeWidth="1.2" />
          <text x="114" y="108" fontSize="10" fontFamily="monospace" fill="#222222">SQL · MONGODB</text>
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 280 140" className="w-full h-36" aria-hidden="true">
          <rect x="14" y="22" width="66" height="96" fill="#E5E7E0" stroke="#222222" strokeOpacity="0.25" />
          <text x="22" y="46" fontSize="9" fontFamily="monospace" fill="#222222">CONTEXT</text>
          <line x1="22" y1="60" x2="70" y2="60" stroke="#798568" strokeWidth="2" />
          <line x1="22" y1="72" x2="62" y2="72" stroke="#798568" strokeWidth="2" />
          <line x1="80" y1="70" x2="108" y2="70" stroke="#29392D" strokeWidth="1.5" />
          <circle cx="144" cy="70" r="32" fill="#29392D" />
          <text x="126" y="74" fontSize="10" fontFamily="monospace" fill="#F7F7F3">LLM</text>
          <line x1="176" y1="70" x2="204" y2="70" stroke="#29392D" strokeWidth="1.5" />
          <rect x="204" y="34" width="64" height="72" fill="#798568" />
          <text x="213" y="74" fontSize="9" fontFamily="monospace" fill="#F7F7F3">INSIGHT</text>
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 280 140" className="w-full h-36" aria-hidden="true">
          <circle cx="48" cy="70" r="22" fill="#29392D" />
          <text x="34" y="74" fontSize="9" fontFamily="monospace" fill="#F7F7F3">PLAN</text>
          <path d="M70 62 L114 34 M70 78 L114 106" stroke="#798568" strokeWidth="1.5" />
          <rect x="114" y="16" width="68" height="34" fill="#F7F7F3" stroke="#29392D" />
          <text x="124" y="37" fontSize="9" fontFamily="monospace" fill="#222222">AGENT A</text>
          <rect x="114" y="90" width="68" height="34" fill="#F7F7F3" stroke="#29392D" />
          <text x="124" y="111" fontSize="9" fontFamily="monospace" fill="#222222">AGENT B</text>
          <path d="M182 34 L220 62 M182 106 L220 78" stroke="#798568" strokeWidth="1.5" />
          <circle cx="238" cy="70" r="22" fill="#798568" />
          <text x="223" y="74" fontSize="9" fontFamily="monospace" fill="#F7F7F3">SYNC</text>
        </svg>
      );
    case '04':
      return (
        <svg viewBox="0 0 280 140" className="w-full h-36" aria-hidden="true">
          <line x1="20" y1="116" x2="260" y2="116" stroke="#222222" strokeOpacity="0.25" />
          <line x1="20" y1="20" x2="20" y2="116" stroke="#222222" strokeOpacity="0.25" />
          <path
            d="M24 98 L62 84 L96 92 L134 58 L168 66 L192 44"
            fill="none"
            stroke="#29392D"
            strokeWidth="2.2"
          />
          <path
            d="M192 44 L224 34 L256 26"
            fill="none"
            stroke="#798568"
            strokeWidth="2.2"
            strokeDasharray="4 4"
          />
          <polygon points="192,44 256,16 256,42" fill="#A5AE98" fillOpacity="0.35" />
          <text x="188" y="104" fontSize="9" fontFamily="monospace" fill="#798568">FORECAST</text>
        </svg>
      );
    case '05':
      return (
        <svg viewBox="0 0 280 140" className="w-full h-36" aria-hidden="true">
          <rect x="20" y="20" width="240" height="24" fill="#29392D" />
          <text x="32" y="36" fontSize="9" fontFamily="monospace" fill="#F7F7F3">GET /api/v1/telemetry → 200 OK</text>
          <rect x="20" y="56" width="240" height="24" fill="#F7F7F3" stroke="#222222" strokeOpacity="0.2" />
          <text x="32" y="72" fontSize="9" fontFamily="monospace" fill="#222222">POST /api/v1/analyze → FASTAPI</text>
          <rect x="20" y="92" width="240" height="24" fill="#E5E7E0" stroke="#798568" />
          <text x="32" y="108" fontSize="9" fontFamily="monospace" fill="#29392D">SYNC → SQLALCHEMY &amp; REDIS</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 280 140" className="w-full h-36" aria-hidden="true">
          <rect x="16" y="20" width="248" height="100" fill="#1B241D" />
          <text x="28" y="42" fontSize="9" fontFamily="monospace" fill="#A5AE98">TCP  443  →  SYN/ACK</text>
          <text x="28" y="62" fontSize="9" fontFamily="monospace" fill="#E5E7E0">UDP  53   →  DNS QUERY</text>
          <text x="28" y="82" fontSize="9" fontFamily="monospace" fill="#798568">ICMP 08   →  ECHO TRACE</text>
          <line x1="28" y1="96" x2="248" y2="96" stroke="#798568" strokeOpacity="0.4" />
          <text x="28" y="110" fontSize="9" fontFamily="monospace" fill="#F7F7F3">GEMINI POST-CAPTURE FORENSICS</text>
        </svg>
      );
  }
};

export const CapabilitiesSection: React.FC = () => {
  return (
    <section id="capabilities" className="py-20 sm:py-28 lg:py-32 bg-[#29392D] text-[#F7F7F3]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-14 border-b border-[#F7F7F3]/15">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#A5AE98]">
            05 // ENGINEERING CAPABILITIES
          </div>
          <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#E5E7E0]/70">
            Systems · Intelligence · Execution
          </div>
        </div>

        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]">
              What I bring to the table.
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-base text-[#E5E7E0]/80 leading-relaxed">
              Structured engineering capabilities focused on turning ambiguous technical problems
              into production-ready software and applied AI workflows.
            </p>
          </div>
        </Reveal>

        {/* Six Large Numbered Engineering Capability Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CAPABILITIES.map((cap, idx) => (
            <motion.article
              key={cap.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: (idx % 2) * 0.08, ease: EASE_EDITORIAL }}
              whileHover={{ y: -5 }}
              className="group bg-[#F7F7F3] text-[#222222] p-7 sm:p-9 border border-[#F7F7F3]/10 flex flex-col justify-between transition-shadow duration-300 hover:shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#222222]/12">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-[#798568]">
                    {cap.number}
                  </span>
                  <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#29392D]/75">
                    {cap.architectureTag}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#222222] mb-4">
                  {cap.title}
                </h3>

                <p className="text-sm sm:text-base text-[#222222]/78 leading-relaxed mb-7">
                  {cap.description}
                </p>
              </div>

              <div className="space-y-5">
                <div className="bg-[#E5E7E0]/55 border border-[#222222]/10 p-3">
                  <CapabilityVisual number={cap.number} />
                </div>

                <div className="flex flex-wrap gap-2">
                  {cap.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1.5 bg-[#E5E7E0]/60 text-[#29392D]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
