import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CAPABILITIES } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../lib/motion';
import { MaskedReveal, Reveal } from './MotionPrimitives';

const CapabilityVisual: React.FC<{ number: string }> = ({ number }) => {
  const shouldReduceMotion = useReducedMotion();

  switch (number) {
    case '01':
      return (
        <svg viewBox="0 0 280 132" className="w-full h-32" aria-hidden="true">
          <rect x="12" y="14" width="76" height="42" fill="#F7F7F3" stroke="#29392D" strokeWidth="1.2" />
          <text x="22" y="39" fontSize="10" fontFamily="monospace" fill="#29392D">NEXT.JS UI</text>
          <motion.line
            x1="88"
            y1="35"
            x2="118"
            y2="35"
            stroke="#798568"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            animate={shouldReduceMotion ? undefined : { strokeDashoffset: [0, -16] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
          />
          <rect x="118" y="14" width="76" height="42" fill="#29392D" />
          <text x="128" y="39" fontSize="10" fontFamily="monospace" fill="#F7F7F3">REST / API</text>
          <line x1="156" y1="56" x2="156" y2="82" stroke="#798568" strokeWidth="1.5" />
          <rect x="96" y="82" width="120" height="36" fill="#EFECE4" stroke="#29392D" strokeWidth="1.2" />
          <text x="114" y="104" fontSize="10" fontFamily="monospace" fill="#222222">SQL · MONGODB</text>
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 280 132" className="w-full h-32" aria-hidden="true">
          <rect x="14" y="20" width="66" height="92" fill="#EFECE4" stroke="#222222" strokeOpacity="0.22" />
          <text x="22" y="44" fontSize="9" fontFamily="monospace" fill="#222222">CONTEXT</text>
          <line x1="22" y1="58" x2="70" y2="58" stroke="#798568" strokeWidth="2" />
          <line x1="22" y1="70" x2="62" y2="70" stroke="#798568" strokeWidth="2" />
          <line x1="80" y1="66" x2="108" y2="66" stroke="#29392D" strokeWidth="1.5" />
          <motion.circle
            cx="144"
            cy="66"
            r="30"
            fill="#29392D"
            animate={shouldReduceMotion ? undefined : { scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <text x="126" y="70" fontSize="10" fontFamily="monospace" fill="#F7F7F3">LLM</text>
          <line x1="174" y1="66" x2="204" y2="66" stroke="#29392D" strokeWidth="1.5" />
          <rect x="204" y="30" width="64" height="72" fill="#798568" />
          <text x="213" y="70" fontSize="9" fontFamily="monospace" fill="#F7F7F3">INSIGHT</text>
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 280 132" className="w-full h-32" aria-hidden="true">
          <circle cx="48" cy="66" r="21" fill="#29392D" />
          <text x="34" y="70" fontSize="9" fontFamily="monospace" fill="#F7F7F3">PLAN</text>
          <path d="M69 58 L114 30 M69 74 L114 102" stroke="#798568" strokeWidth="1.5" />
          <rect x="114" y="14" width="68" height="32" fill="#F7F7F3" stroke="#29392D" />
          <text x="124" y="34" fontSize="9" fontFamily="monospace" fill="#222222">AGENT A</text>
          <rect x="114" y="86" width="68" height="32" fill="#F7F7F3" stroke="#29392D" />
          <text x="124" y="106" fontSize="9" fontFamily="monospace" fill="#222222">AGENT B</text>
          <path d="M182 30 L220 58 M182 102 L220 74" stroke="#798568" strokeWidth="1.5" />
          <circle cx="238" cy="66" r="21" fill="#798568" />
          <text x="223" y="70" fontSize="9" fontFamily="monospace" fill="#F7F7F3">SYNC</text>
        </svg>
      );
    case '04':
      return (
        <svg viewBox="0 0 280 132" className="w-full h-32" aria-hidden="true">
          <line x1="20" y1="112" x2="260" y2="112" stroke="#222222" strokeOpacity="0.25" />
          <line x1="20" y1="18" x2="20" y2="112" stroke="#222222" strokeOpacity="0.25" />
          <path
            d="M24 94 L62 80 L96 88 L134 54 L168 62 L192 40"
            fill="none"
            stroke="#29392D"
            strokeWidth="2.2"
          />
          <motion.path
            d="M192 40 L224 30 L256 22"
            fill="none"
            stroke="#798568"
            strokeWidth="2.2"
            strokeDasharray="4 4"
            animate={shouldReduceMotion ? undefined : { strokeDashoffset: [0, -16] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
          <polygon points="192,40 256,14 256,40" fill="#A5AE98" fillOpacity="0.35" />
          <text x="188" y="100" fontSize="9" fontFamily="monospace" fill="#798568">FORECAST</text>
        </svg>
      );
    case '05':
      return (
        <svg viewBox="0 0 280 132" className="w-full h-32" aria-hidden="true">
          <rect x="20" y="16" width="240" height="24" fill="#29392D" />
          <text x="32" y="32" fontSize="9" fontFamily="monospace" fill="#F7F7F3">GET /api/v1/telemetry → 200 OK</text>
          <rect x="20" y="52" width="240" height="24" fill="#F7F7F3" stroke="#222222" strokeOpacity="0.2" />
          <text x="32" y="68" fontSize="9" fontFamily="monospace" fill="#222222">POST /api/v1/analyze → FASTAPI</text>
          <rect x="20" y="88" width="240" height="24" fill="#EFECE4" stroke="#798568" />
          <text x="32" y="104" fontSize="9" fontFamily="monospace" fill="#29392D">SYNC → SQLALCHEMY &amp; REDIS</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 280 132" className="w-full h-32" aria-hidden="true">
          <rect x="16" y="16" width="248" height="98" fill="#1B241D" />
          <text x="28" y="38" fontSize="9" fontFamily="monospace" fill="#A5AE98">TCP  443  →  SYN/ACK</text>
          <text x="28" y="58" fontSize="9" fontFamily="monospace" fill="#E5E7E0">UDP  53   →  DNS QUERY</text>
          <text x="28" y="78" fontSize="9" fontFamily="monospace" fill="#798568">ICMP 08   →  ECHO TRACE</text>
          <line x1="28" y1="92" x2="248" y2="92" stroke="#798568" strokeOpacity="0.4" />
          <text x="28" y="106" fontSize="9" fontFamily="monospace" fill="#F7F7F3">GEMINI POST-CAPTURE FORENSICS</text>
        </svg>
      );
  }
};

export const CapabilitiesSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeCap = CAPABILITIES[activeIdx];

  return (
    <section
      id="capabilities"
      className="relative py-20 sm:py-28 lg:py-36 bg-[#29392D] text-[#F7F7F3] overflow-hidden"
    >
      {/* Subtle Organic Ambient Ring */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none hidden lg:block absolute -right-40 -top-40 w-[520px] h-[520px] rounded-full border border-[#A5AE98]/12"
      />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-14 sm:mb-20 border-b border-[#F7F7F3]/15">
          <div className="inline-flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#A5AE98]">
            <span className="w-2 h-2 rounded-full bg-[#A5AE98]" />
            <span>05 // ENGINEERING CAPABILITIES</span>
          </div>
          <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#E5E7E0]/70">
            Systems · Intelligence · Execution
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7">
            <MaskedReveal>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]">
                What I bring to the table.
              </h2>
            </MaskedReveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 flex items-end">
            <p className="text-base text-[#E5E7E0]/80 leading-relaxed">
              Structured engineering capabilities focused on turning ambiguous technical problems
              into production-ready software and applied AI workflows.
            </p>
          </Reveal>
        </div>

        {/* Interactive Featured Capability Spotlight (Desktop & Tablet) */}
        <div className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#1E2B21] border border-[#F7F7F3]/12 p-5 sm:p-8">
          <div className="lg:col-span-5 space-y-1.5">
            {CAPABILITIES.map((cap, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={cap.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative w-full text-left px-4 py-3.5 flex items-center justify-between transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#798568]/30 text-[#F7F7F3]'
                      : 'text-[#E5E7E0]/65 hover:text-[#F7F7F3] hover:bg-[#F7F7F3]/5'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono-tech text-xs text-[#A5AE98]">{cap.number}</span>
                    <span className="font-display font-semibold text-base sm:text-lg">
                      {cap.title}
                    </span>
                  </div>
                  {selected && (
                    <motion.span
                      layoutId="activeCapDot"
                      className="w-2 h-2 rounded-full bg-[#A5AE98]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeCap.number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 bg-[#F7F7F3] text-[#222222] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#222222]/10 pb-4 mb-4">
                <span className="font-display text-3xl font-bold text-[#798568]">
                  {activeCap.number}
                </span>
                <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#29392D]">
                  {activeCap.architectureTag}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                {activeCap.title}
              </h3>
              <p className="text-sm sm:text-base text-[#222222]/80 leading-relaxed">
                {activeCap.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-7 bg-[#EFECE4]/80 border border-[#222222]/10 p-3">
                <CapabilityVisual number={activeCap.number} />
              </div>
              <div className="sm:col-span-5 flex flex-wrap gap-2">
                {activeCap.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 bg-[#E5E7E0]/75 text-[#29392D]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* All Six Numbered Engineering Capability Cards (Asymmetrical Alternating Surface) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {CAPABILITIES.map((cap, idx) => {
            const warmSand = idx % 2 === 1;
            return (
              <motion.article
                key={cap.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: EASE_EDITORIAL }}
                whileHover={{ y: -5 }}
                onClick={() => setActiveIdx(idx)}
                className={`group p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer border ${
                  warmSand
                    ? 'bg-[#EFECE4] text-[#222222] border-[#A5AE98]/30'
                    : 'bg-[#F7F7F3] text-[#222222] border-[#F7F7F3]/15'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#222222]/12">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#798568]">
                      {cap.number}
                    </span>
                    <span className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#29392D]/75">
                      {cap.architectureTag}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#222222] mb-3">
                    {cap.title}
                  </h3>

                  <p className="text-sm text-[#222222]/78 leading-relaxed mb-5">
                    {cap.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#222222]/10">
                  {cap.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 bg-[#798568]/15 text-[#29392D]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
