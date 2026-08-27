import React from 'react';
import { ArrowUpRightIcon } from './Icons';
import { ProjectItem } from '../types';
import { SafeImage } from './SafeImage';
import { ProjectCardSkeleton } from './Skeletons';

interface ProjectsProps {
  isLoading?: boolean;
}

const projectsData: (ProjectItem & { alt: string })[] = [
  {
    id: 'river-edge',
    title: 'Gedung Perkantoran Sudirman Tower',
    dateRange: 'Oktober 2023 - Maret 2024',
    category: 'Arsitektur Komersial',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80',
    alt: 'Pembangunan gedung perkantoran Sudirman Tower Jakarta Selatan oleh kontraktor Bangun Jaya Konstruksi',
  },
  {
    id: 'urban-dev',
    title: 'Pusat Logistik & Pergudangan Cikarang',
    dateRange: 'Oktober 2022 - Mei 2024',
    category: 'Teknik Industri',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    alt: 'Konstruksi fasilitas gudang logistik dan pabrik modern kawasan industri Cikarang Bangun Jaya',
  },
  {
    id: 'mountain-sky',
    title: 'Kompleks Hunian Green Valley Residence',
    dateRange: 'Oktober 2023 - Maret 2024',
    category: 'Kompleks Residensial',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    alt: 'Pembangunan perumahan mewah Green Valley Residence dua lantai karya Bangun Jaya Konstruksi',
  },
  {
    id: 'outdoor-building',
    title: 'Pusat Bisnis & Rekreasi Modern BSD',
    dateRange: 'Juli 2021 - Agustus 2024',
    category: 'Infrastruktur Modern',
    image:
      'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1000&q=80',
    alt: 'Pembangunan pusat bisnis ruko komersial modern BSD City Tangerang oleh Bangun Jaya Konstruksi',
  },
];

export const Projects: React.FC<ProjectsProps> = ({ isLoading = false }) => {
  return (
    <section id="projects" className="project-section py-20 sm:py-24 lg:py-32 bg-[#F6F6F6] border-t border-b border-[#E5E5E5]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-5 h-[2px] bg-[#DA281E]" />
              <span className="text-[#DA281E] text-[13px] font-bold uppercase tracking-wider">
                Portofolio Proyek
              </span>
            </div>

            <h2 className="text-[#131415] text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.12] tracking-[-0.025em]">
              Proyek Unggulan yang Telah Kami Selesaikan
            </h2>
          </div>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#131415] hover:text-[#DA281E] transition-colors"
            >
              <span>Jelajahi Semua Portofolio</span>
              <ArrowUpRightIcon className="w-4 h-4 text-[#DA281E]" />
            </a>
          </div>
        </div>

        {/* 4 Project Cards Grid (2x2 on desktop/tablet) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {isLoading ? (
            <>
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
            </>
          ) : (
            projectsData.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-[6px] border border-[#E5E5E5] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-400"
              >
                {/* Image Container with Restrained Zoom & Skeleton Loading Screen */}
                <div className="relative aspect-16/10 sm:aspect-16/11 overflow-hidden bg-[#131415]">
                  <SafeImage
                    src={project.image}
                    alt={project.alt}
                    skeletonTheme="dark"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  
                  {/* Subtle dark gradient overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity pointer-events-none" />

                  {/* Floating Category Badge */}
                  <div className="absolute top-4 left-4 bg-[#131415]/80 backdrop-blur-xs px-3 py-1 rounded-[3px] text-white text-[12px] font-medium border border-white/10 z-10">
                    {project.category}
                  </div>

                  {/* Corner Red Accent Arrow on hover */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#DA281E] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg z-10">
                    <ArrowUpRightIcon className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Meta Area */}
                <div className="p-6 sm:p-7 flex items-center justify-between">
                  <div>
                    <h3 className="text-[#131415] text-[20px] sm:text-[22px] font-bold leading-tight mb-2 group-hover:text-[#DA281E] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[#8A8A8A] text-[13px] sm:text-[14px] font-normal">
                      {project.dateRange}
                    </p>
                  </div>

                  <div className="h-8 w-8 rounded-full border border-[#E5E5E5] group-hover:border-[#DA281E] group-hover:bg-[#DA281E] flex items-center justify-center transition-colors">
                    <ArrowUpRightIcon className="w-4 h-4 text-[#545454] group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Mobile View All link */}
        <div className="mt-8 text-center md:hidden">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#131415] hover:text-[#DA281E] transition-colors"
          >
            <span>Jelajahi Semua Portofolio</span>
            <ArrowUpRightIcon className="w-4 h-4 text-[#DA281E]" />
          </a>
        </div>

      </div>
    </section>
  );
};
