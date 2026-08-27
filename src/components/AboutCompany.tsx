import React, { useState } from 'react';
import { CheckmarkIcon, ArrowRightIcon } from './Icons';
import { SafeImage } from './SafeImage';

export const AboutCompany: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision'>('mission');

  return (
    <section id="about" className="about-section py-20 sm:py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text & Tabs Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-5 h-[2px] bg-[#DA281E]" />
              <span className="text-[#DA281E] text-[13px] font-bold uppercase tracking-wider">
                Tentang Perusahaan Kami
              </span>
            </div>

            {/* Section H2 */}
            <h2 className="text-[#131415] text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.12] tracking-[-0.025em] mb-6">
              Mitra Konstruksi Terbaik &amp; Berpengalaman — Sejak 2010
            </h2>

            {/* Tab Controls */}
            <div className="flex items-center gap-8 border-b border-[#E5E5E5] mb-6">
              <button
                onClick={() => setActiveTab('mission')}
                className={`pb-3 text-[15px] font-semibold transition-all relative cursor-pointer ${
                  activeTab === 'mission'
                    ? 'text-[#131415]'
                    : 'text-[#8A8A8A] hover:text-[#131415]'
                }`}
              >
                Misi
                {activeTab === 'mission' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#DA281E]" />
                )}
              </button>

              <button
                onClick={() => setActiveTab('vision')}
                className={`pb-3 text-[15px] font-semibold transition-all relative cursor-pointer ${
                  activeTab === 'vision'
                    ? 'text-[#131415]'
                    : 'text-[#8A8A8A] hover:text-[#131415]'
                }`}
              >
                Visi
                {activeTab === 'vision' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#DA281E]" />
                )}
              </button>
            </div>

            {/* Tab Body */}
            <div className="min-h-[90px] mb-8">
              {activeTab === 'mission' ? (
                <p className="text-[#545454] text-[15px] sm:text-[16px] leading-[1.65]">
                  Kami bangga dengan pendekatan kolaboratif, bekerja erat bersama klien untuk memahami setiap tantangan, tujuan, dan visi masa depan. Mulai dari konsep desain hingga penyelesaian proyek, kami menjamin presisi, standar keselamatan kerja tinggi, dan keunggulan struktural tanpa kompromi.
                </p>
              ) : (
                <p className="text-[#545454] text-[15px] sm:text-[16px] leading-[1.65]">
                  Visi kami adalah menjadi perusahaan konstruksi dan industrial terdepan di Indonesia dengan menghadirkan karya bangunan yang kokoh, ramah lingkungan, berteknologi modern, dan memberikan nilai tambah berkelanjutan bagi setiap klien dan masyarakat.
                </p>
              )}
            </div>

            {/* Key Service Highlights / Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#DA281E]/10 flex items-center justify-center shrink-0">
                  <CheckmarkIcon className="w-3.5 h-3.5 text-[#DA281E]" />
                </div>
                <span className="text-[14px] sm:text-[15px] font-semibold text-[#202020]">
                  Insinyur &amp; Tim Bersertifikasi
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#DA281E]/10 flex items-center justify-center shrink-0">
                  <CheckmarkIcon className="w-3.5 h-3.5 text-[#DA281E]" />
                </div>
                <span className="text-[14px] sm:text-[15px] font-semibold text-[#202020]">
                  Konstruksi Berkualitas Tinggi
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#DA281E]/10 flex items-center justify-center shrink-0">
                  <CheckmarkIcon className="w-3.5 h-3.5 text-[#DA281E]" />
                </div>
                <span className="text-[14px] sm:text-[15px] font-semibold text-[#202020]">
                  Material Ramah Lingkungan
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#DA281E]/10 flex items-center justify-center shrink-0">
                  <CheckmarkIcon className="w-3.5 h-3.5 text-[#DA281E]" />
                </div>
                <span className="text-[14px] sm:text-[15px] font-semibold text-[#202020]">
                  Penyelesaian Tepat Waktu 100%
                </span>
              </div>
            </div>

            {/* About CTA */}
            <div>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#131415] hover:bg-[#DA281E] text-white text-[14px] font-semibold rounded-[4px] transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Pelajari Lebih Lanjut</span>
                <ArrowRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Layered Editorial Image Composition */}
          <div className="lg:col-span-6 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-[540px] lg:max-w-none">
              
              {/* Primary Large Construction Image */}
              <div className="relative rounded-[6px] overflow-hidden shadow-xl aspect-4/3 sm:aspect-16/11 w-[85%] sm:w-[82%]">
                <SafeImage
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                  alt="Tim insinyur dan mandor Bangun Jaya Konstruksi di lokasi proyek pembangunan gedung bertingkat"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Secondary Overlapping Construction Image */}
              <div className="absolute -bottom-8 right-0 sm:right-2 w-[55%] sm:w-[50%] aspect-4/3 rounded-[6px] overflow-hidden shadow-2xl border-4 border-white z-10">
                <SafeImage
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80"
                  alt="Pemeriksaan cetak biru gambar kerja arsitektur dan struktur bangunan proyek Bangun Jaya"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Floating Satisfied Customer Badge */}
              <div className="absolute -top-6 right-2 sm:right-10 bg-white/95 backdrop-blur-xs p-3.5 sm:p-4 rounded-[6px] shadow-xl border border-[#E5E5E5] flex items-center gap-3 z-20 transition-transform duration-300 hover:scale-103">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 border border-[#E5E5E5]">
                  <SafeImage
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
                    alt="Manajer proyek konstruksi bersertifikasi profesional Bangun Jaya Konstruksi Indonesia"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-[#131415] text-[15px] sm:text-[16px] font-bold leading-tight">
                    1.500+ Klien Puas
                  </div>
                  <div className="text-[#8A8A8A] text-[12px] font-medium">
                    Di Seluruh Indonesia
                  </div>
                </div>
              </div>

              {/* Decorative Red Accent Square behind */}
              <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-[#DA281E]/8 rounded-[6px] -z-10 pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
