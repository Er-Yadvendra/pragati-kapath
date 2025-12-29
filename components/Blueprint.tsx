'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { manifestoData, ManifestoPillar } from '@/data/manifesto';
import { Users, Route, Cpu, Wheat } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Icon mapping
const iconMap = {
  Users,
  Route,
  Cpu,
  Wheat,
};

export default function Blueprint() {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const metricRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState<string | null>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Ensure icons only render on client to avoid hydration issues
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // GSAP counting animation for Infrastructure metric
  useEffect(() => {
    if (!metricRef.current || !sectionRef.current || typeof window === 'undefined') return;

    const infrastructurePillar = manifestoData.find((p) => p.id === 'infrastructure');
    if (!infrastructurePillar?.metric) return;

    const targetValue = infrastructurePillar.metric.value;
    const unit = infrastructurePillar.metric.unit;
    let hasAnimated = false;

    const counterObj = { value: 0 };

    const counter = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      once: true, // Only animate once
      onEnter: () => {
        if (hasAnimated || !metricRef.current) return;
        hasAnimated = true;

        // Use GSAP for smooth counting animation
        gsap.to(counterObj, {
          value: targetValue,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            if (metricRef.current) {
              metricRef.current.textContent = `${Math.floor(counterObj.value)} ${unit}`;
            }
          },
        });
      },
    });

    return () => {
      counter.kill();
      gsap.killTweensOf(counterObj);
    };
  }, []);

  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName as keyof typeof iconMap];
    return IconComponent || Users;
  };

  const getColorClasses = (color: 'red' | 'green') => {
    if (color === 'red') {
      return {
        borderGlow: 'rgba(237, 28, 36, 0.3)',
        gradient: 'linear-gradient(135deg, rgba(237, 28, 36, 0.1) 0%, rgba(237, 28, 36, 0.05) 100%)',
      };
    }
    return {
      borderGlow: 'rgba(46, 125, 50, 0.3)',
      gradient: 'linear-gradient(135deg, rgba(46, 125, 50, 0.1) 0%, rgba(46, 125, 50, 0.05) 100%)',
    };
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FBFBFB] min-h-screen flex flex-col justify-center py-64 overflow-hidden"
      id="blueprint"
    >
      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2
            className="font-teko font-bold mb-6"
            style={{
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              color: '#1A1A1A',
              letterSpacing: '0.05em',
              lineHeight: 1.1,
            }}
          >
            {language === 'hi' ? 'प्रगति का ब्लूप्रिंट' : 'The Blueprint of Progress'}
          </h2>
          <p
            className={`${
              language === 'hi' ? 'font-hind' : 'font-inter'
            } font-light`}
            style={{
              fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
              color: '#666666',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            {language === 'hi'
              ? 'विकास, समानता और सभी के लिए समृद्धि'
              : 'Development, Equality, and Prosperity for all.'}
          </p>
          <div
            className="mx-auto mt-6"
            style={{
              width: '80px',
              height: '2px',
              backgroundColor: '#ED1C24',
            }}
          />
        </div>

        {/* Bento Grid */}
        <div
          className="grid gap-4 md:gap-6 auto-rows-fr"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            minHeight: '600px',
          }}
        >
          {manifestoData.map((pillar: ManifestoPillar) => {
            const IconComponent = getIcon(pillar.icon);
            const colorClasses = getColorClasses(pillar.color);
            const isHoveredCard = isHovered === pillar.id;

            return (
              <motion.div
                key={pillar.id}
                className="relative rounded-2xl md:rounded-3xl overflow-hidden"
                style={{
                  gridColumn: `span ${pillar.gridSpan.col}`,
                  gridRow: `span ${pillar.gridSpan.row}`,
                  minHeight: pillar.gridSpan.row === 2 ? '300px' : '200px',
                }}
                onHoverStart={() => setIsHovered(pillar.id)}
                onHoverEnd={() => setIsHovered(null)}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3, ease: 'easeOut' },
                }}
              >
                {/* Frosted Glass Card - No Borders, Pure Luxury */}
                <div
                  className="relative h-full w-full p-8 flex flex-col"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(48px)',
                    WebkitBackdropFilter: 'blur(48px)',
                    borderRadius: '24px',
                    boxShadow: isHoveredCard
                      ? `inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 8px 32px 0 rgba(0, 0, 0, 0.05)`
                      : `inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 8px 32px 0 rgba(0, 0, 0, 0.03)`,
                    transition: 'all 0.3s ease',
                    border: 'none', // No borders for luxury look
                  }}
                >
                  {/* Background Icon - Faded (only render on client) */}
                  {isMounted && (
                    <div
                      className="absolute top-4 right-4 opacity-[0.05]"
                      style={{
                        width: '120px',
                        height: '120px',
                      }}
                    >
                      <IconComponent
                        size={120}
                        strokeWidth={1.5}
                        style={{
                          color: '#1A1A1A',
                        }}
                      />
                    </div>
                  )}

                  {/* Gradient Overlay on Hover */}
                  {isHoveredCard && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: colorClasses.gradient,
                        borderRadius: '24px',
                      }}
                    />
                  )}

                  {/* Card Content */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Pillar Title */}
                    <h3
                      className="font-teko font-bold mb-3"
                      style={{
                        fontSize: 'clamp(1.5rem, 2.5vw, 2.5rem)',
                        color: '#1A1A1A',
                        letterSpacing: '0.02em',
                        lineHeight: 1.2,
                      }}
                    >
                      {pillar.title[language]}
                    </h3>

                    {/* Pillar Description */}
                    <p
                      className={`${
                        language === 'hi' ? 'font-hind' : 'font-inter'
                      } font-normal mb-4`}
                      style={{
                        fontSize: 'clamp(0.875rem, 1.25vw, 1.125rem)',
                        color: '#666666',
                        letterSpacing: '0.03em',
                        lineHeight: 1.6,
                      }}
                    >
                      {pillar.description[language]}
                    </p>

                    {/* Metric (for Infrastructure card) */}
                    {pillar.metric && (
                      <div className="mt-auto">
                        <div
                          ref={pillar.id === 'infrastructure' ? metricRef : null}
                          className="font-teko font-bold"
                          style={{
                            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                            color: pillar.color === 'red' ? '#ED1C24' : '#2E7D32',
                            letterSpacing: '0.05em',
                            lineHeight: 1,
                          }}
                        >
                          {pillar.id !== 'infrastructure'
                            ? `${pillar.metric.value} ${pillar.metric.unit}`
                            : `0 ${pillar.metric.unit}`}
                        </div>
                        <p
                          className={`${
                            language === 'hi' ? 'font-hind' : 'font-inter'
                          } text-sm mt-2`}
                          style={{
                            color: '#666666',
                            letterSpacing: '0.05em',
                          }}
                        >
                          {pillar.metric.label[language]}
                        </p>
                      </div>
                    )}

                    {/* Learn More Button - Appears on Hover (Not for PDA card) */}
                    {isHoveredCard && !expandedCard && pillar.id !== 'pda' && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="mt-auto ml-auto"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedCard(pillar.id);
                        }}
                        style={{
                          marginTop: 'auto',
                          marginLeft: 'auto',
                          padding: '10px 20px',
                          borderRadius: '12px',
                          backgroundColor: pillar.color === 'red' ? '#ED1C24' : '#2E7D32',
                          color: 'white',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          letterSpacing: '0.05em',
                          fontFamily: language === 'hi' ? 'Hind, sans-serif' : 'Inter, sans-serif',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        {language === 'hi' ? 'और जानें' : 'Learn More'}
                      </motion.button>
                    )}

                    {/* Expanded Content - Always visible for PDA, toggle for others */}
                    {(expandedCard === pillar.id || pillar.id === 'pda') && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-gray-200/30"
                      >
                        {/* Expanded Details */}
                        <div className="space-y-3 mb-4">
                          <h4
                            className={`${
                              language === 'hi' ? 'font-hind' : 'font-inter'
                            } font-bold`}
                            style={{
                              fontSize: '1.125rem',
                              color: '#1A1A1A',
                              letterSpacing: '0.05em',
                            }}
                          >
                            {language === 'hi' ? 'मुख्य बिंदु' : 'Key Points'}
                          </h4>
                          <ul className="space-y-2">
                            {pillar.keyPoints?.[language]?.map((point: string, index: number) => (
                              <li
                                key={index}
                                className={`${
                                  language === 'hi' ? 'font-hind' : 'font-inter'
                                } text-sm flex items-start gap-2`}
                                style={{
                                  color: '#666666',
                                  lineHeight: 1.6,
                                }}
                              >
                                <span
                                  style={{
                                    color: pillar.color === 'red' ? '#ED1C24' : '#2E7D32',
                                    marginTop: '6px',
                                    fontSize: '0.5rem',
                                  }}
                                >
                                  ●
                                </span>
                                <span>{point}</span>
                              </li>
                            )) || (
                              <li
                                className={`${
                                  language === 'hi' ? 'font-hind' : 'font-inter'
                                } text-sm`}
                                style={{
                                  color: '#666666',
                                  lineHeight: 1.6,
                                }}
                              >
                                {language === 'hi'
                                  ? 'विस्तृत जानकारी जल्द ही उपलब्ध होगी।'
                                  : 'Detailed information coming soon.'}
                              </li>
                            )}
                          </ul>
                        </div>

                        {/* Close Button - Not for PDA card */}
                        {pillar.id !== 'pda' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedCard(null);
                            }}
                            className="w-full mt-4 py-2 rounded-lg font-medium transition-all duration-300"
                            style={{
                              backgroundColor: 'rgba(0, 0, 0, 0.05)',
                              color: '#1A1A1A',
                              border: '1px solid rgba(0, 0, 0, 0.1)',
                              fontSize: '0.875rem',
                              fontFamily: language === 'hi' ? 'Hind, sans-serif' : 'Inter, sans-serif',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.1)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
                            }}
                          >
                            {language === 'hi' ? 'बंद करें' : 'Close'}
                          </button>
                        )}
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

