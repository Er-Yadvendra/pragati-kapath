'use client';

import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Particle Grid Component
function ParticleGrid({ mousePos }: { mousePos: { x: number; y: number } }) {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 1000;

  useEffect(() => {
    if (!pointsRef.current) return;

    const positions = new Float32Array(particleCount * 3);
    const geometry = new THREE.BufferGeometry();

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 20;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsRef.current.geometry = geometry;
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    // Vortex motion - particles spiral slowly
    pointsRef.current.rotation.z += delta * 0.1; // Slow spiral rotation

    // React to mouse position (subtle)
    const targetX = mousePos.x * 0.5;
    const targetY = mousePos.y * 0.5;

    pointsRef.current.rotation.x += (targetY * 0.00005 - pointsRef.current.rotation.x) * 0.02;
    pointsRef.current.rotation.y += (targetX * 0.00005 - pointsRef.current.rotation.y) * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.02}
        color="#1A1A1A"
        transparent
        opacity={0.3}
        sizeAttenuation={true}
      />
    </points>
  );
}

// Main Scene Component
export default function Scene({ mousePos }: { mousePos: { x: number; y: number } }) {
  return (
    <div className="fixed inset-0 w-full pointer-events-none" style={{ zIndex: 0, top: 0, left: 0, right: 0, bottom: 0, height: '100vh', width: '100%', touchAction: 'none', userSelect: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent', width: '100%', height: '100vh', pointerEvents: 'none', position: 'fixed', top: 0, left: 0, touchAction: 'none' }}
      >
        <ParticleGrid mousePos={mousePos} />
      </Canvas>
    </div>
  );
}

