'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';
import gsap from 'gsap';

export default function AboutSection() {
  const { language } = useLanguage();
  const t = translations[language];
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const redLineRef = useRef<SVGPathElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || typeof window === 'undefined') return;

    let ctx: gsap.Context | null = null;
    let ScrollTriggerInstance: any = null;
    let setupTimer: NodeJS.Timeout | null = null;
    let resizeObserver: ResizeObserver | null = null;

    // Small delay to ensure DOM has updated with new language content
    setupTimer = setTimeout(() => {
      // Dynamically import ScrollTrigger
      import('gsap/ScrollTrigger').then((ScrollTriggerModule) => {
        ScrollTriggerInstance = ScrollTriggerModule.default || ScrollTriggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTriggerInstance);

        ctx = gsap.context(() => {
        // Parallax: Background text moves slowly upwards
        if (bgTextRef.current) {
          gsap.to(bgTextRef.current, {
            y: -200,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5, // Smooth, slower movement
            },
          });
        }

        // Parallax: Images move faster (foreground effect)
        if (imageContainerRef.current) {
          gsap.to(imageContainerRef.current, {
            y: -150,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1, // Faster than background
            },
          });
        }

        // Color transition: Sepia to Full Color
        const images = imageContainerRef.current?.querySelectorAll('.about-image');
        if (images && images.length > 0) {
          images.forEach((img, index) => {
            // First image (Netaji) starts sepia, transitions to color
            // Second image (Akhilesh) starts more vibrant
            const startFilter = index === 0 ? 'sepia(100%)' : 'sepia(30%)';
            const endFilter = 'sepia(0%)';
            
            gsap.fromTo(
              img,
              { filter: startFilter },
              {
                filter: endFilter,
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: 'top center',
                  end: 'bottom center',
                  scrub: 1,
                },
              }
            );
          });
        }

        // Red line animation: Tracing path from past to present
        // CRITICAL: Wait for SVG path to be fully rendered before animating
        const setupRedLineAnimation = () => {
          if (!redLineRef.current) return;
          
          // Wait for SVG to be fully rendered
          const checkPath = () => {
            if (redLineRef.current) {
              const pathLength = redLineRef.current.getTotalLength();
              
              // If path length is valid, set up animation
              if (pathLength > 0) {
                // Reset animation state
                gsap.set(redLineRef.current, {
                  strokeDasharray: pathLength,
                  strokeDashoffset: pathLength,
                });

                // Create ScrollTrigger animation
                gsap.to(redLineRef.current, {
                  strokeDashoffset: 0,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top center',
                    end: 'bottom center',
                    scrub: 1,
                    invalidateOnRefresh: true,
                    // Refresh when language changes
                    onRefresh: () => {
                      if (redLineRef.current) {
                        const newPathLength = redLineRef.current.getTotalLength();
                        if (newPathLength > 0) {
                          gsap.set(redLineRef.current, {
                            strokeDasharray: newPathLength,
                            strokeDashoffset: newPathLength,
                          });
                        }
                      }
                    },
                  },
                });
              } else {
                // Path not ready yet, try again after a short delay
                setTimeout(checkPath, 50);
              }
            }
          };
          
          // Multiple attempts to ensure SVG is rendered
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              checkPath();
            });
          });
        };
        
        // Setup red line animation with proper timing
        setTimeout(setupRedLineAnimation, 150);

        // Content fade in
        if (contentRef.current) {
          gsap.fromTo(
            contentRef.current,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                end: 'top 50%',
                scrub: 1,
              },
            }
          );
        }
      }, sectionRef);
      
      // Refresh ScrollTrigger after setup to ensure correct calculations
      // This is especially important when language changes (Hindi vs English text heights)
      if (ScrollTriggerInstance && typeof ScrollTriggerInstance.refresh === 'function') {
        // Wait for fonts and layout to be ready
        const waitForLayout = async () => {
          if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
          }
          
          if (sectionRef.current) {
            void sectionRef.current.offsetHeight;
            void sectionRef.current.scrollHeight;
            void sectionRef.current.getBoundingClientRect();
          }
          
          await new Promise(resolve => requestAnimationFrame(resolve));
          await new Promise(resolve => requestAnimationFrame(resolve));
        };
        
        waitForLayout().then(() => {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              ScrollTriggerInstance.refresh();
            });
          });
        });
      }

      // ResizeObserver to refresh ScrollTrigger when content changes
      if (sectionRef.current && typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (ScrollTriggerInstance && typeof ScrollTriggerInstance.refresh === 'function') {
            if ((window as any).__aboutRefreshTimeout) {
              clearTimeout((window as any).__aboutRefreshTimeout);
            }
            (window as any).__aboutRefreshTimeout = setTimeout(() => {
              requestAnimationFrame(() => {
                ScrollTriggerInstance.refresh();
              });
            }, 100);
          }
        });
        resizeObserver.observe(sectionRef.current);
        if (imageContainerRef.current) {
          resizeObserver.observe(imageContainerRef.current);
        }
      }
    });
    }, 100); // Delay to ensure language content has rendered

    return () => {
      if (setupTimer) {
        clearTimeout(setupTimer);
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (ctx) {
        ctx.revert();
      }
      if (ScrollTriggerInstance && typeof ScrollTriggerInstance.getAll === 'function') {
        ScrollTriggerInstance.getAll().forEach((trigger: any) => trigger.kill());
      }
      if ((window as any).__aboutRefreshTimeout) {
        clearTimeout((window as any).__aboutRefreshTimeout);
      }
    };
  }, [language]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#FBFBFB] pt-16 pb-0"
      id="about"
    >
      {/* Ghost Typography Background - KAAM BOLTA HAI */}
      <div
        ref={bgTextRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <div
          className="font-teko font-bold"
          style={{
            fontSize: 'clamp(8rem, 20vw, 16rem)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(0, 0, 0, 0.1)',
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
          }}
        >
          KAAM BOLTA HAI
        </div>
      </div>

      {/* Background Large Text - SAMAJWAD */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 2 }}
      >
        <div
          className="font-teko font-bold text-[#1A1A1A]"
          style={{
            fontSize: 'clamp(12rem, 25vw, 20rem)',
            color: 'rgba(0, 0, 0, 0.03)',
            letterSpacing: '-0.05em',
            whiteSpace: 'nowrap',
          }}
        >
          SAMAJWAD
        </div>
      </div>

      {/* Split Layout Container */}
      <div className="relative z-10 min-h-[80vh] flex items-center">
        {/* Left Side - Images with Parallax */}
        <div
          ref={imageContainerRef}
          className="w-1/2 relative flex items-center justify-center py-8"
        >
          {/* Image Container - Cut-out style */}
          <div className="relative w-full flex flex-col items-center justify-center gap-8">
            {/* Netaji Image (Past) */}
            <div className="relative" style={{ transform: 'translateX(-10%)' }}>
              <div
                className="about-image w-64 h-96 rounded-lg overflow-hidden relative"
                style={{
                  clipPath: 'polygon(0 10%, 100% 0%, 95% 100%, 5% 90%)',
                  filter: 'sepia(100%)',
                  transition: 'filter 0.3s ease',
                }}
              >
                <Image
                  src="/images/netaji-bw.jpg"
                  alt="Netaji Subhas Chandra Bose"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>

            {/* Akhilesh Image (Present/Future) */}
            <div className="relative" style={{ transform: 'translateX(10%)' }}>
              <div
                className="about-image w-72 h-[28rem] rounded-lg overflow-hidden relative"
                style={{
                  clipPath: 'polygon(5% 0%, 100% 10%, 95% 90%, 0% 100%)',
                  filter: 'sepia(30%)',
                  transition: 'filter 0.3s ease',
                }}
              >
                <Image
                  src="/images/akhilesh-color.jpg"
                  alt="Akhilesh Yadav"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>

          {/* Animated Red Line - SVG Path connecting past to present */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="xMidYMid meet"
            style={{ zIndex: 5 }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              ref={redLineRef}
              d="M 250 400 Q 375 500, 500 600 T 750 600"
              stroke="#ED1C24"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ 
                opacity: 0.6,
                vectorEffect: 'non-scaling-stroke',
              }}
            />
          </svg>
        </div>

        {/* Right Side - Premium Typography */}
        <div className="w-1/2 flex items-center justify-center px-16 py-16">
          <div ref={contentRef} className="max-w-2xl">
            {/* Main Heading */}
            <h2
              className="font-teko font-bold text-[#1A1A1A] mb-12"
              style={{
                fontSize: 'clamp(3rem, 10vw, 6rem)',
                letterSpacing: '0.02em',
                lineHeight: 1.1,
              }}
            >
              {t.about.title}
            </h2>

            {/* Content Text */}
            <p
              className={`${
                language === 'hi' ? 'font-hind' : 'font-inter'
              } body-text leading-relaxed`}
          style={{ color: '#000000', opacity: 0.6 }}
              style={{
                fontSize: 'clamp(1.125rem, 1.5vw, 1.5rem)',
                letterSpacing: '0.01em',
                lineHeight: 1.8,
              }}
            >
              {t.about.content}
            </p>

            {/* Decorative Red Accent Line */}
            <div
              className="mt-12"
              style={{
                width: '80px',
                height: '2px',
                backgroundColor: '#ED1C24',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

