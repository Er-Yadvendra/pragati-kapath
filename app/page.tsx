'use client';

import { useEffect, useRef, useState, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';
import gsap from 'gsap';
import AboutSection from '@/components/AboutSection';
import Cursor from '@/components/Cursor';
import Leadership from '@/components/Leadership';
import Preloader from '@/components/Preloader';
import Footer from '@/components/Footer';

// Dynamically import Hero3D to avoid SSR and build issues
const Hero3D = dynamic(() => import('@/components/Hero3D'), {
  ssr: false,
  loading: () => null,
});

// Dynamically import LegacySection to avoid SSR and build issues
const LegacySection = dynamic(() => import('@/components/LegacySection'), {
  ssr: false,
  loading: () => null,
});

// Dynamically import Blueprint to avoid SSR and hydration issues with Lucide icons
const Blueprint = dynamic(() => import('@/components/Blueprint'), {
  ssr: false,
  loading: () => null,
});

// Dynamically import Expressway to avoid SSR issues with GSAP ScrollTrigger
const Expressway = dynamic(() => import('@/components/Expressway'), {
  ssr: false,
  loading: () => null,
});

// Dynamically import DigitalID to avoid SSR issues with Framer Motion and mouse tracking
const DigitalID = dynamic(() => import('@/components/DigitalID'), {
  ssr: false,
  loading: () => null,
});

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [letters, setLetters] = useState<string[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    setLetters(t.hero.title.split(''));
  }, [t.hero.title]);

  // Track scroll progress for blueprint zoom effect (works with Lenis)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollableHeight = documentHeight - windowHeight;
      const progress = scrollableHeight > 0 ? scrollTop / scrollableHeight : 0;
      setScrollProgress(Math.min(Math.max(progress, 0), 1));
    };

    // Listen to both regular scroll and Lenis scroll events
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Also listen to Lenis scroll events if available
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.on('scroll', handleScroll);
    }
    
    handleScroll(); // Initial call
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (lenis) {
        lenis.off('scroll', handleScroll);
      }
    };
  }, []);

  // Mouse tracking for premium pointillist interaction (Apple/Tesla style)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Get title text based on language
  const titleText = language === 'hi' ? 'प्रगति का पथ' : 'THE PATH OF PROGRESS';

  useEffect(() => {
    if (!titleRef.current) return;

    const spans = titleRef.current.querySelectorAll('span');
    if (spans.length === 0) return;

    // Set initial state with clip-path reveal (rising from invisible floor)
    gsap.set(spans, {
      clipPath: 'inset(100% 0% 0% 0%)',
      y: 0,
    });

    // Cinematic clip-path reveal animation - text rising from floor (World-Class)
    const titleTimeline = gsap.timeline({ delay: 0.3 });
    titleTimeline.to(spans, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 1.4,
      stagger: 0.02, // 0.02s stagger for premium feel
      ease: 'power4.out', // Power4.out for smoother, more expensive animation
    });

    // Subtitle animation - fade in and slide up 0.5s after title starts
    if (subtitleRef.current) {
      gsap.set(subtitleRef.current, {
        opacity: 0,
        y: 20,
      });

      gsap.to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.8, // 0.3s (initial delay) + 0.5s (after title starts)
      });
    }

    // Cleanup function
    return () => {
      titleTimeline.kill();
      gsap.killTweensOf([spans, subtitleRef.current]);
    };
  }, [titleText]);

  // Parse subtitle to separate PDA and the rest
  const parseSubtitle = (subtitle: string) => {
    const parts = subtitle.split(':');
    if (parts.length === 2) {
      return {
        prefix: parts[0].trim(), // "PDA"
        suffix: parts[1].trim(), // "प्रगति का आधार" or "Foundation of Progress"
      };
    }
    return { prefix: '', suffix: subtitle };
  };

  const subtitleParts = parseSubtitle(t.hero.subtitle);

  return (
    <>
      {/* Custom Cursor */}
      <Cursor />

      {/* Hero Section - Premium White Background */}
      <main className="min-h-screen w-full relative overflow-hidden flex items-center justify-center" style={{ background: '#FBFBFB', position: 'relative', zIndex: 0 }}>
        {/* Hero Title - Far Background, Massive, Very Low Opacity */}
        <h1
          ref={titleRef}
          className="hero-title font-teko font-bold leading-none absolute"
          style={{
            fontSize: 'clamp(8rem, 15vw, 20rem)',
            letterSpacing: '-0.02em',
            color: '#000000',
            opacity: 0.05,
            textAlign: 'center',
            fontWeight: 700,
            zIndex: 1,
            width: '100%',
            pointerEvents: 'none',
            transform: 'scale(1.5)',
            willChange: 'transform', // GPU acceleration for animations
          }}
        >
          {titleText}
        </h1>
        
        {/* 3D Bicycle Scene - Museum-Grade Pointillist Masterpiece */}
        <Hero3D scrollProgress={scrollProgress} mousePos={mousePos} />
        
        {/* PDA Subtitle - Foreground, Clean and Sharp */}
        <div className="relative z-10 flex flex-col items-center justify-center" style={{ pointerEvents: 'none', position: 'relative', zIndex: 10 }}>
          <p
            ref={subtitleRef}
            className={`${language === 'hi' ? 'font-hind' : 'font-inter'} font-teko font-bold text-center`}
            style={{
              letterSpacing: '0.5em',
              opacity: 0,
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              lineHeight: 1.2,
              color: '#ED1C24',
              fontWeight: 700,
              willChange: 'transform, opacity', // GPU acceleration
            }}
          >
            {subtitleParts.prefix}
            {subtitleParts.prefix && (
              <span className="mx-4" style={{ color: '#000000', opacity: 0.3 }}>
                :
              </span>
            )}
            <span style={{ color: '#000000', opacity: 0.6, letterSpacing: '0.3em' }}>
              {subtitleParts.suffix}
            </span>
          </p>
        </div>
      </main>

      {/* Phase 4: The Frontline - Premium Leadership Carousel */}
      <Leadership />

      {/* Phase 5: The Blueprint - Premium Bento Grid */}
      <Suspense fallback={null}>
        <Blueprint />
      </Suspense>

      {/* Phase 6: The Infrastructure Journey - Horizontal Scroll */}
      <Suspense fallback={null}>
        <Expressway />
      </Suspense>

      {/* Phase 7: The Pulse - Digital ID Card & Media Wall */}
      <Suspense fallback={null}>
        <DigitalID />
      </Suspense>

      {/* Visionary Legacy Section */}
      <AboutSection />

      {/* Phase 3: The Visionary Legacy - Premium Documentary */}
      <LegacySection />

      {/* Premium Global Footer */}
      <Footer />
    </>
  );
}

