import React, { useState, useEffect, useRef } from 'react';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  PhoneIcon,
  MailIcon,
  ClockIcon,
  ChevronDownIcon,
} from './Icons';

interface HeaderProps {
  onQuoteClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onQuoteClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);
  const [mobileHomeDropdownOpen, setMobileHomeDropdownOpen] = useState(false);
  const [mobilePagesDropdownOpen, setMobilePagesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const homeDropdownRef = useRef<HTMLDivElement>(null);
  const pagesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close on Escape or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setHomeDropdownOpen(false);
        setPagesDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId?: string) => {
    if (targetId) {
      e.preventDefault();
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50 w-full">
      {/* Primary Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 px-4 sm:px-6 lg:px-10 ${
          scrolled
            ? 'bg-[#131415]/95 backdrop-blur-md shadow-lg py-3.5'
            : 'bg-transparent py-4 lg:py-6'
        }`}
      >
        <div className="max-w-[1320px] mx-auto flex items-center justify-between">
          {/* Logo - Bangun Jaya Konstruksi */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="flex items-center gap-2.5 focus:outline-hidden focus:ring-2 focus:ring-[#DA281E]"
            aria-label="Bangun Jaya Konstruksi"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#DA281E] flex items-center justify-center rounded-[3px] text-white font-black text-lg tracking-tighter shadow-md">
              BJ
            </div>
            <div className="flex flex-col">
              <span className="text-white text-[18px] sm:text-[20px] font-black tracking-tight leading-none uppercase">
                BANGUN<span className="text-[#DA281E]">JAYA</span>
              </span>
              <span className="text-white/60 text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] uppercase leading-tight">
                KONSTRUKSI
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7 xl:space-x-9 text-white font-medium text-[14px]">
            {/* Beranda Dropdown */}
            <div
              className="relative"
              ref={homeDropdownRef}
              onMouseEnter={() => setHomeDropdownOpen(true)}
              onMouseLeave={() => setHomeDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-1.5 py-2 text-white hover:text-[#DA281E] transition-colors cursor-pointer"
                aria-expanded={homeDropdownOpen}
                onClick={() => setHomeDropdownOpen(!homeDropdownOpen)}
              >
                <span>Beranda</span>
                <ChevronDownIcon
                  className={`w-3 h-3 transition-transform duration-200 ${
                    homeDropdownOpen ? 'rotate-180 text-[#DA281E]' : 'text-white/70'
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute top-full left-0 w-48 py-2 bg-[#131415] border border-white/10 rounded-md shadow-2xl transition-all duration-200 origin-top-left ${
                  homeDropdownOpen
                    ? 'opacity-100 scale-100 visible translate-y-0 pointer-events-auto'
                    : 'opacity-0 scale-95 invisible -translate-y-1 pointer-events-none'
                }`}
              >
                <a
                  href="#hero"
                  onClick={(e) => handleLinkClick(e, 'hero')}
                  className="block px-4 py-2 text-sm text-white/90 hover:text-white hover:bg-[#DA281E] transition-colors"
                >
                  Beranda Utama
                </a>
                <a
                  href="#about"
                  onClick={(e) => handleLinkClick(e, 'about')}
                  className="block px-4 py-2 text-sm text-white/90 hover:text-white hover:bg-[#DA281E] transition-colors"
                >
                  Beranda Alternatif
                </a>
              </div>
            </div>

            <a
              href="#about"
              onClick={(e) => handleLinkClick(e, 'about')}
              className="py-2 text-white hover:text-[#DA281E] transition-colors"
            >
              Tentang Kami
            </a>

            <a
              href="#services"
              onClick={(e) => handleLinkClick(e, 'services')}
              className="py-2 text-white hover:text-[#DA281E] transition-colors"
            >
              Layanan
            </a>

            {/* Halaman Dropdown */}
            <div
              className="relative"
              ref={pagesDropdownRef}
              onMouseEnter={() => setPagesDropdownOpen(true)}
              onMouseLeave={() => setPagesDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-1.5 py-2 text-white hover:text-[#DA281E] transition-colors cursor-pointer"
                aria-expanded={pagesDropdownOpen}
                onClick={() => setPagesDropdownOpen(!pagesDropdownOpen)}
              >
                <span>Halaman</span>
                <ChevronDownIcon
                  className={`w-3 h-3 transition-transform duration-200 ${
                    pagesDropdownOpen ? 'rotate-180 text-[#DA281E]' : 'text-white/70'
                  }`}
                />
              </button>

              <div
                className={`absolute top-full -left-4 w-52 py-2 bg-[#131415] border border-white/10 rounded-md shadow-2xl transition-all duration-200 origin-top-left z-50 ${
                  pagesDropdownOpen
                    ? 'opacity-100 scale-100 visible translate-y-0 pointer-events-auto'
                    : 'opacity-0 scale-95 invisible -translate-y-1 pointer-events-none'
                }`}
              >
                <a
                  href="#projects"
                  onClick={(e) => handleLinkClick(e, 'projects')}
                  className="block px-4 py-1.5 text-[13px] text-white/90 hover:text-white hover:bg-[#DA281E] transition-colors"
                >
                  Portofolio Proyek
                </a>
                <a
                  href="#projects"
                  onClick={(e) => handleLinkClick(e, 'projects')}
                  className="block px-4 py-1.5 text-[13px] text-white/90 hover:text-white hover:bg-[#DA281E] transition-colors"
                >
                  Detail Proyek
                </a>
                <a
                  href="#testimonials"
                  onClick={(e) => handleLinkClick(e, 'testimonials')}
                  className="block px-4 py-1.5 text-[13px] text-white/90 hover:text-white hover:bg-[#DA281E] transition-colors"
                >
                  Artikel &amp; Berita
                </a>
                <a
                  href="#testimonials"
                  onClick={(e) => handleLinkClick(e, 'testimonials')}
                  className="block px-4 py-1.5 text-[13px] text-white/90 hover:text-white hover:bg-[#DA281E] transition-colors"
                >
                  Detail Artikel
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="block px-4 py-1.5 text-[13px] text-white/90 hover:text-white hover:bg-[#DA281E] transition-colors"
                >
                  Kebijakan Privasi
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="block px-4 py-1.5 text-[13px] text-white/90 hover:text-white hover:bg-[#DA281E] transition-colors"
                >
                  Syarat &amp; Ketentuan
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="block px-4 py-1.5 text-[13px] text-white/90 hover:text-white hover:bg-[#DA281E] transition-colors"
                >
                  Tanya Jawab (FAQ)
                </a>
              </div>
            </div>

            <a
              href="#why-choose-us"
              onClick={(e) => handleLinkClick(e, 'why-choose-us')}
              className="py-2 text-white hover:text-[#DA281E] transition-colors"
            >
              Tim Kami
            </a>
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              onClick={(e) => {
                if (onQuoteClick) {
                  e.preventDefault();
                  onQuoteClick();
                } else {
                  handleLinkClick(e, 'contact');
                }
              }}
              id="header-get-quote-btn"
              className="inline-flex items-center justify-center px-5 h-[46px] bg-[#DA281E] hover:bg-[#b91f18] text-white text-[14px] font-semibold rounded-[4px] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md cursor-pointer whitespace-nowrap"
            >
              Minta Penawaran
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="text-[13px] font-semibold bg-[#DA281E] text-white px-3 py-1.5 rounded-[4px] sm:inline-block whitespace-nowrap"
            >
              Minta Penawaran
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-[#DA281E] focus:outline-hidden focus:ring-2 focus:ring-[#DA281E] rounded-md"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <div className="w-6 h-5 flex flex-col justify-between items-end">
                <span
                  className={`h-0.5 bg-white transition-all duration-300 ${
                    mobileMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'
                  }`}
                />
                <span
                  className={`h-0.5 bg-white transition-all duration-300 ${
                    mobileMenuOpen ? 'opacity-0' : 'w-5'
                  }`}
                />
                <span
                  className={`h-0.5 bg-white transition-all duration-300 ${
                    mobileMenuOpen ? 'w-6 -rotate-45 -translate-y-2.5' : 'w-6'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Off-Canvas / Fullscreen Drawer Menu */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileMenuOpen ? 'visible' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`fixed inset-0 bg-black/80 transition-opacity duration-300 ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`fixed top-0 right-0 w-full max-w-[340px] sm:max-w-[380px] h-full bg-[#131415] border-l border-white/10 p-6 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-out shadow-2xl ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            {/* Top row with Logo and Close */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-[#DA281E] flex items-center justify-center rounded-[3px] text-white font-black text-sm">
                  BJ
                </div>
                <span className="text-white text-[16px] font-black tracking-tight uppercase">
                  BANGUN<span className="text-[#DA281E]">JAYA</span>
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/70 hover:text-white p-2"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            {/* Mobile Nav Links */}
            <nav className="py-6 space-y-4">
              {/* Beranda with Submenu */}
              <div>
                <button
                  onClick={() => setMobileHomeDropdownOpen(!mobileHomeDropdownOpen)}
                  className="flex items-center justify-between w-full text-left text-white text-[16px] font-medium py-2 border-b border-white/5"
                >
                  <span>Beranda</span>
                  <ChevronDownIcon
                    className={`w-4 h-4 transition-transform ${
                      mobileHomeDropdownOpen ? 'rotate-180 text-[#DA281E]' : ''
                    }`}
                  />
                </button>
                {mobileHomeDropdownOpen && (
                  <div className="pl-4 py-2 space-y-2 border-l-2 border-[#DA281E] mt-2">
                    <a
                      href="#hero"
                      onClick={(e) => handleLinkClick(e, 'hero')}
                      className="block text-sm text-white/80 hover:text-[#DA281E]"
                    >
                      Beranda Utama
                    </a>
                    <a
                      href="#about"
                      onClick={(e) => handleLinkClick(e, 'about')}
                      className="block text-sm text-white/80 hover:text-[#DA281E]"
                    >
                      Beranda Alternatif
                    </a>
                  </div>
                )}
              </div>

              <a
                href="#about"
                onClick={(e) => handleLinkClick(e, 'about')}
                className="block text-white text-[16px] font-medium py-2 border-b border-white/5 hover:text-[#DA281E]"
              >
                Tentang Kami
              </a>

              <a
                href="#services"
                onClick={(e) => handleLinkClick(e, 'services')}
                className="block text-white text-[16px] font-medium py-2 border-b border-white/5 hover:text-[#DA281E]"
              >
                Layanan
              </a>

              {/* Halaman with Submenu */}
              <div>
                <button
                  onClick={() => setMobilePagesDropdownOpen(!mobilePagesDropdownOpen)}
                  className="flex items-center justify-between w-full text-left text-white text-[16px] font-medium py-2 border-b border-white/5"
                >
                  <span>Halaman</span>
                  <ChevronDownIcon
                    className={`w-4 h-4 transition-transform ${
                      mobilePagesDropdownOpen ? 'rotate-180 text-[#DA281E]' : ''
                    }`}
                  />
                </button>
                {mobilePagesDropdownOpen && (
                  <div className="pl-4 py-2 space-y-2 border-l-2 border-[#DA281E] mt-2 max-h-48 overflow-y-auto">
                    <a
                      href="#projects"
                      onClick={(e) => handleLinkClick(e, 'projects')}
                      className="block text-sm text-white/80 hover:text-[#DA281E]"
                    >
                      Portofolio Proyek
                    </a>
                    <a
                      href="#projects"
                      onClick={(e) => handleLinkClick(e, 'projects')}
                      className="block text-sm text-white/80 hover:text-[#DA281E]"
                    >
                      Detail Proyek
                    </a>
                    <a
                      href="#testimonials"
                      onClick={(e) => handleLinkClick(e, 'testimonials')}
                      className="block text-sm text-white/80 hover:text-[#DA281E]"
                    >
                      Artikel &amp; Berita
                    </a>
                    <a
                      href="#testimonials"
                      onClick={(e) => handleLinkClick(e, 'testimonials')}
                      className="block text-sm text-white/80 hover:text-[#DA281E]"
                    >
                      Detail Artikel
                    </a>
                    <a
                      href="#contact"
                      onClick={(e) => handleLinkClick(e, 'contact')}
                      className="block text-sm text-white/80 hover:text-[#DA281E]"
                    >
                      Kebijakan Privasi
                    </a>
                    <a
                      href="#contact"
                      onClick={(e) => handleLinkClick(e, 'contact')}
                      className="block text-sm text-white/80 hover:text-[#DA281E]"
                    >
                      Syarat &amp; Ketentuan
                    </a>
                  </div>
                )}
              </div>

              <a
                href="#why-choose-us"
                onClick={(e) => handleLinkClick(e, 'why-choose-us')}
                className="block text-white text-[16px] font-medium py-2 border-b border-white/5 hover:text-[#DA281E]"
              >
                Tim Kami
              </a>
            </nav>

            {/* Mobile CTA */}
            <div className="mt-4">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="flex items-center justify-center w-full py-3 bg-[#DA281E] hover:bg-[#b91f18] text-white font-semibold rounded-[4px] text-center"
              >
                Minta Penawaran
              </a>
            </div>
          </div>

          {/* Mobile Footer Utility & Socials */}
          <div className="pt-6 border-t border-white/10 text-xs text-white/70 space-y-3">
            <a
              href="https://wa.me/6285183121424"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#DA281E] transition-colors"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#DA281E]" />
              <span>0851-8312-1424</span>
            </a>
            <div className="flex items-center gap-2">
              <MailIcon className="w-3.5 h-3.5 text-[#DA281E]" />
              <span>info@bangunjaya.co.id</span>
            </div>
            <div className="flex items-center gap-2">
              <ClockIcon className="w-3.5 h-3.5 text-[#DA281E]" />
              <span>Sen-Jum: 08.00 - 17.00</span>
            </div>
            <div className="flex items-center gap-4 pt-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-1 text-white hover:text-[#DA281E]">
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-1 text-white hover:text-[#DA281E]">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="p-1 text-white hover:text-[#DA281E]">
                <TikTokIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
