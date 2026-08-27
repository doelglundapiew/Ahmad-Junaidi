import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'Berapa estimasi waktu pembangunan rumah 2 lantai di Bangun Jaya Konstruksi?',
    answer:
      'Untuk rumah 2 lantai ukuran standar (150–200 m²), estimasi pengerjaan berkisar antara 6 hingga 10 bulan tergantung spesifikasi material dan tingkat kerumitan desain arsitektur.',
  },
  {
    question: 'Apakah Bangun Jaya Konstruksi menyediakan jasa desain arsitektur gratis?',
    answer:
      'Ya, untuk klien yang mengikat kontrak pembangunan bersama kami, kami memberikan jasa konsultasi dan desain awal arsitektur 3D secara GRATIS sebagai bagian terpadu dari paket layanan.',
  },
  {
    question: 'Bagaimana sistem pembayaran proyek konstruksi, apakah bisa dicicil per tahap?',
    answer:
      'Kami menerapkan sistem pembayaran bertahap (termijn) yang transparan dan aman sesuai kurva-S progres pekerjaan: DP 30% di awal, 30% di tahap struktur utama, 25% di tahap finishing & MEP, dan 15% pada serah terima kunci serta garansi.',
  },
  {
    question: 'Apakah Bangun Jaya Konstruksi melayani renovasi rumah tanpa mengganggu penghuni?',
    answer:
      'Tentu. Tim kami menerapkan SOP proteksi area kerja menggunakan dust barrier khusus dan pengaturan jam kerja bertahap sehingga privasi serta kenyamanan penghuni tetap terjaga selama renovasi berlangsung.',
  },
  {
    question: 'Berapa lama garansi struktur dan pemeliharaan yang diberikan?',
    answer:
      'Kami memberikan jaminan sertifikat Garansi Struktur Utama hingga 10 tahun dan masa retensi pemeliharaan finishing selama 3 hingga 6 bulan pasca serah terima bangunan.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="faq-section py-20 sm:py-24 lg:py-32 bg-white border-t border-[#E5E5E5]">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-5 h-[2px] bg-[#DA281E]" />
            <span className="text-[#DA281E] text-[13px] font-bold uppercase tracking-wider">
              Tanya Jawab (FAQ)
            </span>
            <span className="w-5 h-[2px] bg-[#DA281E]" />
          </div>

          <h2 className="text-[#131415] text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.12] tracking-[-0.025em]">
            Pertanyaan Umum Seputar Jasa Konstruksi
          </h2>
          <p className="text-[#545454] text-[15px] sm:text-[16px] mt-4">
            Informasi penting mengenai proses, estimasi durasi, dan sistem pembayaran sebelum memulai proyek Anda.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-[#E5E5E5] rounded-[6px] overflow-hidden transition-all duration-200 hover:border-[#DA281E]/40"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 sm:p-6 text-left bg-white hover:bg-[#F9F9F9] flex items-center justify-between gap-4 cursor-pointer transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-[16px] sm:text-[18px] font-bold text-[#131415] leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#DA281E] text-white border-[#DA281E] rotate-180'
                        : 'border-[#E5E5E5] text-[#131415] bg-[#F6F6F6]'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-[#545454] text-[15px] leading-[1.65] border-t border-[#F0F0F0] pt-4 bg-white animate-fadeIn">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra Help Callout */}
        <div className="mt-12 text-center p-6 rounded-[6px] bg-[#F6F6F6] border border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-[16px] font-bold text-[#131415]">Punya pertanyaan lain seputar proyek Anda?</h4>
            <p className="text-[14px] text-[#545454]">Tim konsultan teknis kami siap menjawab via WhatsApp 24/7.</p>
          </div>
          <a
            href="https://wa.me/6285183121424?text=Halo%20Bangun%20Jaya%20Konstruksi%2C%20saya%20ingin%20bertanya%20mengenai%20proyek%20konstruksi."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold rounded-[4px] inline-flex items-center gap-2 shrink-0 transition-all shadow-xs"
          >
            Tanya via WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
};
