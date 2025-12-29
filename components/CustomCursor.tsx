'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });
  const trailPositions = useRef<Array<{ x: number; y: number }>>([]);
  const magneticTarget = useRef<HTMLElement | null>(null);
  const trailCount = 5; // Number of trailing dots

  // Initialize trail refs
  useEffect(() => {
    trailRefs.current = Array(trailCount).fill(null).map(() => null);
    trailPositions.current = Array(trailCount).fill({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    const updateMousePos = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = () => {
      if (!cursorRef.current) return;

      // Smooth cursor follow with inertia (lerp: 0.1 as specified)
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.1;
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.1;

      // Update main cursor
      gsap.set(cursorRef.current, {
        x: cursorPos.current.x,
        y: cursorPos.current.y,
        xPercent: -50,
        yPercent: -50,
      });

      // Update trail positions with increasing delay (inertia effect)
      trailPositions.current.forEach((trailPos, index) => {
        const prevPos = index === 0 ? cursorPos.current : trailPositions.current[index - 1];
        const lerpSpeed = 0.1 + (index * 0.05); // Each trail element moves slower
        trailPos.x += (prevPos.x - trailPos.x) * lerpSpeed;
        trailPos.y += (prevPos.y - trailPos.y) * lerpSpeed;

        // Update trail element
        if (trailRefs.current[index]) {
          gsap.set(trailRefs.current[index]!, {
            x: trailPos.x,
            y: trailPos.y,
            xPercent: -50,
            yPercent: -50,
            opacity: 0.3 - (index * 0.05), // Fade out trailing dots
          });
        }
      });

      // Apply magnetic effect if hovering over interactive element
      applyMagneticEffect();

      // Update ring position (slightly delayed for premium feel)
      if (ringRef.current) {
        gsap.set(ringRef.current, {
          x: cursorPos.current.x,
          y: cursorPos.current.y,
          xPercent: -50,
          yPercent: -50,
        });
      }

      requestAnimationFrame(handleMouseMove);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target;
      if (!target) return;
      
      // Check if target is an Element with closest method
      const element = target instanceof Element ? target : null;
      if (!element || typeof element.closest !== 'function') return;
      
      // Check for interactive elements: buttons, links, leadership cards
      const button = element.closest('button');
      const link = element.closest('a');
      const card = element.closest('.milestone-card, [class*="card"]');
      const isInteractive = button || link || card;
      
      if (isInteractive) {
        magneticTarget.current = (button || link || card) as HTMLElement;
        
        // Expand ring on hover
        if (ringRef.current) {
          gsap.to(ringRef.current, {
            scale: 2.5,
            opacity: 0.3,
            duration: 0.3,
          });
        }
        // Expand main cursor
        if (cursorRef.current) {
          gsap.to(cursorRef.current, {
            scale: 1.8,
            duration: 0.3,
          });
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target;
      if (!target) return;
      
      // Check if target is an Element with closest method
      const element = target instanceof Element ? target : null;
      if (!element || typeof element.closest !== 'function') return;
      
      const button = element.closest('button');
      const link = element.closest('a');
      const card = element.closest('.milestone-card, [class*="card"]');
      const isInteractive = button || link || card;
      
      if (isInteractive) {
        magneticTarget.current = null;
        
        // Contract ring
        if (ringRef.current) {
          gsap.to(ringRef.current, {
            scale: 1,
            opacity: 0.15,
            duration: 0.3,
          });
        }
        // Contract main cursor
        if (cursorRef.current) {
          gsap.to(cursorRef.current, {
            scale: 1,
            duration: 0.3,
          });
        }
      }
    };

    // Magnetic effect - cursor sticks to interactive elements
    const applyMagneticEffect = () => {
      if (!cursorRef.current || !magneticTarget.current) return;

      const targetRect = magneticTarget.current.getBoundingClientRect();
      const targetCenterX = targetRect.left + targetRect.width / 2;
      const targetCenterY = targetRect.top + targetRect.height / 2;

      const distance = Math.sqrt(
        Math.pow(mousePos.current.x - targetCenterX, 2) +
        Math.pow(mousePos.current.y - targetCenterY, 2)
      );

      const magneticRadius = 150; // Increased distance for stronger magnetic effect
      if (distance < magneticRadius) {
        const pullStrength = (magneticRadius - distance) / magneticRadius;
        const offsetX = (targetCenterX - mousePos.current.x) * pullStrength * 0.5; // Increased strength
        const offsetY = (targetCenterY - mousePos.current.y) * pullStrength * 0.5;

        cursorPos.current.x += offsetX;
        cursorPos.current.y += offsetY;
      }
    };

    window.addEventListener('mousemove', updateMousePos);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    handleMouseMove();

    return () => {
      window.removeEventListener('mousemove', updateMousePos);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      {/* Trailing dots for inertia effect */}
      {Array.from({ length: trailCount }).map((_, index) => (
        <div
          key={`trail-${index}`}
          ref={(el) => {
            trailRefs.current[index] = el;
          }}
          className="fixed pointer-events-none z-[9997]"
          style={{
            width: `${6 - index * 0.5}px`,
            height: `${6 - index * 0.5}px`,
            borderRadius: '50%',
            backgroundColor: '#ED1C24',
            opacity: 0.3 - (index * 0.05),
            mixBlendMode: 'difference',
          }}
        />
      ))}

      {/* Red Dot Cursor */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999]"
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#ED1C24',
          mixBlendMode: 'difference',
        }}
      />
      
      {/* Glowing Ring */}
      <div
        ref={ringRef}
        className="fixed pointer-events-none z-[9998]"
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '2px solid #ED1C24',
          opacity: 0.15,
        }}
      />
    </>
  );
}
