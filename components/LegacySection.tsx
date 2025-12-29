'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';
import { motion, useInView } from 'framer-motion';

export default function LegacySection() {
  const { language } = useLanguage();
  const t = translations[language];
  const sectionRef = useRef<HTMLElement>(null);
  const netajiImageRef = useRef<HTMLDivElement>(null);
  const akhileshImageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Legacy content translations
  const legacyContent = {
    hi: {
      sectionA: {
        heading: 'संघर्ष की नींव, प्रगति का शिखर',
        text: 'मिट्टी का संघर्ष',
        subtitle: 'नेताजी मुलायम सिंह यादव',
      },
      sectionB: {
        heading: 'PDA: प्रगति का आधार',
        meaning: 'पिछड़े, दलित, अल्पसंख्यक',
        card1: {
          title: 'सामाजिक न्याय',
          description: 'समानता और न्याय का मार्ग',
        },
        card2: {
          title: 'जाति जनगणना',
          description: 'सटीक आंकड़े, सटीक नीतियां',
        },
        card3: {
          title: 'हक और हिस्सेदारी',
          description: 'हर वर्ग की आवाज',
        },
      },
      sectionC: {
        heading: 'काम बोलता है',
        achievements: [
          { name: 'एक्सप्रेसवे', icon: '🚗' },
          { name: 'मेट्रो', icon: '🚇' },
          { name: '1090', icon: '📞' },
          { name: 'आईटी सिटी', icon: '💻' },
        ],
      },
    },
    en: {
      sectionA: {
        heading: 'Built on Struggle, Driven by Progress',
        text: 'Struggle of the Soil',
        subtitle: 'Shri Mulayam Singh Yadav',
      },
      sectionB: {
        heading: 'PDA: The Foundation of Progress',
        meaning: 'Pichde (Backwards), Dalit, Alpashankhyak (Minorities)',
        card1: {
          title: 'Social Justice',
          description: 'The Path of Equality and Justice',
        },
        card2: {
          title: 'Caste Census',
          description: 'Accurate Data, Accurate Policies',
        },
        card3: {
          title: 'Rights & Representation',
          description: 'Voice of Every Community',
        },
      },
      sectionC: {
        heading: 'Work Speaks for Itself',
        achievements: [
          { name: 'Expressway', icon: '🚗' },
          { name: 'Metro', icon: '🚇' },
          { name: '1090', icon: '📞' },
          { name: 'IT City', icon: '💻' },
        ],
      },
    },
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FBFBFB] overflow-hidden"
      id="legacy"
    >
      {/* SECTION A: The Roots (Legacy) */}
      <motion.div
        className="relative w-full min-h-screen flex items-center justify-center py-24 md:py-32 overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        {/* Background: Netaji Portrait */}
        <div
          ref={netajiImageRef}
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            height: '100%',
          }}
        >
          <div 
            className="relative w-full h-full"
            style={{
              width: '100%',
              height: '100%',
              overflow: 'hidden',
            }}
          >
            <Image
              src="/images/netaji-bw.jpg"
              alt="Shri Mulayam Singh Yadav"
              fill
              sizes="100vw"
              className="object-contain"
              priority
              style={{
                filter: 'grayscale(100%) contrast(1.3) brightness(0.9)',
                objectPosition: 'center',
                objectFit: 'contain',
                width: '100%',
                height: '100%',
                maxWidth: '100%',
                maxHeight: '100%',
              }}
            />
            {/* Overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />
          </div>
        </div>

        {/* Content Overlay */}
        <motion.div
          className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center"
          variants={itemVariants}
        >
          {/* Heading */}
          <motion.h2
            className="font-teko font-black mb-6 md:mb-8"
            style={{
              fontSize: 'clamp(3rem, 10vw, 8rem)',
              color: '#FFFFFF',
              letterSpacing: '0.05em',
              lineHeight: 1.1,
              textShadow: '0 4px 30px rgba(0, 0, 0, 0.8), 0 2px 10px rgba(0, 0, 0, 0.6)',
            }}
            variants={itemVariants}
          >
            {legacyContent[language].sectionA.heading}
          </motion.h2>

          {/* Parallax Text */}
          <motion.div
            className="relative"
            variants={itemVariants}
            style={{
              marginTop: '2rem',
            }}
          >
            <motion.p
              className={`${
                language === 'hi' ? 'font-hind' : 'font-inter'
              } font-bold`}
              style={{
                fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                color: '#FFFFFF',
                letterSpacing: '0.05em',
                textShadow: '0 2px 20px rgba(0, 0, 0, 0.8)',
              }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {legacyContent[language].sectionA.text}
            </motion.p>
            <motion.p
              className={`${
                language === 'hi' ? 'font-hind' : 'font-inter'
              } mt-4`}
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                color: '#FFFFFF',
                opacity: 0.9,
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.6)',
              }}
            >
              {legacyContent[language].sectionA.subtitle}
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* SECTION B: The PDA Vision */}
      <motion.div
        className="relative w-full py-24 md:py-32 bg-[#FBFBFB]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Heading */}
          <motion.div
            className="text-center mb-12 md:mb-16"
            variants={itemVariants}
          >
            <h2
              className="font-teko font-black mb-4"
              style={{
                fontSize: 'clamp(2.5rem, 8vw, 6rem)',
                color: '#1A1A1A',
                letterSpacing: '0.05em',
                lineHeight: 1.1,
              }}
            >
              {legacyContent[language].sectionB.heading}
            </h2>
            <p
              className={`${
                language === 'hi' ? 'font-hind' : 'font-inter'
              } text-lg md:text-xl`}
              style={{
                color: '#1A1A1A',
                opacity: 0.7,
                letterSpacing: '0.02em',
              }}
            >
              {legacyContent[language].sectionB.meaning}
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Card 1: Social Justice */}
            <motion.div
              className="group relative bg-white rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-[#ED1C24]"
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              style={{
                borderLeft: '4px solid #ED1C24',
              }}
            >
              {/* Icon */}
              <div
                className="mb-6 text-5xl md:text-6xl"
                style={{ filter: 'grayscale(0%)' }}
              >
                ⚖️
              </div>
              <h3
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } font-bold mb-3`}
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  color: '#1A1A1A',
                  letterSpacing: '0.02em',
                }}
              >
                {legacyContent[language].sectionB.card1.title}
              </h3>
              <p
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } text-sm md:text-base`}
                style={{
                  color: '#1A1A1A',
                  opacity: 0.6,
                  lineHeight: 1.6,
                }}
              >
                {legacyContent[language].sectionB.card1.description}
              </p>
            </motion.div>

            {/* Card 2: Caste Census */}
            <motion.div
              className="group relative bg-white rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-[#10B981]"
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              style={{
                borderLeft: '4px solid #10B981',
              }}
            >
              {/* Icon */}
              <div
                className="mb-6 text-5xl md:text-6xl"
                style={{ filter: 'grayscale(0%)' }}
              >
                📊
              </div>
              <h3
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } font-bold mb-3`}
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  color: '#1A1A1A',
                  letterSpacing: '0.02em',
                }}
              >
                {legacyContent[language].sectionB.card2.title}
              </h3>
              <p
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } text-sm md:text-base`}
                style={{
                  color: '#1A1A1A',
                  opacity: 0.6,
                  lineHeight: 1.6,
                }}
              >
                {legacyContent[language].sectionB.card2.description}
              </p>
            </motion.div>

            {/* Card 3: Rights & Representation */}
            <motion.div
              className="group relative bg-white rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-[#1A1A1A]"
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              style={{
                borderLeft: '4px solid #1A1A1A',
              }}
            >
              {/* Icon */}
              <div
                className="mb-6 text-5xl md:text-6xl"
                style={{ filter: 'grayscale(0%)' }}
              >
                🗳️
              </div>
              <h3
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } font-bold mb-3`}
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  color: '#1A1A1A',
                  letterSpacing: '0.02em',
                }}
              >
                {legacyContent[language].sectionB.card3.title}
              </h3>
              <p
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } text-sm md:text-base`}
                style={{
                  color: '#1A1A1A',
                  opacity: 0.6,
                  lineHeight: 1.6,
                }}
              >
                {legacyContent[language].sectionB.card3.description}
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* SECTION C: The Architect */}
      <motion.div
        className="relative w-full min-h-screen flex items-center justify-center py-24 md:py-32 bg-[#FBFBFB] overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        {/* Background: Akhilesh Portrait */}
        <div
          ref={akhileshImageRef}
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            height: '100%',
          }}
        >
          <div 
            className="relative w-full h-full"
            style={{
              width: '100%',
              height: '100%',
              overflow: 'hidden',
            }}
          >
            <Image
              src="/images/akhilesh-color.jpg"
              alt="Akhilesh Yadav"
              fill
              sizes="100vw"
              className="object-contain"
              priority
              style={{
                objectPosition: 'center',
                objectFit: 'contain',
                filter: 'brightness(1.1) contrast(1.2)',
                width: '100%',
                height: '100%',
                maxWidth: '100%',
                maxHeight: '100%',
              }}
            />
            {/* Overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white/90" />
          </div>
        </div>

        {/* Content */}
        <motion.div
          className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full"
          variants={itemVariants}
        >
          {/* Heading */}
          <motion.h2
            className="font-teko font-black mb-12 md:mb-16 text-center"
            style={{
              fontSize: 'clamp(3rem, 10vw, 8rem)',
              color: '#1A1A1A',
              letterSpacing: '0.05em',
              lineHeight: 1.1,
            }}
            variants={itemVariants}
          >
            {legacyContent[language].sectionC.heading}
          </motion.h2>

          {/* Achievements List */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto"
            variants={containerVariants}
          >
            {legacyContent[language].sectionC.achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-4 md:gap-6 p-6 md:p-8 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 group"
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 5 }}
              >
                {/* Animated Red Circle */}
                <motion.div
                  className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#ED1C24] flex items-center justify-center text-2xl md:text-3xl"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    type: 'spring',
                    stiffness: 200,
                    damping: 15,
                  }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {achievement.icon}
                </motion.div>

                {/* Achievement Name */}
                <div className="flex-1">
                  <h3
                    className={`${
                      language === 'hi' ? 'font-hind' : 'font-inter'
                    } font-bold`}
                    style={{
                      fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                      color: '#1A1A1A',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {achievement.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
