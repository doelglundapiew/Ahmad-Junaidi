import React, { useState } from 'react';
import { PhoneIcon, MailIcon, ClockIcon, WhatsAppIcon } from './Icons';

/**
 * Sanitizes text input to remove any HTML tags, control characters, and dangerous symbols
 */
function sanitizeInput(input: string, maxLength: number = 500): string {
  if (!input) return '';
  return input
    .replace(/[<>]/g, '') // Strip angle brackets to prevent HTML/XSS
    .replace(/javascript:/gi, '') // Strip javascript pseudo-protocols
    .slice(0, maxLength)
    .trim();
}

/**
 * Validates phone numbers (allows digits, plus, dashes, spaces, parentheses only)
 */
function isValidPhone(phone: string): boolean {
  const phonePattern = /^[0-9+\s\-()]{8,20}$/;
  return phonePattern.test(phone.trim());
}

/**
 * Validates standard email addresses
 */
function isValidEmail(email: string): boolean {
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailPattern.test(email.trim());
}

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [lastWaUrl, setLastWaUrl] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    // Disallow raw angle brackets or dangerous input on type
    const sanitizedVal = value.replace(/[<>]/g, '');
    setFormData((prev) => ({ ...prev, [name]: sanitizedVal }));
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanFirstName = sanitizeInput(formData.firstName, 50);
    const cleanLastName = sanitizeInput(formData.lastName, 50);
    const cleanEmail = sanitizeInput(formData.email, 100);
    const cleanPhone = sanitizeInput(formData.phone, 30);
    const cleanMessage = sanitizeInput(formData.message, 1000);

    // Frontend validation: required fields
    if (!cleanFirstName || !cleanMessage) {
      setStatus('error');
      setErrorMessage('Mohon lengkapi Nama Depan dan Pesan Anda.');
      return;
    }

    // Name format check (letters, spaces, dots, hyphens only)
    const namePattern = /^[a-zA-Z\s.,'-]+$/;
    if (!namePattern.test(cleanFirstName) || (cleanLastName && !namePattern.test(cleanLastName))) {
      setStatus('error');
      setErrorMessage('Nama hanya boleh mengandung huruf dan spasi.');
      return;
    }

    // Email format validation if provided
    if (cleanEmail && !isValidEmail(cleanEmail)) {
      setStatus('error');
      setErrorMessage('Mohon masukkan alamat email yang valid.');
      return;
    }

    // Phone format validation if provided
    if (cleanPhone && !isValidPhone(cleanPhone)) {
      setStatus('error');
      setErrorMessage('Nomor telepon/WhatsApp hanya boleh berisi angka, spasi, tanda + atau -.');
      return;
    }

    const fullName = [cleanFirstName, cleanLastName].filter(Boolean).join(' ');

    const waMessage = `Halo Bangun Jaya Konstruksi, saya ingin konsultasi mengenai rencana proyek:\n\n• Nama: ${fullName}\n• Email: ${cleanEmail || '-'}\n• No. WhatsApp / HP: ${cleanPhone || '-'}\n• Detail Proyek & Pesan:\n${cleanMessage}`;

    const waUrl = `https://wa.me/6285183121424?text=${encodeURIComponent(waMessage)}`;
    setLastWaUrl(waUrl);

    // Open WhatsApp securely
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    // Success response
    setStatus('success');
  };

  return (
    <section
      id="contact"
      className="contact-section relative py-20 sm:py-24 lg:py-32 bg-[#131415] bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1920&q=80')`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#131415]/90 md:bg-[#131415]/85 pointer-events-none" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Contact Details */}
          <div className="lg:col-span-5 text-white">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-5 h-[2px] bg-[#DA281E]" />
              <span className="text-[#DA281E] text-[13px] font-bold uppercase tracking-wider">
                Hubungi Kami
              </span>
            </div>

            <h2 className="text-white text-[34px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.12] tracking-[-0.025em] mb-6">
              Punya Rencana Proyek Konstruksi?
            </h2>

            <p className="text-white/80 text-[15px] sm:text-[16px] leading-[1.6] mb-10 max-w-[460px]">
              Siap membangun masa depan impian Anda? Hubungi tim arsitek dan insinyur kami hari ini untuk konsultasi komprehensif, survei lokasi, dan estimasi biaya (RAB) akurat langsung via WhatsApp.
            </p>

            {/* Quick Contact Information Blocks */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-[4px] bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <div className="text-xs text-white/60 uppercase font-semibold tracking-wider">
                    WhatsApp &amp; Telepon
                  </div>
                  <a
                    href="https://wa.me/6285183121424"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[16px] font-bold text-white hover:text-[#DA281E] transition-colors inline-block"
                  >
                    0851-8312-1424
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-[4px] bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <MailIcon className="w-5 h-5 text-[#DA281E]" />
                </div>
                <div>
                  <div className="text-xs text-white/60 uppercase font-semibold tracking-wider">
                    Email Informasi
                  </div>
                  <a
                    href="mailto:kontak@bangunjaya.co.id"
                    className="text-[16px] font-bold text-white hover:text-[#DA281E] transition-colors"
                  >
                    kontak@bangunjaya.co.id
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-[4px] bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <ClockIcon className="w-5 h-5 text-[#DA281E]" />
                </div>
                <div>
                  <div className="text-xs text-white/60 uppercase font-semibold tracking-wider">
                    Jam Operasional
                  </div>
                  <div className="text-[15px] font-semibold text-white/90">
                    Senin - Jumat: 08.00 - 17.00 WIB
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[6px] p-8 sm:p-10 lg:p-12 shadow-2xl border border-white/20">
              
              {status === 'success' ? (
                <div className="py-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#25D366]/15 text-[#25D366] mx-auto flex items-center justify-center mb-5">
                    <WhatsAppIcon className="w-8 h-8" />
                  </div>
                  <h3 className="text-[24px] font-bold text-[#131415] mb-2">
                    Membuka WhatsApp...
                  </h3>
                  <p className="text-[#545454] text-[15px] mb-6 max-w-md mx-auto">
                    Data pesan Anda telah disiapkan. Jika WhatsApp belum terbuka otomatis, silakan klik tombol di bawah untuk langsung terhubung dengan nomor <strong>0851-8312-1424</strong>.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    {lastWaUrl && (
                      <a
                        href={lastWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold rounded-[4px] inline-flex items-center justify-center gap-2 transition-colors shadow-md"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        Buka WhatsApp
                      </a>
                    )}
                    <button
                      onClick={() => {
                        setStatus('idle');
                        setFormData({
                          firstName: '',
                          lastName: '',
                          email: '',
                          phone: '',
                          message: '',
                        });
                      }}
                      className="w-full sm:w-auto px-6 py-3 bg-[#131415] hover:bg-[#DA281E] text-white text-sm font-semibold rounded-[4px] transition-colors"
                    >
                      Kirim Pesan Lainnya
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {status === 'error' && (
                    <div className="mb-6 p-4 rounded-[4px] bg-red-50 border border-red-200 text-[#DA281E] text-sm">
                      {errorMessage || 'Terjadi kesalahan. Silakan coba lagi.'}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    {/* First Name */}
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-xs font-bold text-[#131415] uppercase tracking-wider mb-2"
                      >
                        Nama Depan *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Budi"
                        required
                        className="w-full h-12 px-4 rounded-[4px] bg-[#F6F6F6] border border-[#E5E5E5] text-[#131415] text-[14px] focus:outline-hidden focus:border-[#DA281E] focus:bg-white transition-all"
                      />
                    </div>

                    {/* Last Name */}
                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-xs font-bold text-[#131415] uppercase tracking-wider mb-2"
                      >
                        Nama Belakang
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Santoso"
                        className="w-full h-12 px-4 rounded-[4px] bg-[#F6F6F6] border border-[#E5E5E5] text-[#131415] text-[14px] focus:outline-hidden focus:border-[#DA281E] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold text-[#131415] uppercase tracking-wider mb-2"
                      >
                        Alamat Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="budi@example.com"
                        className="w-full h-12 px-4 rounded-[4px] bg-[#F6F6F6] border border-[#E5E5E5] text-[#131415] text-[14px] focus:outline-hidden focus:border-[#DA281E] focus:bg-white transition-all"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold text-[#131415] uppercase tracking-wider mb-2"
                      >
                        Nomor WhatsApp / HP
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="0851-xxxx-xxxx"
                        className="w-full h-12 px-4 rounded-[4px] bg-[#F6F6F6] border border-[#E5E5E5] text-[#131415] text-[14px] focus:outline-hidden focus:border-[#DA281E] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold text-[#131415] uppercase tracking-wider mb-2"
                    >
                      Detail Proyek &amp; Pesan *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Ceritakan rencana proyek Anda, estimasi luas, lokasi, dan target waktu..."
                      required
                      className="w-full p-4 rounded-[4px] bg-[#F6F6F6] border border-[#E5E5E5] text-[#131415] text-[14px] focus:outline-hidden focus:border-[#DA281E] focus:bg-white transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="w-full h-[52px] bg-[#25D366] hover:bg-[#20bd5a] text-white text-[15px] font-bold rounded-[4px] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer flex items-center justify-center gap-2.5"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Kirim Pesan via WhatsApp (0851-8312-1424)</span>
                  </button>
                  <p className="text-center text-[#737373] text-[12px] mt-2.5">
                    Formulir ini akan otomatis membuka obrolan WhatsApp dengan tim Bangun Jaya Konstruksi.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
