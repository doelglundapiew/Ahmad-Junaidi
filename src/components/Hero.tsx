import React, { useEffect, useState } from 'react';
import { ArrowRightIcon } from './Icons';

export const Hero: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Trigger entrance animation on mount
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="hero-section relative min-h-[760px] md:min-h-[820px] lg:min-h-[90vh] flex items-center overflow-hidden pt-32 pb-20 lg:pt-36 lg:pb-28 bg-[#1a1a1a]"
    >
      {/* Background Hero Picture with AVIF, WebP, 5 srcset widths, fetchpriority high & decoding async */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Prioritas 1: AVIF */}
        <source
          srcSet="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&fm=avif&w=400&q=80 400w,
                  https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&fm=avif&w=800&q=80 800w,
                  https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&fm=avif&w=1200&q=80 1200w,
                  https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&fm=avif&w=1600&q=80 1600w,
                  https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&fm=avif&w=2400&q=80 2400w"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          type="image/avif"
        />
        {/* Prioritas 2: WebP */}
        <source
          srcSet="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&fm=webp&w=400&q=80 400w,
                  https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&fm=webp&w=800&q=80 800w,
                  https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&fm=webp&w=1200&q=80 1200w,
                  https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&fm=webp&w=1600&q=80 1600w,
                  https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&fm=webp&w=2400&q=80 2400w"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          type="image/webp"
        />
        {/* Fallback JPG (HD) */}
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"
          alt="Proyek pembangunan rumah modern dua lantai karya Bangun Jaya Konstruksi di kawasan perumahan elite Jakarta Selatan"
          fetchPriority="high"
          decoding="async"
          width="1200"
          height="630"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Dark Overlay (50-60%) */}
      <div className="absolute inset-0 bg-[#111111]/60 md:bg-[#111111]/55 pointer-events-none" />
      {/* Subtle bottom gradient to blend cleanly into the partner strip */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-[#111111]/40 to-transparent pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12 lg:gap-8">
          {/* Left / Center-left Content Block */}
          <div className="max-w-[820px]">
            {/* H1 Heading with Entrance Animation */}
            <h1
              id="hero-main-title"
              className={`text-white text-[38px] sm:text-[50px] md:text-[62px] lg:text-[74px] font-bold leading-[1.04] tracking-[-0.03em] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                loaded
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 -translate-y-[70px]'
              }`}
            >
              Kontraktor Bangunan Modern &amp; Terpercaya di Indonesia
            </h1>

            {/* Horizontal Decorative Separator */}
            <div
              className={`w-24 h-[3px] bg-[#DA281E] my-6 sm:my-8 transition-transform origin-left duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                loaded ? 'scale-x-100' : 'scale-x-0'
              }`}
            />

            {/* Paragraph with Entrance Animation */}
            <p
              className={`text-white/85 text-[15px] sm:text-[17px] md:text-[18px] leading-[1.6] max-w-[600px] mb-8 sm:mb-10 font-normal transition-all duration-1000 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                loaded
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-[70px]'
              }`}
            >
              Kami bangga dengan pendekatan kolaboratif, bekerja erat bersama klien untuk mewujudkan visi konstruksi yang kokoh, tepat waktu, dan berstandar kualitas tertinggi.
            </p>

            {/* Hero CTA Group */}
            <div
              className={`flex flex-wrap items-center gap-4 sm:gap-5 transition-opacity duration-1000 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <a
                href="#about"
                onClick={scrollToAbout}
                id="hero-get-started-btn"
                className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 bg-[#DA281E] hover:bg-[#b91f18] text-white text-[14px] sm:text-[15px] font-semibold rounded-[4px] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
              >
                Mulai Konsultasi
              </a>
              <a
                href="#contact"
                onClick={scrollToContact}
                id="hero-free-consultations-btn"
                className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 bg-transparent hover:bg-white text-white hover:text-[#111111] border border-white/70 hover:border-white text-[14px] sm:text-[15px] font-semibold rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                Konsultasi Gratis
              </a>
            </div>
          </div>

          {/* Right Lower Decorative Circular Badge (180x180) */}
          <div
            className={`self-end lg:self-end mt-6 lg:mt-0 transition-all duration-1000 delay-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <a
              href="#contact"
              onClick={scrollToContact}
              className="group relative block w-[135px] h-[135px] sm:w-[160px] sm:h-[160px] lg:w-[180px] lg:h-[180px] transition-transform duration-300 hover:scale-105"
              aria-label="Hubungi Bangun Jaya Konstruksi"
            >
              {/* Rotating Circular Typography SVG */}
              <svg
                className="w-full h-full animate-spin-slow origin-center"
                viewBox="0 0 180 180"
                fill="none"
              >
                <path
                  id="circlePath"
                  d="M 90, 90 m -70, 0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
                  fill="none"
                />
                <text className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] uppercase fill-white/90">
                  <textPath href="#circlePath" startOffset="0%">
                    • BANGUN JAYA KONSTRUKSI • SEJAK 2010 •
                  </textPath>
                </text>
              </svg>

              {/* Fixed Center 4-Point Red Accent Star with Circular Container */}
              <div className="absolute inset-0 m-auto w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-[#131415]/90 border border-white/20 flex items-center justify-center shadow-lg group-hover:border-[#DA281E] transition-colors">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 text-[#DA281E] transition-transform duration-300 group-hover:scale-115"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  {/* Four-point architectural star / diamond glyph */}
                  <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
                </svg>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
