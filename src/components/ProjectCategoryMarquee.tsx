import React from 'react';

const marqueeRow1 = [
  'Proyek Residensial',
  'Proyek Komersial',
  'Teknik Industri & Manufaktur',
  'Landmark Arsitektural',
  'Konstruksi Ramah Lingkungan',
  'Infrastruktur Sipil',
];

const marqueeRow2 = [
  'Gedung Bertingkat',
  'Kawasan Industri',
  'Perencanaan Tata Kota',
  'Armada Alat Berat',
  'Konstruksi Modern Presisi',
  'Keunggulan Struktural',
];

export const ProjectCategoryMarquee: React.FC = () => {
  return (
    <section className="project-category-highlight-section py-14 sm:py-18 bg-[#131415] overflow-hidden select-none border-y border-white/10">
      
      {/* Track 1: Moves Left */}
      <div className="overflow-hidden whitespace-nowrap mb-4 sm:mb-6">
        <div className="animate-marquee-left flex items-center gap-8 sm:gap-12">
          {[...marqueeRow1, ...marqueeRow1, ...marqueeRow1].map((text, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-8 sm:gap-12 group cursor-pointer"
            >
              <span className="text-white/85 group-hover:text-[#DA281E] text-[28px] sm:text-[44px] md:text-[56px] font-bold tracking-tight uppercase transition-colors duration-300">
                {text}
              </span>
              <span className="w-3 h-3 sm:w-4 sm:h-4 bg-[#DA281E] rotate-45 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Track 2: Moves Right (in reverse) */}
      <div className="overflow-hidden whitespace-nowrap">
        <div className="animate-marquee-right flex items-center gap-8 sm:gap-12">
          {[...marqueeRow2, ...marqueeRow2, ...marqueeRow2].map((text, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-8 sm:gap-12 group cursor-pointer"
            >
              <span className="text-white/40 group-hover:text-white text-[28px] sm:text-[44px] md:text-[56px] font-bold tracking-tight uppercase transition-colors duration-300">
                {text}
              </span>
              <span className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-[#DA281E] rotate-45 shrink-0" />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};
