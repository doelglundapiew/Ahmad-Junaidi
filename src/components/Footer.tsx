import React, { useState } from 'react';
import { FacebookIcon, TwitterIcon, LinkedInIcon, TikTokIcon, InstagramIcon, ArrowRightIcon } from './Icons';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Mohon masukkan alamat email yang valid.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#111111] text-white pt-16 sm:pt-20 pb-12 border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Top / Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          
          {/* Col 1: Brand & Contact Info (4 cols) */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, 'hero')}
              className="inline-flex items-center gap-2.5 mb-6 group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-[4px] bg-[#DA281E] flex items-center justify-center font-black text-white text-lg tracking-tighter shadow-md">
                BJ
              </div>
              <div className="flex flex-col">
                <span className="text-[19px] font-black tracking-tight text-white leading-tight uppercase group-hover:text-[#DA281E] transition-colors">
                  Bangun Jaya
                </span>
                <span className="text-[10px] tracking-[0.2em] font-semibold text-white/50 uppercase leading-none">
                  Konstruksi
                </span>
              </div>
            </a>

            <p className="text-white/70 text-[14px] leading-[1.65] mb-6 max-w-[320px]">
              Jl. Jenderal Sudirman No. 128, Kav. 22-24, Karet Tengsin, Tanah Abang, Jakarta Pusat 10220.
            </p>

            <div className="mb-6">
              <div className="text-xs text-white/50 uppercase font-semibold tracking-wider mb-1">
                Kontak Resmi:
              </div>
              <a
                href="mailto:kontak@bangunjaya.co.id"
                className="text-[15px] font-medium text-white hover:text-[#DA281E] transition-colors block"
              >
                kontak@bangunjaya.co.id
              </a>
              <a
                href="https://wa.me/6285183121424"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-normal text-white/80 hover:text-[#DA281E] transition-colors block mt-1"
              >
                WA / Telp: 0851-8312-1424
              </a>
            </div>

            {/* Social Icons */}
            <div>
              <div className="text-xs text-white/50 uppercase font-semibold tracking-wider mb-3">
                Ikuti Kami:
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-[4px] bg-white/5 border border-white/10 hover:bg-[#DA281E] hover:border-[#DA281E] text-white flex items-center justify-center transition-all duration-300"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-[4px] bg-white/5 border border-white/10 hover:bg-[#DA281E] hover:border-[#DA281E] text-white flex items-center justify-center transition-all duration-300"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-9 h-9 rounded-[4px] bg-white/5 border border-white/10 hover:bg-[#DA281E] hover:border-[#DA281E] text-white flex items-center justify-center transition-all duration-300"
                >
                  <TikTokIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-[4px] bg-white/5 border border-white/10 hover:bg-[#DA281E] hover:border-[#DA281E] text-white flex items-center justify-center transition-all duration-300"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter / X"
                  className="w-9 h-9 rounded-[4px] bg-white/5 border border-white/10 hover:bg-[#DA281E] hover:border-[#DA281E] text-white flex items-center justify-center transition-all duration-300"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Company Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-[16px] font-bold text-white mb-5 tracking-tight">
              Perusahaan
            </h4>
            <ul className="space-y-3 text-[14px] text-white/70">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => handleNavClick(e, 'hero')}
                  className="hover:text-[#DA281E] transition-colors"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNavClick(e, 'about')}
                  className="hover:text-[#DA281E] transition-colors"
                >
                  Tentang Kami
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, 'services')}
                  className="hover:text-[#DA281E] transition-colors"
                >
                  Layanan
                </a>
              </li>
              <li>
                <a
                  href="#why-choose-us"
                  onClick={(e) => handleNavClick(e, 'why-choose-us')}
                  className="hover:text-[#DA281E] transition-colors"
                >
                  Keunggulan
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  onClick={(e) => handleNavClick(e, 'work')}
                  className="hover:text-[#DA281E] transition-colors"
                >
                  Proses Kerja
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Secondary Pages / Template Links (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-[16px] font-bold text-white mb-5 tracking-tight">
              Portofolio &amp; Layanan
            </h4>
            <ul className="space-y-3 text-[14px] text-white/70">
              <li>
                <a
                  href="#projects"
                  onClick={(e) => handleNavClick(e, 'projects')}
                  className="hover:text-[#DA281E] transition-colors"
                >
                  Gedung Komersial
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  onClick={(e) => handleNavClick(e, 'projects')}
                  className="hover:text-[#DA281E] transition-colors"
                >
                  Pusat Logistik &amp; Industri
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  onClick={(e) => handleNavClick(e, 'projects')}
                  className="hover:text-[#DA281E] transition-colors"
                >
                  Hunian Residensial
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  onClick={(e) => handleNavClick(e, 'testimonials')}
                  className="hover:text-[#DA281E] transition-colors"
                >
                  Testimoni Klien
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="hover:text-[#DA281E] transition-colors"
                >
                  Hubungi Kami
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter Subscription (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-[16px] font-bold text-white mb-3 tracking-tight">
              Buletin Konstruksi
            </h4>
            <p className="text-white/70 text-[14px] leading-[1.6] mb-5">
              Dapatkan berita terbaru proyek, inovasi arsitektur, dan wawasan konstruksi langsung ke email Anda.
            </p>

            {subscribed ? (
              <div className="p-3.5 bg-white/10 rounded-[4px] border border-[#DA281E]/40 text-[#DA281E] text-xs font-semibold">
                Terima kasih! Pendaftaran buletin Anda berhasil.
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <div className="relative flex items-center">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Alamat Email Anda"
                    required
                    className="w-full h-11 pl-4 pr-12 rounded-[4px] bg-[#1A1A1A] border border-white/15 text-white text-[13px] placeholder:text-white/40 focus:outline-hidden focus:border-[#DA281E] transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label="Berlangganan buletin"
                    className="absolute right-1 top-1 bottom-1 w-9 bg-[#DA281E] hover:bg-[#b91f18] text-white rounded-[3px] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </div>
                {error && (
                  <p className="text-[#DA281E] text-[12px] pt-1">{error}</p>
                )}
              </form>
            )}

            {/* Template links list */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-white/50">
              <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="hover:text-white transition-colors">Standar K3</a>
              <a href="#services" onClick={(e) => handleNavClick(e, 'services')} className="hover:text-white transition-colors">Sertifikasi ISO</a>
              <a href="#work" onClick={(e) => handleNavClick(e, 'work')} className="hover:text-white transition-colors">Garansi Mutu</a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/60">
          <div>
            Hak Cipta © 2025 PT Bangun Jaya Konstruksi. Seluruh hak cipta dilindungi undang-undang.
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="hover:text-[#DA281E] transition-colors"
            >
              Syarat &amp; Ketentuan
            </a>
            <span className="text-white/20">•</span>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="hover:text-[#DA281E] transition-colors"
            >
              Kebijakan Privasi
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
