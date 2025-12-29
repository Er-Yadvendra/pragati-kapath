'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { infrastructureData, InfrastructureMilestone } from '@/data/infrastructure';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  try {
    gsap.registerPlugin(ScrollTrigger);
  } catch (error) {
    console.warn('ScrollTrigger registration failed:', error);
  }
}

export default function Expressway() {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const horizontalContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const horizontalScrollRef = useRef<gsap.core.Tween | null>(null);
  const parallaxAnimationsRef = useRef<gsap.core.Tween[]>([]);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (
      !sectionRef.current ||
      !pinContainerRef.current ||
      !horizontalContainerRef.current ||
      typeof window === 'undefined' ||
      isMobile ||
      !infrastructureData ||
      infrastructureData.length === 0
    )
      return; // Skip horizontal scroll on mobile or if data is missing

    try {
      const cards = horizontalContainerRef.current.querySelectorAll('.milestone-card');
      const cardWidth = window.innerWidth * 0.8; // 80vw per card
      const totalWidth = cardWidth * infrastructureData.length - window.innerWidth;

    // Create horizontal scroll with pinning - combine pin and animation in one ScrollTrigger
    horizontalScrollRef.current = gsap.to(horizontalContainerRef.current, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: () => `+=${totalWidth + window.innerWidth}`,
        pin: pinContainerRef.current,
        scrub: 1,
        anticipatePin: 1,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      },
    });

    // Parallax effect for text (lagging behind images)
    parallaxAnimationsRef.current = [];
    cards.forEach((card) => {
      const textElement = card.querySelector('.milestone-text');

      if (textElement) {
        const parallaxAnim = gsap.to(textElement, {
          x: -totalWidth * 0.1, // Text moves slower (parallax lag)
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${totalWidth + window.innerWidth}`,
            scrub: 1.5, // Slower scrub for parallax effect
          },
        });
        parallaxAnimationsRef.current.push(parallaxAnim);
      }
    });
    } catch (error) {
      console.error('Error setting up Expressway animations:', error);
      return;
    }

    return () => {
      // Cleanup all ScrollTriggers for this section
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === sectionRef.current) {
          trigger.kill();
        }
      });
      // Kill GSAP animations
      if (horizontalScrollRef.current) {
        horizontalScrollRef.current.kill();
        horizontalScrollRef.current = null;
      }
      parallaxAnimationsRef.current.forEach((anim) => {
        if (anim) anim.kill();
      });
      parallaxAnimationsRef.current = [];
    };
  }, [language, isMobile]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FBFBFB] min-h-screen overflow-hidden py-64"
      id="expressway"
    >
      {/* Pinned Container */}
      <div ref={pinContainerRef} className="relative w-full h-screen">
        {/* Green Path Line - Runs through all milestones */}
        <div className="absolute top-1/2 left-0 right-0 h-1 transform -translate-y-1/2 z-10">
          <div
            className="absolute top-0 left-0 h-full"
            style={{
              width: `${scrollProgress * 100}%`,
              background: 'linear-gradient(90deg, #2E7D32 0%, #4CAF50 100%)',
              boxShadow: '0 0 20px rgba(46, 125, 50, 0.5), 0 0 40px rgba(46, 125, 50, 0.3)',
              transition: 'width 0.1s linear',
            }}
          />
          {/* Glow effect */}
          <div
            className="absolute top-1/2 left-0 transform -translate-y-1/2 h-3 w-full opacity-30"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(46, 125, 50, 0.6) 0%, transparent 70%)',
              filter: 'blur(8px)',
            }}
          />
        </div>

        {/* Horizontal Scroll Container */}
        <div
          ref={horizontalContainerRef}
          className="flex h-full"
          style={{
            width: isMobile ? '100%' : `${(infrastructureData?.length || 4) * 80}vw`,
            flexDirection: isMobile ? 'column' : 'row',
            willChange: 'transform',
          }}
        >
          {(infrastructureData || []).map((milestone: InfrastructureMilestone, index: number) => (
            <div
              key={milestone.id}
              className="milestone-card flex-shrink-0 relative"
              style={{
                width: isMobile ? '100%' : '80vw',
                height: isMobile ? 'auto' : '100vh',
                minHeight: isMobile ? '100vh' : 'auto',
              }}
            >
              {/* Premium Achievement Card */}
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div
                  className="milestone-image absolute inset-0 w-full h-full"
                  style={{
                    backgroundImage: `url(${milestone.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'brightness(0.4) contrast(1.1)',
                  }}
                >
                  {/* Fallback gradient if image not available */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg, ${
                        index % 2 === 0 ? 'rgba(46, 125, 50, 0.8)' : 'rgba(237, 28, 36, 0.8)'
                      } 0%, rgba(26, 26, 26, 0.9) 100%)`,
                    }}
                  />
                </div>

                {/* Ghost Typography Background - Massive Project Name */}
                <div
                  className="milestone-text absolute inset-0 flex items-center justify-center pointer-events-none"
                  style={{
                    zIndex: 1,
                  }}
                >
                  <h2
                    className="font-teko font-bold"
                    style={{
                      fontSize: 'clamp(8rem, 15vw, 12rem)',
                      color: 'rgba(255, 255, 255, 0.1)',
                      letterSpacing: '0.05em',
                      whiteSpace: 'nowrap',
                      userSelect: 'none',
                      textTransform: 'uppercase',
                    }}
                  >
                    {milestone.name[language]}
                  </h2>
                </div>

                {/* Content Overlay */}
                <div className="relative z-20 w-full max-w-4xl mx-auto px-8 text-center">
                  {/* Project Name - Massive Luxury */}
                  <h3
                    className="font-teko font-bold mb-4"
                    style={{
                      fontSize: 'clamp(4rem, 12vw, 10rem)',
                      color: '#FFFFFF',
                      letterSpacing: '-0.05em',
                      lineHeight: 1,
                      fontWeight: 700,
                      textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    {milestone.name[language]}
                  </h3>

                  {/* Project Description */}
                  <p
                    className={`${
                      language === 'hi' ? 'font-hind' : 'font-inter'
                    } body-text mb-8`}
                    style={{
                      fontSize: '1.1rem',
                      color: 'rgba(255, 255, 255, 0.9)',
                      opacity: 0.8,
                      letterSpacing: '0.05em',
                      lineHeight: 1.75,
                      textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    {milestone.description[language]}
                  </p>

                  {/* Stats Badge */}
                  {milestone.stats && (
                    <div
                      className="inline-block px-8 py-4 rounded-full"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                      }}
                    >
                      <p
                        className={`${
                          language === 'hi' ? 'font-hind' : 'font-inter'
                        } text-sm font-medium mb-1`}
                        style={{
                          color: 'rgba(255, 255, 255, 0.8)',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {milestone.stats.label[language]}
                      </p>
                      <p
                        className="font-teko font-bold"
                        style={{
                          fontSize: 'clamp(2rem, 4vw, 3rem)',
                          color: '#FFFFFF',
                          letterSpacing: '0.05em',
                        }}
                      >
                        {milestone.stats.value}
                      </p>
                    </div>
                  )}

                  {/* Milestone Indicator */}
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
                    {infrastructureData.map((_, i) => (
                      <div
                        key={i}
                        className="rounded-full transition-all duration-300"
                        style={{
                          width: i === index ? '12px' : '8px',
                          height: i === index ? '12px' : '8px',
                          backgroundColor: i === index ? '#2E7D32' : 'rgba(255, 255, 255, 0.3)',
                          boxShadow: i === index ? '0 0 10px rgba(46, 125, 50, 0.6)' : 'none',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

