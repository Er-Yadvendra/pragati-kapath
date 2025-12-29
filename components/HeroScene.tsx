"use client";
import { Canvas } from "@react-three/fiber";
import { Environment, MeshReflectorMaterial, PerspectiveCamera } from "@react-three/drei";
import { Suspense, useState, useEffect } from "react";
import Bicycle from "./canvas/models/BicycleSketchfab";

function PostProcessing() {
  const [PostProcessingComponents, setPostProcessingComponents] = useState<{
    EffectComposer: any;
    Bloom: any;
  } | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loadPostProcessing = async () => {
        try {
          const importPostProcessing = new Function('return import("@react-three/postprocessing")');
          const postprocessing = await importPostProcessing();
          setPostProcessingComponents({
            EffectComposer: postprocessing.EffectComposer,
            Bloom: postprocessing.Bloom,
          });
        } catch (e) {
          // Module not available - silent fail
        }
      };
      loadPostProcessing();
    }
  }, []);

  if (!PostProcessingComponents) return null;

  const { EffectComposer, Bloom } = PostProcessingComponents;

  return (
    <EffectComposer>
      <Bloom intensity={1.5} luminanceThreshold={0.2} mipmapBlur />
    </EffectComposer>
  );
}

export default function HeroScene() {
  return (
    <div className="fixed top-0 left-0 w-full h-screen -z-10 bg-[#FBFBFB]">
      <Canvas shadows dpr={[1, 2]}>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
          
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          
          {/* The Hero Bicycle */}
          <Bicycle />

          {/* THE GREEN REFLECTIVE FLOOR */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
            <planeGeometry args={[50, 50]} />
            <MeshReflectorMaterial
              blur={[300, 100]}
              resolution={2048}
              mixBlur={1}
              mixStrength={40}
              roughness={1}
              depthScale={1.2}
              minDepthThreshold={0.4}
              maxDepthThreshold={1.4}
              color="#2E7D32"
              metalness={0.5}
            />
          </mesh>

          {/* Premium Effects */}
          <Environment preset="studio" />
          <PostProcessing />
        </Suspense>
      </Canvas>
    </div>
  );
}
