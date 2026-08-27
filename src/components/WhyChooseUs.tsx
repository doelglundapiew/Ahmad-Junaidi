import React from 'react';
import { CheckmarkIcon } from './Icons';
import { SafeImage } from './SafeImage';

const wcuPoints = [
  {
    num: '01',
    title: 'Insinyur & Ahli Bersertifikat',
    description:
      'Didukung tenaga ahli struktur dan arsitek berlisensi dengan dedikasi tinggi pada mutu konstruksi.',
  },
  {
    num: '02',
    title: 'Standar Mutu & Keberlanjutan',
    description:
      'Penerapan metode konstruksi ramah lingkungan dan efisiensi material berstandar internasional.',
  },
  {
    num: '03',
    title: 'Struktur Kokoh & Presisi',
    description:
      'Pengerjaan struktur bangunan komersial, industri, dan residensial dengan standar keamanan gempa teruji.',
  },
  {
    num: '04',
    title: 'Manajemen Risiko & K3',
    description:
      'Penerapan protokol keselamatan kerja ketat serta mitigasi risiko lingkungan di setiap tahapan proyek.',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="wcu-section py-20 sm:py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="max-w-[760px] mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-[2px] bg-[#DA281E]" />
            <span className="text-[#DA281E] text-[13px] font-bold uppercase tracking-wider">
              Mengapa Memilih Kami
            </span>
          </div>

          <h2 className="text-[#131415] text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.12] tracking-[-0.025em]">
            Layanan Unggul yang Menjadikan Kami Kontraktor Pilihan Utama
          </h2>
        </div>

        {/* Two Column Layout: Left Image Banner, Right 4 Structured Editorial Points */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Large Banner Image */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-[6px] overflow-hidden shadow-xl aspect-4/3 sm:aspect-16/11 lg:aspect-4/5 bg-[#131415] relative group">
              <SafeImage
                src="https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=1200&q=80"
                alt="Tim arsitek dan manajemen proyek konstruksi profesional Bangun Jaya Konstruksi Indonesia"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Floating Architectural Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-[4px] border border-white/40 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[12px] font-bold text-[#DA281E] uppercase tracking-wider">
                      Pemimpin Industri
                    </div>
                    <div className="text-[16px] font-bold text-[#131415]">
                      15+ Tahun Pengalaman
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#131415] text-white flex items-center justify-center font-bold text-sm">
                    ★
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Editorial Points */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-8">
            {wcuPoints.map((point) => (
              <div
                key={point.num}
                className="group p-6 rounded-[6px] bg-[#F6F6F6] hover:bg-white border border-[#E5E5E5] hover:border-[#DA281E]/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[20px] font-extrabold text-[#DA281E]/80 group-hover:text-[#DA281E] transition-colors">
                      {point.num}
                    </span>
                    <div className="w-6 h-6 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center group-hover:border-[#DA281E] transition-colors">
                      <CheckmarkIcon className="w-3.5 h-3.5 text-[#DA281E]" />
                    </div>
                  </div>

                  <h3 className="text-[#131415] text-[18px] sm:text-[19px] font-bold leading-snug mb-2.5 group-hover:text-[#DA281E] transition-colors">
                    {point.title}
                  </h3>

                  <p className="text-[#545454] text-[14px] leading-[1.6]">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
