import React from 'react';

export const PartnerLogos: React.FC = () => {
  return (
    <section className="partner-section py-10 sm:py-14 md:py-16 bg-white border-b border-[#E5E5E5] overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 sm:gap-8 lg:gap-12 items-center justify-items-center opacity-80 hover:opacity-100 transition-opacity duration-300">
          
          {/* Logo 1 - Premium gold/dark gray accents */}
          <div className="flex items-center gap-2.5 grayscale-30 hover:grayscale-0 transition-all duration-300">
            <svg className="w-8 h-8 text-[#C59B27]" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 2L3 9L16 16L29 9L16 2Z" />
              <path d="M3 13L16 20L29 13M3 17L16 24L29 17" fill="none" stroke="#2B2D30" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span className="font-extrabold text-[17px] tracking-tight text-[#1A1A1A]">
              ARCHI<span className="text-[#C59B27]">TECH</span>
            </span>
          </div>

          {/* Logo 2 */}
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
            <svg className="w-7 h-7 text-[#2B2D30]" viewBox="0 0 28 28" fill="currentColor">
              <rect x="2" y="2" width="10" height="10" rx="1" />
              <rect x="16" y="2" width="10" height="10" rx="1" fill="#DA281E" />
              <rect x="2" y="16" width="10" height="10" rx="1" />
              <rect x="16" y="16" width="10" height="10" rx="1" />
            </svg>
            <span className="font-black text-[16px] tracking-wider text-[#333333] uppercase">
              BUILDPRO
            </span>
          </div>

          {/* Logo 3 */}
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
            <svg className="w-8 h-8 text-[#444444]" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="16" cy="16" r="12" />
              <line x1="4" y1="16" x2="28" y2="16" />
              <line x1="16" y1="4" x2="16" y2="28" />
            </svg>
            <span className="font-bold text-[17px] tracking-tight text-[#222222]">
              GLOBAL<span className="font-normal text-[#666]">CON</span>
            </span>
          </div>

          {/* Logo 4 */}
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
            <svg className="w-7 h-7 text-[#222222]" viewBox="0 0 28 28" fill="currentColor">
              <polygon points="14,2 26,24 2,24" />
            </svg>
            <span className="font-extrabold text-[16px] tracking-tight text-[#222222] uppercase">
              STRUCTURE
            </span>
          </div>

          {/* Logo 5 */}
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
            <svg className="w-8 h-8 text-[#444444]" viewBox="0 0 32 32" fill="currentColor">
              <path d="M4 28V4L16 16L28 4V28H22V13L16 19L10 13V28H4Z" />
            </svg>
            <span className="font-bold text-[17px] tracking-tight text-[#333333]">
              INFRACORP
            </span>
          </div>

          {/* Logo 6 */}
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
            <svg className="w-7 h-7 text-[#333333]" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M3 21L14 3L25 21H3Z" />
              <circle cx="14" cy="15" r="2" fill="#DA281E" />
            </svg>
            <span className="font-black text-[16px] tracking-wider text-[#222222]">
              URBANIX
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
