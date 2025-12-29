'use client';

import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Small 3D Bicycle Component for Header
function BicycleModel() {
  const { scene } = useGLTF('/models/bicycle.glb');
  
  // Clone and calculate proper scale/position
  const { clonedScene, scale, position } = useMemo(() => {
    const cloned = scene.clone();
    
    // Calculate bounding box to center and scale the model
    const box = new THREE.Box3().setFromObject(cloned);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    
    // Scale to fit nicely in the viewport - larger size for better visibility
    const targetSize = 1.3; // Use 130% to make it larger and more prominent
    const calculatedScale = targetSize / maxDim;
    
    // Center the model
    const offset = center.clone().multiplyScalar(-calculatedScale);
    
    return {
      clonedScene: cloned,
      scale: calculatedScale,
      position: offset
    };
  }, [scene]);
  
  return (
    <primitive 
      object={clonedScene} 
      scale={scale} 
      rotation={[0, Math.PI / 4, 0]}
      position={[position.x, position.y, position.z]}
    />
  );
}

// Header Bicycle Component with Canvas
export default function HeaderBicycle() {
  return (
    <div 
      className="flex items-center justify-center"
      style={{ 
        pointerEvents: 'auto',
        width: '64px',
        height: '64px',
        minWidth: '64px',
        minHeight: '64px',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 1.0], fov: 70 }}
        gl={{ antialias: true, alpha: true }}
        style={{ 
          width: '100%', 
          height: '100%',
          background: 'transparent',
        }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <BicycleModel />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={1}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.5}
            target={[0, 0, 0]}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Preload the model
useGLTF.preload('/models/bicycle.glb');

