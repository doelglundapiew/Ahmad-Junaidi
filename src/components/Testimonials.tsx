import React, { useState, useEffect, useRef } from 'react';
import { StarIcon, QuoteIcon } from './Icons';
import { TestimonialSlide } from '../types';
import { SafeImage } from './SafeImage';

const testimonialSlides: TestimonialSlide[] = [
  {
    id: 0,
    testimonials: [
      {
        id: 't1',
        quote:
          'Sebagai arsitek, menemukan kontraktor yang memahami detail rancangan teknis dan mengeksekusinya tanpa cela adalah kunci. Bangun Jaya Konstruksi telah menjadi mitra luar biasa yang mewujudkan rancangan kami dengan presisi tinggi.',
        author: 'Ir. Hendra Gunawan',
        role: 'Kepala Arsitek, PT Graha Sentosa',
        avatar:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      },
      {
        id: 't2',
        quote:
          'Bangun Jaya Konstruksi telah menyelesaikan beberapa proyek pergudangan dan pabrik untuk grup perusahaan kami. Dedikasi terhadap mutu, efisiensi waktu, dan keterbukaan komunikasi sangat memuaskan.',
        author: 'Budi Hartono, M.M.',
        role: 'Direktur Utama, PT Cahaya Mandiri',
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      },
    ],
  },
  {
    id: 1,
    testimonials: [
      {
        id: 't3',
        quote:
          'Bekerja bersama tim Bangun Jaya Konstruksi memberikan ketenangan pikiran. Pengawasan K3 sangat disiplin dan ketepatan jadwal kurva-S selalu terjaga melampaui ekspektasi kami.',
        author: 'Ratna Dewi, S.T.',
        role: 'Senior Project Manager',
        avatar:
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      },
      {
        id: 't4',
        quote:
          'Setiap proyek klaster perumahan yang kami kerjasamakan selalu diselesaikan dengan standar finishing yang rapi dan material berkualitas terbaik. Mitra terpercaya jangka panjang.',
        author: 'Agus Setiawan',
        role: 'Pengembang Properti Residensial',
        avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      },
    ],
  },
  {
    id: 2,
    testimonials: [
      {
        id: 't5',
        quote:
          'Profesionalisme dan integritas tim Bangun Jaya Konstruksi patut diacungi jempol. Seluruh proses pengadaan, pembangunan, hingga sertifikat laik fungsi dibantu dengan sangat tuntas.',
        author: 'Siti Rahmawati',
        role: 'General Manager Operasional',
        avatar:
          'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
      },
      {
        id: 't6',
        quote:
          'Kemampuan mereka dalam mengoptimalkan biaya tanpa mengorbankan kualitas struktural menjadikan mereka salah satu kontraktor terbaik di Indonesia saat ini.',
        author: 'Ir. Hendra Gunawan',
        role: 'Kepala Arsitek, PT Graha Sentosa',
        avatar:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      },
    ],
  },
];

export const Testimonials: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideCount = testimonialSlides.length;

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, slideCount]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slideCount);
  };

  return (
    <section
      id="testimonials"
      className="testimonial-section py-20 sm:py-24 lg:py-32 bg-[#F6F6F6] border-t border-[#E5E5E5] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header with Navigation Arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-5 h-[2px] bg-[#DA281E]" />
              <span className="text-[#DA281E] text-[13px] font-bold uppercase tracking-wider">
                Testimoni Klien
              </span>
            </div>

            <h2 className="text-[#131415] text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.12] tracking-[-0.025em]">
              Apa Kata Klien Tentang Layanan Bangun Jaya Konstruksi
            </h2>
          </div>

          {/* Carousel Arrow Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              aria-label="Previous testimonial slide"
              className="w-11 h-11 rounded-[4px] border border-[#131415] bg-transparent hover:bg-[#DA281E] hover:border-[#DA281E] text-[#131415] hover:text-white flex items-center justify-center transition-all duration-300 cursor-pointer shadow-xs"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next testimonial slide"
              className="w-11 h-11 rounded-[4px] border border-[#131415] bg-transparent hover:bg-[#DA281E] hover:border-[#DA281E] text-[#131415] hover:text-white flex items-center justify-center transition-all duration-300 cursor-pointer shadow-xs"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Slider Container */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {testimonialSlides.map((slide) => (
              <div key={slide.id} className="w-full shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {slide.testimonials.map((t) => (
                    <div
                      key={t.id}
                      className="bg-white rounded-[6px] p-8 sm:p-10 border border-[#E5E5E5] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        {/* Rating Stars & Quote Icon */}
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <StarIcon key={i} className="w-4 h-4 text-[#DA281E]" />
                            ))}
                          </div>
                          <QuoteIcon className="w-8 h-8 text-[#DA281E]/30" />
                        </div>

                        {/* Testimonial Quote Text */}
                        <p className="text-[#202020] text-[15px] sm:text-[16px] leading-[1.65] font-normal mb-8">
                          "{t.quote}"
                        </p>
                      </div>

                      {/* Author Info */}
                      <div className="flex items-center gap-4 pt-6 border-t border-[#E5E5E5]">
                        <SafeImage
                          src={t.avatar}
                          alt={`Foto profil ${t.author} klien mitra terpercaya Bangun Jaya Konstruksi`}
                          className="w-12 h-12 rounded-full object-cover border-2 border-[#DA281E]"
                        />
                        <div>
                          <h4 className="text-[#131415] text-[16px] font-bold">
                            {t.author}
                          </h4>
                          <span className="text-[#8A8A8A] text-[13px] font-medium">
                            {t.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Indicators / Dots */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {testimonialSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 transition-all duration-300 rounded-full ${
                currentSlide === idx
                  ? 'w-8 bg-[#DA281E]'
                  : 'w-2 bg-[#131415]/20 hover:bg-[#131415]/50'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
