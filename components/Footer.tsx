'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { Twitter, Instagram, Facebook, Youtube, ArrowUp, MapPin } from 'lucide-react';

export default function Footer() {
  const { language } = useLanguage();
  const [email, setEmail] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Ensure icons only render on client to avoid hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Magnetic effect for Back to Top button
  const buttonX = useMotionValue(0);
  const buttonY = useMotionValue(0);
  const buttonSpringX = useSpring(buttonX, { stiffness: 300, damping: 30 });
  const buttonSpringY = useSpring(buttonY, { stiffness: 300, damping: 30 });

  // Show/hide Back to Top button based on scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Magnetic button effect
  useEffect(() => {
    const handleButtonMouseMove = (e: MouseEvent) => {
      if (!buttonRef.current) return;

      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distance = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );

      if (distance < 100) {
        const pullStrength = (100 - distance) / 100;
        buttonX.set((e.clientX - centerX) * pullStrength * 0.3);
        buttonY.set((e.clientY - centerY) * pullStrength * 0.3);
      } else {
        buttonX.set(0);
        buttonY.set(0);
      }
    };

    window.addEventListener('mousemove', handleButtonMouseMove);
    return () => window.removeEventListener('mousemove', handleButtonMouseMove);
  }, [buttonX, buttonY]);

  const scrollToTop = () => {
    // Use Lenis smooth scroll if available, otherwise fallback to native
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission
    console.log('Email submitted:', email);
    setEmail('');
  };

  return (
    <footer className="relative w-full bg-[#FBFBFB] border-t-2 border-[#ED1C24] pt-64 pb-16">
      {/* Ghost Typography Background - SAMAJWAD */}
      <div className="absolute top-16 left-0 right-0 flex items-center justify-center pointer-events-none">
        <h2
          className="font-teko font-bold"
          style={{
            fontSize: 'clamp(8rem, 20vw, 15rem)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(0, 0, 0, 0.1)',
            letterSpacing: '-0.05em',
            whiteSpace: 'nowrap',
            userSelect: 'none',
          }}
        >
          SAMAJWAD
        </h2>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8">
        {/* Stay Connected Section */}
        <div className="mb-20 text-center">
          <h3
            className="font-teko font-bold mb-6"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: '#000000',
              letterSpacing: '0.05em',
            }}
          >
            {language === 'hi' ? 'जुड़े रहें' : 'Stay Connected'}
          </h3>
          <form onSubmit={handleEmailSubmit} className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={language === 'hi' ? 'अपना ईमेल दर्ज करें' : 'Enter your email'}
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } w-full px-6 py-4 rounded-full bg-white border border-gray-200 focus:outline-none focus:border-[#ED1C24] focus:ring-2 focus:ring-[#ED1C24]/20 transition-all duration-300`}
                style={{
                  fontSize: '1rem',
                  color: '#000000',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
                }}
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 rounded-full font-teko font-bold text-white text-sm uppercase tracking-widest transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: '#ED1C24',
                  boxShadow: '0 4px 15px rgba(237, 28, 36, 0.3)',
                }}
              >
                {language === 'hi' ? 'जमा करें' : 'Submit'}
              </button>
            </div>
          </form>
        </div>

        {/* 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: The Identity */}
          <div>
            <div className="mb-6">
              {/* Samajwadi Party Logo */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: '#ED1C24',
                    boxShadow: '0 4px 15px rgba(237, 28, 36, 0.3)',
                  }}
                >
                  <span className="text-white font-teko font-bold text-lg">SP</span>
                </div>
                <h4
                  className="font-teko font-bold"
                  style={{
                    fontSize: '1.5rem',
                    color: '#000000',
                    letterSpacing: '0.05em',
                  }}
                >
                  AKHILESH YADAV
                </h4>
              </div>
              <p
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } text-sm`}
                style={{
                  color: '#000000',
              opacity: 0.6,
                  lineHeight: 1.6,
                  letterSpacing: '0.02em',
                }}
              >
                {language === 'hi'
                  ? 'एक प्रगतिशील और समावेशी उत्तर प्रदेश का निर्माण।'
                  : 'Building a Progressive & Inclusive Uttar Pradesh.'}
              </p>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h5
              className="font-teko font-bold mb-6 uppercase tracking-widest"
              style={{
                fontSize: '0.875rem',
                color: '#000000',
                letterSpacing: '0.15em',
              }}
            >
              {language === 'hi' ? 'नेविगेशन' : 'Navigation'}
            </h5>
            <nav className="space-y-3">
              {[
                { hi: 'विचारधारा', en: 'Ideology', href: '#legacy' },
                { hi: 'नेतृत्व', en: 'Leadership', href: '#leadership' },
                { hi: 'घोषणापत्र', en: 'Manifesto', href: '#blueprint' },
                { hi: 'बुनियादी ढांचा', en: 'Infrastructure', href: '#expressway' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    const target = document.querySelector(link.href);
                    if (target) {
                      // Use Lenis smooth scroll if available, otherwise fallback to native
                      const lenis = (window as any).lenis;
                      if (lenis) {
                        lenis.scrollTo(target, {
                          duration: 1.2,
                          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                          offset: -80, // Account for navbar height
                        });
                      } else {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }
                  }}
                  className={`${
                    language === 'hi' ? 'font-hind' : 'font-inter'
                  } block text-sm transition-colors duration-300 hover:text-[#ED1C24] relative group cursor-pointer`}
                  style={{
                    color: '#000000',
                    opacity: 0.6,
                    letterSpacing: '0.05em',
                  }}
                >
                  {link[language]}
                  <span
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#ED1C24] transition-all duration-300 group-hover:w-full"
                    style={{ height: '2px' }}
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Social Pulse */}
          <div>
            <h5
              className="font-teko font-bold mb-6 uppercase tracking-widest"
              style={{
                fontSize: '0.875rem',
                color: '#000000',
                letterSpacing: '0.15em',
              }}
            >
              {language === 'hi' ? 'सामाजिक पल्स' : 'Social Pulse'}
            </h5>
            <div className="flex gap-4">
              {isMounted && [
                { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
                { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
                { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
              ].map((social) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group"
                    style={{
                      backgroundColor: 'rgba(0, 0, 0, 0.05)',
                      border: '1px solid rgba(0, 0, 0, 0.1)',
                    }}
                    whileHover={{
                      backgroundColor: '#ED1C24',
                      scale: 1.1,
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <IconComponent
                      size={18}
                      className="transition-colors duration-300 group-hover:text-white"
                      style={{
                        color: '#000000',
                      }}
                      aria-hidden="true"
                    />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Column 4: Official Headquarters */}
          <div>
            <h5
              className="font-teko font-bold mb-6 uppercase tracking-widest"
              style={{
                fontSize: '0.875rem',
                color: '#000000',
                letterSpacing: '0.15em',
              }}
            >
              {language === 'hi' ? 'मुख्यालय' : 'Headquarters'}
            </h5>
            <div className="space-y-3">
              <p
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } text-sm`}
                style={{
                  color: '#000000',
              opacity: 0.6,
                  lineHeight: 1.6,
                  letterSpacing: '0.02em',
                }}
              >
                {language === 'hi'
                  ? 'समाजवादी पार्टी मुख्यालय'
                  : 'Samajwadi Party Headquarters'}
                <br />
                {language === 'hi' ? 'लखनऊ, उत्तर प्रदेश' : 'Lucknow, Uttar Pradesh'}
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } inline-flex items-center gap-2 text-sm transition-all duration-300 hover:text-[#ED1C24] group`}
                style={{
                  color: '#000000',
                  opacity: 0.6,
                  letterSpacing: '0.05em',
                }}
              >
                {isMounted && <MapPin size={16} aria-hidden="true" />}
                <span
                  className="relative"
                  style={{
                    textDecoration: 'none',
                  }}
                >
                  {language === 'hi' ? 'मानचित्र पर देखें' : 'View on Map'}
                  <span
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#ED1C24] transition-all duration-300 group-hover:w-full"
                    style={{ height: '1px' }}
                  />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Credits */}
        <div className="border-t border-gray-200 pt-8 mt-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p
              className={`${
                language === 'hi' ? 'font-hind' : 'font-inter'
              } text-xs text-center md:text-left`}
              style={{
                color: '#999999',
                letterSpacing: '0.05em',
              }}
            >
              {language === 'hi'
                ? '© 2026 समाजवादी पार्टी। उत्तर प्रदेश के भविष्य के लिए डिज़ाइन किया गया।'
                : '© 2026 Samajwadi Party. Designed for the Future of UP.'}
            </p>

            {/* Back to Top Button - Magnetic */}
            {showBackToTop && (
              <motion.button
                ref={buttonRef}
                onClick={scrollToTop}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  backgroundColor: '#ED1C24',
                  boxShadow: '0 4px 20px rgba(237, 28, 36, 0.3)',
                  transform: `translate(${buttonSpringX}px, ${buttonSpringY}px)`,
                  border: 'none',
                  cursor: 'pointer',
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onMouseLeave={() => {
                  buttonX.set(0);
                  buttonY.set(0);
                }}
              >
                {isMounted && <ArrowUp size={20} color="white" aria-hidden="true" />}
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
