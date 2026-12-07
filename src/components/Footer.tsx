import React from 'react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#29392D] text-[#E5E7E0] py-10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-display font-bold text-lg tracking-tight text-[#F7F7F3]">
            {PROFILE.fullName}
          </div>
        </div>

        <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A5AE98]">
          {PROFILE.copyright} {PROFILE.fullName} · React, TypeScript &amp; Framer Motion
        </div>
      </div>
    </footer>
  );
};
