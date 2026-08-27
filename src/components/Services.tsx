import React from 'react';
import { CheckmarkIcon, ArrowUpRightIcon } from './Icons';
import { ServiceItem } from '../types';
import { SafeImage } from './SafeImage';
import { ServiceCardSkeleton } from './Skeletons';

interface ServicesProps {
  isLoading?: boolean;
}

const servicesData: (ServiceItem & { alt: string })[] = [
  {
    id: 'commercial',
    title: 'Konstruksi Gedung Komersial',
    image:
      'https://images.unsplash.com/photo-1579624584281-7917917055d9?w=800&q=80',
    alt: 'Pembangunan gedung komersial bertingkat dan perkantoran modern oleh kontraktor Bangun Jaya Konstruksi Jakarta',
    description:
      'Pembangunan gedung perkantoran, ruko, pusat perbelanjaan, dan fasilitas komersial dengan struktur berstandar tinggi, efisien, dan tepat waktu.',
    benefits: [
      'Perencanaan arsitektur & struktur terpadu',
      'Manajemen proyek & kurva-S ketat',
      'Standar K3 & keselamatan kerja teruji',
    ],
  },
  {
    id: 'renovation',
    title: 'Renovasi Rumah & Interior',
    image:
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80',
    alt: 'Renovasi rumah tinggal modern minimalis dan penataan interior estetis berkualitas Bangun Jaya Konstruksi',
    description:
      'Peremajaan hunian, perluasan ruang, dan penataan ulang interior dengan pengerjaan finishing rapi, material berkualitas, dan fungsional.',
    benefits: [
      'Konsultasi tata ruang & material',
      'Pengerjaan cepat tanpa mengorbankan mutu',
      'Garansi pemeliharaan pasca renovasi',
    ],
  },
  {
    id: 'architecture-planning',
    title: 'Desain Arsitektur & Perencanaan',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    alt: 'Perencanaan desain arsitektur 3D dan penyusunan RAB proyek konstruksi Bangun Jaya Konstruksi',
    description:
      'Layanan desain visual 3D, gambar kerja detail, perhitungan struktur sipil dan RAB akurat untuk memastikan kelayakan serta izin konstruksi.',
    benefits: [
      'Desain arsitektur modern & adaptif',
      'Rencana Anggaran Biaya (RAB) transparan',
      'Kelengkapan dokumen teknis & IMB/PBG',
    ],
  },
];

export const Services: React.FC<ServicesProps> = ({ isLoading = false }) => {
  return (
    <section id="services" className="service-section py-20 sm:py-24 lg:py-32 bg-[#ffffff] border-t border-[#E5E5E5]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header: Center-aligned */}
        <div className="text-center max-w-[760px] mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-5 h-[2px] bg-[#DA281E]" />
            <span className="text-[#DA281E] text-[13px] font-bold uppercase tracking-wider">
              Layanan Kami
            </span>
            <span className="w-5 h-[2px] bg-[#DA281E]" />
          </div>

          <h2 className="text-[#131415] text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.12] tracking-[-0.025em]">
            Keahlian Berkualitas, Solusi Konstruksi Terpercaya
          </h2>
        </div>

        {/* 3 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {isLoading ? (
            <>
              <ServiceCardSkeleton />
              <ServiceCardSkeleton />
              <ServiceCardSkeleton />
            </>
          ) : (
            servicesData.map((service) => (
              <div
                key={service.id}
                className="group bg-white rounded-[6px] border border-[#E5E5E5] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:border-[#DA281E]/40 hover:-translate-y-1"
              >
                {/* Image Container with Skeleton Placeholder & Zoom on Hover */}
                <div className="relative aspect-16/10 overflow-hidden bg-[#131415]">
                  <SafeImage
                    src={service.image}
                    alt={service.alt}
                    skeletonTheme="dark"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors duration-300 pointer-events-none" />
                  
                  {/* Red bottom accent border on image */}
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#DA281E] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </div>

                {/* Service Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[#131415] text-[20px] sm:text-[22px] font-bold leading-snug mb-3 group-hover:text-[#DA281E] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-[#545454] text-[14px] sm:text-[15px] leading-[1.6] mb-6">
                      {service.description}
                    </p>

                    {/* Bullet Benefits */}
                    <div className="space-y-2.5 pt-4 border-t border-[#E5E5E5] mb-6">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <CheckmarkIcon className="w-4 h-4 text-[#DA281E] shrink-0 mt-0.5" />
                          <span className="text-[13px] sm:text-[14px] text-[#202020] font-medium">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Read More Link */}
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#131415] group-hover:text-[#DA281E] transition-colors mt-2"
                  >
                    <span>Lihat Detail Layanan</span>
                    <ArrowUpRightIcon className="w-4 h-4 text-[#DA281E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 sm:mt-16">
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent hover:bg-[#DA281E] text-[#131415] hover:text-white border-2 border-[#131415] hover:border-[#DA281E] text-[14px] font-semibold rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer shadow-xs"
          >
            Lihat Semua Layanan
          </a>
        </div>

      </div>
    </section>
  );
};
