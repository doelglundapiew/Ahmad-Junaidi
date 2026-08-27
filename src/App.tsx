import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PartnerLogos } from './components/PartnerLogos';
import { AboutCompany } from './components/AboutCompany';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProjectCategoryMarquee } from './components/ProjectCategoryMarquee';
import { HowWeWork } from './components/HowWeWork';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  // Intersection Observer for scroll reveal animations
  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1,
    });

    const elements = document.querySelectorAll(
      '.about-section, .service-section, .project-section, .wcu-section, .work-section, .testimonial-section, .faq-section, .contact-section'
    );

    elements.forEach((el) => {
      el.classList.add('reveal-on-scroll');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleQuoteClick = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#202020] flex flex-col relative selection:bg-[#DA281E] selection:text-white">
      {/* 1 & 2. Utility Header & Primary Navigation */}
      <Header onQuoteClick={handleQuoteClick} />

      {/* Main Content Sections in Exact Required Order */}
      <main className="flex-1">
        {/* 3. Hero */}
        <Hero />

        {/* 4. Partner / Logo Strip */}
        <PartnerLogos />

        {/* 5. About Our Company */}
        <AboutCompany />

        {/* 6. What We Do / Services */}
        <Services />

        {/* 7. Our Projects */}
        <Projects />

        {/* 8. Why Choose Us */}
        <WhyChooseUs />

        {/* 9. Residential / Commercial Category Marquee */}
        <ProjectCategoryMarquee />

        {/* 10. How We Work */}
        <HowWeWork />

        {/* 11. Clients Feedback / Testimonials */}
        <Testimonials />

        {/* 12. FAQ Section */}
        <FAQSection />

        {/* 13. Contact Us */}
        <ContactSection />
      </main>

      {/* 14. Full Footer */}
      <Footer />

      {/* 15. Fixed Scroll-to-Top Button */}
      <ScrollToTop />
    </div>
  );
}
