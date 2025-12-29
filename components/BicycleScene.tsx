'use client';

import { Suspense, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, Noise } from '@react-three/postprocessing';
import * as THREE from 'three';
// Sketchfab mountain bike 3D model
import Bicycle from './canvas/models/BicycleSketchfab';
import GlassParticles from './canvas/models/GlassParticles';

// Camera Controller Component - GSAP Scroll Integration (Lightweight)
function CameraController({ scrollProgress }: { scrollProgress?: number }) {
  const { camera } = useThree();
  
  useEffect(() => {
    if (scrollProgress !== undefined) {
      // Cinematic Scroll: Camera Z-axis journey
      // Scroll down → camera flies through bicycle frame (zoom in close)
      // Scroll up → camera pulls back
      const minZ = 1.5; // Very close (flying through frame)
      const maxZ = 6; // Pulled back
      const zPosition = THREE.MathUtils.lerp(maxZ, minZ, scrollProgress);
      camera.position.z = zPosition;
    }
  }, [scrollProgress, camera]);

  return null;
}

// Post-Processing Effects Component (must be inside Canvas)
function PostProcessingEffects() {
  return (
    <EffectComposer>
      {/* High-End Bloom - Red Glow Bleed */}
      <Bloom
        intensity={1.2}
        luminanceThreshold={0.3}
        luminanceSmoothing={0.9}
        mipmapBlur={true}
        height={600}
      />
      
      {/* Cinematic Film Grain - 2% IMAX Texture */}
      <Noise
        opacity={0.02}
        premultiply
      />
    </EffectComposer>
  );
}

// Main 3D Scene Component - Ultra-Lightweight Premium Experience
export default function BicycleScene({ scrollProgress, mousePos }: { scrollProgress?: number; mousePos?: { x: number; y: number } }) {
  return (
    <div 
      className="absolute inset-0" 
      style={{ 
        pointerEvents: 'none', 
        zIndex: 1, // Behind navbar (99999) but above background (0)
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{ 
          antialias: true, // Simple antialiasing without post-processing
          alpha: true, 
          powerPreference: 'high-performance',
          preserveDrawingBuffer: false,
        }}
        style={{ 
          pointerEvents: 'auto', 
          background: 'transparent',
          width: '100%',
          height: '100%',
          display: 'block',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
        dpr={[1, 1.5]} // High-quality rendering for premium look
        frameloop="always" // Always animate for smooth mouse tracking
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={
          <mesh>
            <boxGeometry args={[0.1, 0.1, 0.1]} />
            <meshBasicMaterial color="#ED1C24" transparent opacity={0.3} />
          </mesh>
        }>
          {/* GSAP Scroll Camera Controller */}
          <CameraController scrollProgress={scrollProgress} />
          
          {/* Minimal Lighting - Holographic particles are self-illuminated */}
          <ambientLight intensity={0.3} />
          
          {/* Premium High-Density Sharp Particle Sculpture */}
          <Bicycle mousePos={mousePos} />
          
          {/* Premium Glass Particles Overlay - Floating Crystal Shards */}
          <GlassParticles />
          
          {/* Soft Contact Shadows - Grounded at y = 0 */}
          <ContactShadows
            position={[0, 0.01, 0]}
            opacity={0.4}
            blur={2.5}
            scale={15}
            far={1.5}
            resolution={512}
            color="#000000"
          />
          
          {/* Luxury Post-Processing - Awwwards Quality */}
          <Suspense fallback={null}>
            <PostProcessingEffects />
          </Suspense>
        </Suspense>
      </Canvas>
    </div>
  );
}
