'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { leadersData, Leader } from '@/data/leaders';

export default function Leadership() {
  const { language } = useLanguage();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // Motion values for drag
  const x = useMotionValue(0);
  const springConfig = { damping: 30, stiffness: 300 };
  const springX = useSpring(x, springConfig);
  
  // Calculate drag constraints - ensure proper bounds
  const getConstraints = () => {
    if (typeof window === 'undefined' || !carouselRef.current) return { left: 0, right: 0 };
    const containerWidth = carouselRef.current.offsetWidth;
    const gap = 32; // gap-8 = 2rem = 32px
    const cardWidth = Math.min(420, Math.max(320, window.innerWidth * 0.25));
    const totalCardsWidth = leadersData.length * cardWidth + (leadersData.length - 1) * gap;
    const maxDrag = Math.max(0, totalCardsWidth - containerWidth + 128); // Add extra padding for smooth drag
    return { left: -maxDrag, right: 0 };
  };

  // Ghost typography parallax effect based on drag
  const ghostTextX = useTransform(springX, (latest) => latest * 0.1);

  return (
    <section
      className="relative w-full bg-[#FBFBFB] min-h-screen flex flex-col justify-center py-64 overflow-hidden"
      id="leadership"
    >
      {/* Ghost Typography Background - 'नेतृत्व' (Leadership) - Enhanced */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          x: ghostTextX,
          zIndex: 1,
        }}
      >
        <div
          className="font-teko font-bold"
          style={{
            fontSize: 'clamp(12rem, 30vw, 25rem)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(0, 0, 0, 0.05)',
            letterSpacing: '-0.05em',
            whiteSpace: 'nowrap',
            userSelect: 'none',
          }}
        >
          नेतृत्व
        </div>
      </motion.div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 py-32">
        {/* Section Title - Massive Luxury Typography */}
        <div className="mb-24 text-center relative">
          <h2
            className="font-teko font-bold mb-4"
            style={{
              fontSize: 'clamp(6rem, 15vw, 18rem)',
              color: '#000000',
              letterSpacing: '-0.05em',
              lineHeight: 1,
              fontWeight: 700,
            }}
          >
            {language === 'hi' ? 'नेतृत्व' : 'LEADERSHIP'}
          </h2>
          
          {/* Ghost Text Masking - PROGRESS */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 0 }}>
            <h3
              className="font-teko font-bold"
              style={{
                fontSize: 'clamp(8rem, 20vw, 25rem)',
                color: 'transparent',
                WebkitTextStroke: '1px rgba(0, 0, 0, 0.1)',
                letterSpacing: '-0.05em',
              }}
            >
              PROGRESS
            </h3>
          </div>
          <div
            className="mx-auto"
            style={{
              width: '80px',
              height: '2px',
              backgroundColor: '#ED1C24',
            }}
          />
        </div>

        {/* Draggable Carousel */}
        <div
          ref={carouselRef}
          className="relative w-full overflow-visible"
          style={{
            cursor: 'grab',
          }}
        >
          <motion.div
            className="flex gap-8"
            style={{
              x: springX,
              cursor: 'grab',
            }}
            drag="x"
            dragConstraints={getConstraints}
            dragElastic={0.15}
            dragMomentum={true}
            dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
            onDragStart={() => {
              if (carouselRef.current) {
                carouselRef.current.style.cursor = 'grabbing';
              }
            }}
            onDragEnd={() => {
              if (carouselRef.current) {
                carouselRef.current.style.cursor = 'grab';
              }
            }}
          >
            {leadersData.map((leader: Leader, index: number) => (
              <motion.div
                key={index}
                className="flex-shrink-0"
                style={{
                  width: 'clamp(280px, 25vw, 420px)',
                }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                whileHover={{
                  rotateY: 5,
                  rotateX: 5,
                  scale: 1.02,
                  transition: { duration: 0.3, ease: 'easeOut' },
                }}
              >
                {/* Premium Glassmorphic Card */}
                <div
                  className="relative h-full bg-white/40 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl"
                  style={{
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.05)',
                    transformStyle: 'preserve-3d',
                    perspective: '1000px',
                  }}
                >
                  {/* District Badge - Shows on Hover */}
                  {hoveredIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-4 right-4 z-20"
                    >
                      <div
                        className="px-4 py-2 rounded-full"
                        style={{
                          backgroundColor: '#ED1C24',
                          color: 'white',
                        }}
                      >
                        <span
                          className={`${
                            language === 'hi' ? 'font-hind' : 'font-inter'
                          } text-xs font-medium`}
                          style={{ letterSpacing: '0.05em' }}
                        >
                          {leader.district[language]}
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {/* Card Content */}
                  <div className="flex flex-col h-full">
                    {/* Leader Name - Premium Typography */}
                    <h3
                      className="font-teko font-bold mb-3"
                      style={{
                        fontSize: 'clamp(2rem, 3vw, 3rem)',
                        color: '#1A1A1A',
                        letterSpacing: '0.02em',
                        lineHeight: 1.2,
                      }}
                    >
                      {leader.name[language]}
                    </h3>

                    {/* Leader Role - Samajwadi Red */}
                    <p
                      className={`${
                        language === 'hi' ? 'font-hind' : 'font-inter'
                      } font-normal mb-6`}
                      style={{
                        fontSize: 'clamp(1rem, 1.25vw, 1.25rem)',
                        color: '#ED1C24',
                        letterSpacing: '0.05em',
                        lineHeight: 1.5,
                      }}
                    >
                      {leader.role[language]}
                    </p>

                    {/* Decorative Line */}
                    <div
                      className="mt-auto"
                      style={{
                        width: '60px',
                        height: '2px',
                        backgroundColor: '#ED1C24',
                        opacity: 0.3,
                      }}
                    />
                  </div>

                  {/* Subtle Gradient Overlay for Depth */}
                  <div
                    className="absolute inset-0 rounded-3xl pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%)',
                      opacity: hoveredIndex === index ? 0.5 : 0.2,
                      transition: 'opacity 0.3s ease',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Drag Indicator - Subtle hint */}
        <div className="mt-12 text-center">
          <p
            className={`${
              language === 'hi' ? 'font-hind' : 'font-inter'
            } text-sm`}
            style={{
              color: '#666666',
              letterSpacing: '0.1em',
              opacity: 0.6,
            }}
          >
            {language === 'hi' ? '← → खींचें' : '← → Drag to explore'}
          </p>
        </div>
      </div>
    </section>
  );
}

