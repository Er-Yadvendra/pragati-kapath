'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';

// Dynamically import HeaderBicycle to avoid SSR issues
const HeaderBicycle = dynamic(() => import('./HeaderBicycle'), {
  ssr: false,
  loading: () => (
    <div 
      className="w-14 h-14 flex items-center justify-center"
      style={{ 
        pointerEvents: 'auto',
        width: '56px',
        height: '56px',
      }}
    >
      <div className="w-full h-full bg-gray-200 rounded-full animate-pulse" />
    </div>
  ),
});

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];

  const navItems = [
    { label: t.nav.home, href: '#' },
    { label: t.nav.about, href: '#legacy' },
    { label: t.nav.leadership, href: '#leadership' },
    { label: t.nav.manifesto, href: '#blueprint' },
    { label: t.nav.news, href: '#' },
    { label: t.nav.join, href: '#pulse' }, // Digital ID section
    { label: t.nav.media, href: '#' },
    { label: t.nav.contact, href: '#' },
  ];

  const handleLanguageToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLanguage();
  };

  return (
    <nav 
      className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl rounded-full backdrop-blur-3xl bg-white/50 border border-white/30 shadow-2xl" 
      style={{ 
        pointerEvents: 'auto', 
        position: 'fixed', 
        zIndex: 99999,
        isolation: 'isolate',
        boxShadow: '0 20px 60px -12px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.5)',
        transition: 'all 0.3s ease',
      }}
    >
      <div className="px-8 md:px-12 py-4 md:py-5" style={{ pointerEvents: 'auto', position: 'relative', zIndex: 99999 }}>
        <div className="flex items-center justify-between gap-4" style={{ pointerEvents: 'auto', position: 'relative', zIndex: 99999 }}>
          {/* Samajwadi Cycle Logo - 3D Bicycle Model */}
          <div className="flex items-center cursor-pointer transition-transform duration-300 hover:scale-105 flex-shrink-0" style={{ pointerEvents: 'auto' }}>
            <HeaderBicycle />
          </div>

          {/* Navigation Items */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-center" style={{ pointerEvents: 'auto' }}>
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={(e) => {
                  if (item.href !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(item.href);
                    if (target) {
                      // Use Lenis smooth scroll if available, otherwise fallback to native
                      const lenis = (window as any).lenis;
                      if (lenis) {
                        lenis.scrollTo(target, {
                          duration: 1.2,
                          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                          offset: -100, // Account for navbar height
                        });
                      } else {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }
                  }
                  e.stopPropagation();
                }}
                className="font-teko uppercase tracking-wide relative group transition-all duration-300 hover:text-[#ED1C24] cursor-pointer"
                style={{
                  color: '#1A1A1A',
                  textDecoration: 'none',
                  pointerEvents: 'auto',
                  position: 'relative',
                  zIndex: 10000,
                  fontSize: 'clamp(0.875rem, 1.2vw, 1rem)',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                }}
              >
                {item.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ED1C24] transition-all duration-300 group-hover:w-full"
                  style={{ height: '2px' }}
                />
              </a>
            ))}
          </div>

          {/* Mobile Menu Button (for smaller screens) */}
          <div className="lg:hidden flex items-center gap-4">
            <button
              className="font-teko uppercase text-xs tracking-wide"
              style={{
                color: '#1A1A1A',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
              }}
            >
              Menu
            </button>
          </div>

          {/* Language Toggle */}
          <button
            onClick={handleLanguageToggle}
            className="flex items-center gap-2 font-inter font-medium relative group cursor-pointer flex-shrink-0 transition-all duration-300"
            style={{ 
              pointerEvents: 'auto', 
              position: 'relative', 
              zIndex: 10000,
              fontSize: 'clamp(0.75rem, 0.9vw, 0.875rem)',
              padding: '6px 12px',
              borderRadius: '8px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(237, 28, 36, 0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <span 
              className={language === 'hi' ? 'text-[#ED1C24] font-semibold' : 'text-[#666666] group-hover:text-[#ED1C24] transition-colors duration-300'} 
              style={{ 
                color: language === 'hi' ? '#ED1C24' : '#666666',
                fontWeight: language === 'hi' ? 600 : 400,
              }}
            >
              हिंदी
            </span>
            <span style={{ color: '#CCCCCC', fontSize: '0.875rem' }}>|</span>
            <span 
              className={language === 'en' ? 'text-[#ED1C24] font-semibold' : 'text-[#666666] group-hover:text-[#ED1C24] transition-colors duration-300'} 
              style={{ 
                color: language === 'en' ? '#ED1C24' : '#666666',
                fontWeight: language === 'en' ? 600 : 400,
              }}
            >
              English
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
