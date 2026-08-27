import React from 'react';
import { WorkStepItem } from '../types';
import { SafeImage } from './SafeImage';

const stepsData: (WorkStepItem & { alt: string })[] = [
  {
    stepNumber: 'Langkah 1',
    title: 'Identifikasi & Sederhanakan',
    description:
      'Menganalisis kebutuhan ruang, studi kelayakan lahan, estimasi anggaran (RAB), dan perizinan konstruksi secara terperinci.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    alt: 'Tahap konsultasi identifikasi studi kelayakan lahan dan RAB Bangun Jaya Konstruksi',
  },
  {
    stepNumber: 'Langkah 2',
    title: 'Bangun & Kembangkan',
    description:
      'Pembuatan gambar kerja arsitektur 3D, detail struktur sipil, instalasi MEP, dan penyiapan material konstruksi berkualitas.',
    image:
      'https://images.unsplash.com/photo-1590644365607-1c5a38d07d99?w=800&q=80',
    alt: 'Proses perancangan cetak biru gambar kerja arsitektur 3D Bangun Jaya Konstruksi',
  },
  {
    stepNumber: 'Langkah 3',
    title: 'Skala & Terapkan',
    description:
      'Pelaksanaan konstruksi fisik dengan pengawasan insinyur bersertifikasi, protokol K3 ketat, dan laporan progres berkala.',
    image:
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
    alt: 'Pelaksanaan konstruksi fisik proyek lapangan berstandar K3 oleh teknisi Bangun Jaya',
  },
  {
    stepNumber: 'Langkah 4',
    title: 'Penyelesaian',
    description:
      'Inspeksi akhir menyeluruh, uji kelayakan fungsi gedung, serah terima kunci tepat waktu, serta jaminan garansi pemeliharaan.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    alt: 'Inspeksi mutu akhir dan serah terima kunci bangunan bergaransi Bangun Jaya Konstruksi',
  },
];

export const HowWeWork: React.FC = () => {
  return (
    <section id="work" className="work-section py-20 sm:py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-5 h-[2px] bg-[#DA281E]" />
            <span className="text-[#DA281E] text-[13px] font-bold uppercase tracking-wider">
              Cara Kami Bekerja
            </span>
            <span className="w-5 h-[2px] bg-[#DA281E]" />
          </div>

          <h2 className="text-[#131415] text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.12] tracking-[-0.025em]">
            Pengalaman Terbaik dengan Alur Kerja Profesional &amp; Terstruktur
          </h2>
        </div>

        {/* 4 Process Steps Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stepsData.map((step, index) => (
            <div
              key={index}
              className="group relative bg-[#F6F6F6] rounded-[6px] border border-[#E5E5E5] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-[#DA281E]/30"
            >
              {/* Step Image */}
              <div className="relative aspect-16/11 overflow-hidden bg-[#131415]">
                <SafeImage
                  src={step.image}
                  alt={step.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                />
                
                {/* Step Index Badge */}
                <div className="absolute top-3 left-3 bg-[#131415]/85 backdrop-blur-xs px-3 py-1 rounded-[3px] text-white text-[12px] font-bold uppercase tracking-wider border border-white/10 z-10">
                  0{index + 1}
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#DA281E] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </div>

              {/* Step Details */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[#DA281E] text-[12px] font-bold uppercase tracking-wider mb-2">
                    {step.stepNumber}
                  </div>

                  <h3 className="text-[#131415] text-[19px] sm:text-[21px] font-bold leading-snug mb-3 group-hover:text-[#DA281E] transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-[#545454] text-[14px] leading-[1.6]">
                    {step.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#E5E5E5]/70 flex items-center justify-between text-xs text-[#8A8A8A]">
                  <span>Tahap {index + 1} Pelaksanaan</span>
                  <span className="text-[#DA281E] font-bold">✓ Standar Mutu</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
