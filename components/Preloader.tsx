'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

// Dynamically import Hero3D to avoid SSR issues
const Hero3D = dynamic(() => import('@/components/Hero3D'), {
  ssr: false,
  loading: () => null,
});

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Simulate loading progress
    let currentProgress = 0;
    progressIntervalRef.current = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(progressIntervalRef.current!);
        
        // Wait a bit then complete
        setTimeout(() => {
          setIsComplete(true);
          setTimeout(() => {
            onComplete();
          }, 800); // Wait for slide-up animation
        }, 500);
      } else {
        setProgress(currentProgress);
      }
    }, 100);

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[99999] bg-[#FBFBFB] flex flex-col items-center justify-center"
        >
          {/* 3D Bicycle Spinning */}
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="relative w-64 h-64">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="w-full h-full"
              >
                <Hero3D scrollProgress={0} mousePos={{ x: 0, y: 0 }} />
              </motion.div>
            </div>
          </div>

          {/* Percentage Counter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-32"
          >
            <motion.h2
              className="font-teko font-bold text-center"
              style={{
                fontSize: 'clamp(3rem, 8vw, 6rem)',
                color: '#ED1C24',
                letterSpacing: '0.1em',
              }}
            >
              {Math.floor(progress)}%
            </motion.h2>
            <div
              className="mt-4 mx-auto"
              style={{
                width: '200px',
                height: '2px',
                backgroundColor: '#E0E0E0',
                borderRadius: '1px',
                overflow: 'hidden',
              }}
            >
              <motion.div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  backgroundColor: '#ED1C24',
                }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}












