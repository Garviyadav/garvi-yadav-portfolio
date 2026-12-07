import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import type { ProjectItem } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../lib/motion';

interface ProjectMockupProps {
  project: ProjectItem;
}

const LaptopFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(35);

  const rotateY = useSpring(rawX, { stiffness: 180, damping: 22 });
  const rotateX = useSpring(rawY, { stiffness: 180, damping: 22 });
  const smoothSheenX = useSpring(sheenX, { stiffness: 140, damping: 24 });
  const smoothSheenY = useSpring(sheenY, { stiffness: 140, damping: 24 });

  const glareBg = useMotionTemplate`radial-gradient(circle at ${smoothSheenX}% ${smoothSheenY}%, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.02) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set((px - 0.5) * 9);
    rawY.set((0.5 - py) * 7);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    sheenX.set(50);
    sheenY.set(35);
  };

  return (
    <div
      ref={containerRef}
      data-cursor="laptop"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1300 }}
      className="relative w-full py-2 sm:py-4 select-none"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
        className="relative mx-auto w-[94%] sm:w-[92%]"
      >
        {/* MacBook Lid + Matte Black Bezel */}
        <div className="relative bg-[#151514] rounded-t-[14px] sm:rounded-t-[20px] p-[7px] sm:p-[11px] pb-[9px] sm:pb-[13px] shadow-[0_18px_45px_rgba(34,34,34,0.18)] ring-1 ring-[#C9C1B3]/45">
          {/* Signature Top Camera Notch */}
          <div
            aria-hidden="true"
            className="absolute top-[7px] sm:top-[11px] left-1/2 -translate-x-1/2 z-30 w-[13%] h-[10px] sm:h-[14px] bg-[#151514] rounded-b-[5px] sm:rounded-b-[7px] flex items-center justify-center"
          >
            <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#2A2E2B] ring-1 ring-[#3D423E]/50" />
          </div>

          {/* 16:10 Display Screen Viewport */}
          <div className="relative w-full aspect-[16/10] bg-[#111311] rounded-[6px] sm:rounded-[9px] overflow-hidden">
            <div className="w-full h-full overflow-hidden">{children}</div>

            {/* Cursor-reactive subtle glass reflection sheen */}
            <motion.div
              aria-hidden="true"
              style={{ background: glareBg }}
              className="pointer-events-none absolute inset-0 z-20"
            />
          </div>
        </div>

        {/* Hinge Shadow Recess */}
        <div className="mx-auto w-[98%] h-[3px] sm:h-[4px] bg-gradient-to-b from-[#0E0E0D] to-[#262523]" />

        {/* Champagne-Silver Unibody Base */}
        <div
          className="relative -mx-[4%] w-[108%] h-[12px] sm:h-[17px] rounded-b-[10px] sm:rounded-b-[14px] rounded-t-[2px] shadow-[0_14px_26px_rgba(34,34,34,0.22)]"
          style={{
            background:
              'linear-gradient(180deg, #E5DFD4 0%, #D1C9BA 45%, #B0A797 85%, #8F8779 100%)',
          }}
        >
          {/* Centered Thumb Opening Indent */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[15%] h-[4px] sm:h-[6px] rounded-b-full bg-gradient-to-b from-[#968E80] to-[#B9B0A1] shadow-inner"
          />

          {/* Subtle Left/Right Aluminum Side Highlights */}
          <div className="absolute inset-x-3 top-[1px] h-[1px] bg-[#F7F7F3]/55" />
        </div>

        {/* Soft Grounding Chassis Shadow */}
        <div
          aria-hidden="true"
          className="mx-auto -mt-1 w-[94%] h-4 rounded-full bg-[#222222]/20 blur-md"
        />
      </motion.div>
    </div>
  );
};

const TraceHerScreen: React.FC = () => (
  <div className="w-full h-full bg-[#FCF9FA] flex flex-col justify-between overflow-hidden">
    <div className="bg-[#23141B] text-[#FBF7F8] px-3 sm:px-4 py-1.5 flex items-center justify-between font-mono-tech text-[9px] border-b border-[#3D222E]">
      <span>TRACE HER AI // DECE PLATFORM</span>
      <span className="text-[#E8C5D4]">LIVE INTERFACE</span>
    </div>
    <div className="flex-1 flex items-center justify-center bg-[#FCF9FA] px-1">
      <img
        src="/images/trace-her-ai-preview.jpg"
        alt="TRACE HER AI digital evidence continuity application preview"
        loading="lazy"
        className="w-full h-full object-contain object-center block"
      />
    </div>
  </div>
);

const PacketLookScreen: React.FC = () => (
  <div className="w-full h-full bg-[#F2F2EE] flex flex-col justify-between overflow-hidden">
    <div className="bg-[#121613] text-[#E5E7E0] px-3 sm:px-4 py-1.5 flex items-center justify-between font-mono-tech text-[9px] border-b border-[#29392D]">
      <span className="inline-flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        PACKETLOOK // NETWORK TRAFFIC ANALYZER
      </span>
      <span className="text-[#A5AE98]">packetlook.streamlit.app</span>
    </div>
    <div className="flex-1 flex items-center justify-center bg-[#F2F2EE] px-1">
      <img
        src="/images/packetlook-preview.jpg"
        alt="PacketLook network traffic analysis Streamlit application preview"
        loading="lazy"
        className="w-full h-full object-contain object-center block"
      />
    </div>
  </div>
);

const CryptoForecastScreen: React.FC = () => {
  const [model, setModel] = useState<'Prophet' | 'SARIMA' | 'ARIMA'>('Prophet');

  const modelStats = {
    Prophet: {
      mape: '9.22% (Recorded BTC Eval)',
      trend: '+4.1% projected band',
      path: 'M175 68 L215 58 L255 48 L295 36',
    },
    SARIMA: {
      mape: 'Seasonal Model Comparison',
      trend: '+2.4% seasonal drift',
      path: 'M175 68 L215 64 L255 56 L295 52',
    },
    ARIMA: {
      mape: 'Autoregressive Baseline',
      trend: '+1.2% damped curve',
      path: 'M175 68 L215 67 L255 64 L295 62',
    },
  };

  return (
    <div className="w-full h-full bg-[#F7F7F3] text-[#222222] flex flex-col justify-between overflow-hidden">
      <div className="bg-[#29392D] text-[#F7F7F3] px-3 sm:px-4 py-2 flex items-center justify-between font-mono-tech text-[9px] sm:text-[10px]">
        <span>CRYPTO FORECASTING WORKBENCH // BTC-USD</span>
        <span className="text-[#A5AE98]">COINGECKO + PLOTLY</span>
      </div>

      <div className="px-3 sm:px-4 py-2 bg-[#E5E7E0]/60 border-b border-[#222222]/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          {(['Prophet', 'SARIMA', 'ARIMA'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModel(m)}
              className={`px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider cursor-pointer transition-colors ${
                model === m
                  ? 'bg-[#29392D] text-[#F7F7F3]'
                  : 'bg-[#F7F7F3] text-[#222222]/75 border border-[#222222]/15'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <span className="font-mono-tech text-[9px] text-[#29392D]">{modelStats[model].mape}</span>
      </div>

      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-2">
        <div className="bg-white border border-[#222222]/10 p-2.5 flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono-tech text-[9px] text-[#222222]/60">
            <span>HISTORICAL TRACE vs {model.toUpperCase()} FORECAST</span>
            <span className="text-[#798568]">{modelStats[model].trend}</span>
          </div>
          <svg viewBox="0 0 320 115" className="w-full h-24 sm:h-28">
            {[26, 54, 82].map((y) => (
              <line key={y} x1="15" y1={y} x2="305" y2={y} stroke="#E5E7E0" strokeWidth="1" />
            ))}
            <polygon points="175,64 295,18 295,68" fill="#A5AE98" fillOpacity="0.28" />
            <line
              x1="175"
              y1="12"
              x2="175"
              y2="104"
              stroke="#222222"
              strokeOpacity="0.25"
              strokeDasharray="3 3"
            />
            <path
              d="M15 92 L45 82 L75 90 L105 68 L135 75 L155 58 L175 64"
              fill="none"
              stroke="#222222"
              strokeWidth="2.2"
            />
            <path
              d={modelStats[model].path}
              fill="none"
              stroke="#29392D"
              strokeWidth="2.4"
              strokeDasharray="4 3"
            />
          </svg>
        </div>

        <div className="bg-[#E5E7E0]/65 border-l-2 border-[#29392D] px-3 py-2 flex items-center justify-between gap-2">
          <p className="text-[10px] sm:text-[11px] text-[#222222]/85 leading-snug">
            <strong>9.22% MAPE</strong> experimental evaluation on historical BTC data (not a market guarantee).
          </p>
          <span className="font-mono-tech text-[9px] px-2 py-0.5 bg-[#F7F7F3] border border-[#222222]/15 shrink-0">
            CSV
          </span>
        </div>
      </div>
    </div>
  );
};

const JobMatchScreen: React.FC = () => (
  <div className="w-full h-full bg-[#F7F7F3] text-[#222222] flex flex-col justify-between overflow-hidden">
    <div className="bg-[#222222] text-[#F7F7F3] px-3 sm:px-4 py-2 flex items-center justify-between font-mono-tech text-[9px] sm:text-[10px]">
      <span>TALENT INTELLIGENCE // RÉSUMÉ &amp; JD ALIGNMENT</span>
      <span className="text-[#A5AE98]">IN DEVELOPMENT</span>
    </div>

    <div className="p-3 sm:p-4 grid grid-cols-12 gap-3 flex-1 items-stretch">
      <div className="col-span-5 bg-white border border-[#222222]/10 p-3 flex flex-col justify-between">
        <div>
          <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[#798568]">
            Illustrative Match
          </div>
          <div className="font-display text-3xl sm:text-4xl font-bold text-[#29392D] mt-1">86%</div>
          <div className="text-[10px] sm:text-xs text-[#222222]/70 mt-1">
            Full Stack &amp; AI Role Fit
          </div>
        </div>
        <div className="pt-2 border-t border-[#222222]/10 space-y-1 font-mono-tech text-[9px]">
          <div className="flex justify-between">
            <span className="text-[#222222]/60">Core Stack</span>
            <span className="text-[#29392D]">Aligned</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#222222]/60">NLP / LLM</span>
            <span className="text-[#29392D]">Strong</span>
          </div>
        </div>
      </div>

      <div className="col-span-7 bg-white border border-[#222222]/10 p-3 flex flex-col justify-between">
        <div>
          <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[#222222]/60 mb-2">
            Extracted Competencies
          </div>
          <div className="flex flex-wrap gap-1">
            {['React.js ✓', 'Node.js ✓', 'Python ✓', 'REST APIs ✓', 'LLMs ✓'].map((tag) => (
              <span
                key={tag}
                className="font-mono-tech text-[9px] px-2 py-0.5 bg-[#E5E7E0] text-[#29392D]"
              >
                {tag}
              </span>
            ))}
            <span className="font-mono-tech text-[9px] px-2 py-0.5 border border-dashed border-[#798568] text-[#798568]">
              Docker (Gap)
            </span>
          </div>
        </div>
        <div className="p-2.5 bg-[#E5E7E0]/45 border-l-2 border-[#798568] text-[10px] sm:text-[11px] text-[#222222]/80">
          Recommendation: Highlight FastAPI containerization and evaluation benchmarks.
        </div>
      </div>
    </div>
  </div>
);

const AgentFlowScreen: React.FC = () => (
  <div className="w-full h-full bg-[#1C231D] text-[#F7F7F3] flex flex-col justify-between overflow-hidden">
    <div className="bg-[#131814] px-3 sm:px-4 py-2 flex items-center justify-between font-mono-tech text-[9px] sm:text-[10px] border-b border-[#F7F7F3]/10">
      <span>AGENTFLOW AI // MULTI-AGENT GRAPH</span>
      <span className="px-2 py-0.5 bg-[#798568]/30 text-[#E5E7E0] text-[9px]">
        EXPERIMENTAL CONCEPT
      </span>
    </div>

    <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-3">
      <div className="grid grid-cols-4 gap-2">
        {[
          { role: 'Planner', state: 'Done', note: '3 subtasks' },
          { role: 'Researcher', state: 'Active', note: 'Querying' },
          { role: 'Doc Agent', state: 'Queued', note: 'Context' },
          { role: 'Verifier', state: 'Standby', note: 'Schema' },
        ].map((node, idx) => (
          <div key={node.role} className="bg-[#252F27] border border-[#F7F7F3]/12 p-2.5">
            <div className="flex items-center justify-between font-mono-tech text-[8px] text-[#A5AE98]">
              <span>0{idx + 1}</span>
              <span className={node.state === 'Active' ? 'text-emerald-300' : 'text-[#A5AE98]'}>
                {node.state}
              </span>
            </div>
            <div className="font-display font-bold text-xs sm:text-sm mt-1">{node.role}</div>
            <div className="text-[9px] sm:text-[10px] text-[#E5E7E0]/70 mt-0.5">{node.note}</div>
          </div>
        ))}
      </div>

      <div className="bg-[#131814] border border-[#F7F7F3]/10 p-2.5 font-mono-tech text-[9px] sm:text-[10px] space-y-1 text-[#E5E7E0]/80">
        <div className="text-[#A5AE98]">[14:02:11] planner → delegated research_subtask_01</div>
        <div>[14:02:13] researcher → synthesized 4 structured citations</div>
        <div className="text-emerald-300">[14:02:15] orchestrator → awaiting verification handoff</div>
      </div>
    </div>
  </div>
);

const DocuMindScreen: React.FC = () => (
  <div className="w-full h-full bg-[#F7F7F3] text-[#222222] flex flex-col justify-between overflow-hidden">
    <div className="bg-[#29392D] text-[#F7F7F3] px-3 sm:px-4 py-2 flex items-center justify-between font-mono-tech text-[9px] sm:text-[10px]">
      <span>DOCUMIND AI // RAG DOCUMENT WORKSPACE</span>
      <span className="px-2 py-0.5 bg-[#F7F7F3]/15 text-[9px]">CONCEPT PROJECT</span>
    </div>

    <div className="p-3 sm:p-4 grid grid-cols-12 gap-3 flex-1 items-stretch">
      <div className="col-span-5 bg-white border border-[#222222]/10 p-2.5 space-y-2">
        <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[#798568]">
          Indexed Chunks
        </div>
        <div className="p-2 bg-[#E5E7E0]/55 border-l-2 border-[#29392D] text-[10px] leading-snug">
          <span className="font-mono-tech text-[8px] text-[#29392D] block mb-0.5">
            §3.2 · SIMILARITY 0.91
          </span>
          Vector retrieval constrains synthesis to verified source passages.
        </div>
        <div className="p-2 bg-[#F7F7F3] border border-[#222222]/10 text-[10px] text-[#222222]/70">
          <span className="font-mono-tech text-[8px] text-[#798568] block mb-0.5">
            §4.1 · SIMILARITY 0.84
          </span>
          Citation mapping preserves page-level traceability.
        </div>
      </div>

      <div className="col-span-7 bg-white border border-[#222222]/10 p-2.5 flex flex-col justify-between gap-2">
        <div className="space-y-2">
          <div className="bg-[#E5E7E0]/50 p-2 text-[10px] sm:text-[11px]">
            <span className="font-mono-tech text-[8px] uppercase text-[#798568] block">Query</span>
            How does the system prevent ungrounded answers?
          </div>
          <div className="bg-[#29392D] text-[#F7F7F3] p-2.5 text-[10px] sm:text-[11px] leading-snug">
            <span className="font-mono-tech text-[8px] uppercase text-[#A5AE98] block mb-0.5">
              Source-Grounded [§3.2, §4.1]
            </span>
            Responses are synthesized strictly from top-k retrieved vector chunks with inline
            section citations.
          </div>
        </div>
        <div className="font-mono-tech text-[8px] text-[#798568] border-t border-[#222222]/10 pt-1.5">
          FASTAPI · NEXT.JS · VECTOR DB · LLM APIS
        </div>
      </div>
    </div>
  </div>
);

export const ProjectMockup: React.FC<ProjectMockupProps> = ({ project }) => {
  let screen: React.ReactNode;
  switch (project.visualTheme) {
    case 'lavender':
      screen = <TraceHerScreen />;
      break;
    case 'dark-cyber':
      screen = <PacketLookScreen />;
      break;
    case 'financial':
      screen = <CryptoForecastScreen />;
      break;
    case 'saas':
      screen = <JobMatchScreen />;
      break;
    case 'agentic':
      screen = <AgentFlowScreen />;
      break;
    case 'rag':
      screen = <DocuMindScreen />;
      break;
  }

  return <LaptopFrame>{screen}</LaptopFrame>;
};
