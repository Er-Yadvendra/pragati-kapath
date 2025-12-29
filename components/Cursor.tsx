'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePos = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') !== null ||
        target.closest('a') !== null;
      
      if (isInteractive && cursorRef.current && ringRef.current) {
        // Expand ring to 80px and hide dot
        gsap.to(ringRef.current, {
          width: 80,
          height: 80,
          duration: 0.3,
        });
        gsap.to(cursorRef.current, {
          opacity: 0,
          scale: 0,
          duration: 0.2,
        });
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') !== null ||
        target.closest('a') !== null;
      
      if (isInteractive && cursorRef.current && ringRef.current) {
        // Contract ring to 35px and show dot
        gsap.to(ringRef.current, {
          width: 35,
          height: 35,
          duration: 0.3,
        });
        gsap.to(cursorRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.2,
        });
      }
    };

    const animate = () => {
      if (!cursorRef.current || !ringRef.current) {
        requestAnimationFrame(animate);
        return;
      }

      // Smooth follow for dot (faster)
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.2;
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.2;

      // Ring follows with slow movement (large, slow-moving outer circle)
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.08;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.08;

      // Update cursor dot
      gsap.set(cursorRef.current, {
        x: cursorPos.current.x,
        y: cursorPos.current.y,
        xPercent: -50,
        yPercent: -50,
      });

      // Update ring with lag
      gsap.set(ringRef.current, {
        x: ringPos.current.x,
        y: ringPos.current.y,
        xPercent: -50,
        yPercent: -50,
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', updateMousePos);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    animate();

    return () => {
      window.removeEventListener('mousemove', updateMousePos);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      {/* Sharp Red Dot */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none"
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: '#ED1C24',
          zIndex: 9999,
          mixBlendMode: 'normal',
          boxShadow: '0 0 4px rgba(237, 28, 36, 0.8)',
        }}
      />
      
      {/* Large, Slow-Moving Outer Circle */}
      <div
        ref={ringRef}
        className="fixed pointer-events-none"
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          border: '1.5px solid rgba(237, 28, 36, 0.5)',
          zIndex: 9998,
        }}
      />
    </>
  );
}

