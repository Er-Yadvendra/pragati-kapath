"use client";
import React, { useRef, Suspense, useMemo, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { MeshSurfaceSampler } from "three-stdlib";

// Volumetric Luxury Particle Sculpture - Awwwards Quality
const PARTICLE_COUNT = 803000; // 803,000+ volumetric microscopic points (added 50,000 for triangular frame + 5,000 for seat)

// Matte-Luxury Color Palette (Awwwards Quality)
const SAMAJWADI_RED = "#ED1C24";      // Red Frame - Matte Luxury Red
const OBSIDIAN_BLACK = "#0A0A0A";    // Black Parts - Deep Obsidian Black
const WHITE_HOT_SPECULAR = "#FFFFFF"; // White-Hot Specular Glints
const MATTE_GREY_HIGHLIGHT = "#3A3A3A"; // Soft Matte-Grey Highlight

// High-Density Sharp Particle Sculpture
function BicycleParticleSculpture({ mousePos }: { mousePos?: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const { camera } = useThree();
  const { scene: gltfScene } = useGLTF("/models/bicycle.glb");

  // Heavy Museum-Quality Inertia (lerp: 0.03 - Heavy, Expensive Machinery)
  const smoothRotationY = useRef(0);
  const smoothRotationX = useRef(0);
  const targetRotationY = useRef(0);
  const targetRotationX = useRef(0);

  // Mouse position for repulsion effect (normalized screen space)
  const mouseWorldPos = useRef(new THREE.Vector3(0, 0, 0));

  // Mathematical Surface Sampling - 150,000+ points
  const pointGeometry = useMemo(() => {
    try {
      const geometries: { geometry: THREE.BufferGeometry; matrix: THREE.Matrix4 }[] = [];
      
      gltfScene.updateMatrixWorld(true);
      
      // Collect all geometries with their world matrices and part names
      gltfScene.traverse((child) => {
        if (child instanceof THREE.Mesh && child.geometry) {
          const geometry = child.geometry.clone();
          if (!geometry.attributes.normal) {
            geometry.computeVertexNormals();
          }
          const partName = (child.name || '').toLowerCase();
          geometries.push({
            geometry,
            matrix: child.matrixWorld.clone(),
            partName // Store part name for color assignment
          });
        }
      });

      if (geometries.length === 0) {
        const empty = new THREE.BufferGeometry();
        const positions = new Float32Array(PARTICLE_COUNT * 3);
        const colors = new Float32Array(PARTICLE_COUNT * 3);
        const red = new THREE.Color(SAMAJWADI_RED);
        // Fill with default red color
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const i3 = i * 3;
          colors[i3] = red.r;
          colors[i3 + 1] = red.g;
          colors[i3 + 2] = red.b;
        }
        empty.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        empty.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        empty.setAttribute('randomSeed', new THREE.BufferAttribute(new Float32Array(PARTICLE_COUNT), 1));
        return empty;
      }

      // Helper function to determine if part is black (tires, wheels, seat, pedals, grips)
      const isBlackPart = (partName: string): boolean => {
        const name = partName.toLowerCase();
        return name.includes('tire') || 
               name.includes('wheel') || 
               name.includes('seat') || 
               name.includes('saddle') || 
               name.includes('pedal') || 
               name.includes('grip') || 
               name.includes('handlebar_grip');
      };
      
      // Helper function to check if part is pedal (needs reduced density)
      const isPedalPart = (partName: string): boolean => {
        const name = partName.toLowerCase();
        return name.includes('pedal');
      };
      
      // Helper function to check if part is tire/wheel (needs increased density)
      const isTirePart = (partName: string): boolean => {
        const name = partName.toLowerCase();
        return name.includes('tire') || name.includes('wheel');
      };
      
      // Helper function to check if part is frame (needs maximum density)
      const isFramePart = (partName: string): boolean => {
        const name = partName.toLowerCase();
        return name.includes('frame') || name.includes('fork') || name.includes('spoke') || name.includes('handlebar');
      };
      
      // Smart Part Recognition: Sample with part-based colors
      const allSamples: { position: THREE.Vector3; colorIndex: number }[] = [];
      
      // Calculate density: Frame and tire parts get more particles for premium coverage
      // Increased base samples to ensure all parts are covered, especially missing parts
      const effectiveGeometryCount = geometries.length * 2.5; // Higher multiplier for better coverage
      const baseSamplesPerGeometry = Math.floor(PARTICLE_COUNT / effectiveGeometryCount);
      
      const samplers: { sampler: MeshSurfaceSampler; matrix: THREE.Matrix4; partName: string }[] = [];
      const tempMeshes: THREE.Mesh[] = [];
      
      for (const { geometry, matrix, partName } of geometries) {
        const tempMesh = new THREE.Mesh(geometry);
        tempMeshes.push(tempMesh);
        const sampler = new MeshSurfaceSampler(tempMesh).build();
        samplers.push({ sampler, matrix, partName });
      }
      
      // Sample points from each geometry with part-based coloring
      // Frame (red parts) get higher density for premium coverage
      for (let geomIdx = 0; geomIdx < samplers.length; geomIdx++) {
        const { sampler, matrix, partName } = samplers[geomIdx];
        const tempPosition = new THREE.Vector3();
        const tempNormal = new THREE.Vector3();
        const isBlack = isBlackPart(partName);
        const isPedal = isPedalPart(partName);
        const isTire = isTirePart(partName);
        const isFrame = isFramePart(partName);
        
        // Density multipliers (increased for frame and tire):
        // - Pedals: 0.5x (reduced density)
        // - Tires/Wheels: 3.0x (high density for premium look)
        // - Frame parts: 4.0x (maximum density)
        // - Other black parts: 1.0x (normal)
        // - Other red parts: 2.5x (higher density)
        let densityMultiplier: number;
        if (isPedal) {
          densityMultiplier = 0.5; // Reduced density for pedals
        } else if (isTire) {
          densityMultiplier = 3.0; // High density for tires/wheels
        } else if (isFrame) {
          densityMultiplier = 4.0; // Maximum density for frame parts
        } else if (isBlack) {
          densityMultiplier = 1.0; // Normal density for other black parts
        } else {
          densityMultiplier = 2.5; // Higher density for other red parts
        }
        const samplesForThisGeometry = Math.floor(baseSamplesPerGeometry * densityMultiplier);
        
        for (let i = 0; i < samplesForThisGeometry; i++) {
          sampler.sample(tempPosition, tempNormal);
          
          // Transform to world space
          const worldPosition = tempPosition.clone().applyMatrix4(matrix);
          
          // Part-Based Color Assignment with Optical Depth
          const rand = Math.random();
          let colorIndex: number;
          
          if (isBlack) {
            // Black parts: 100% Charcoal Black (no white highlights)
            colorIndex = 0; // Always black
          } else {
            // Red parts: 100% Samajwadi Red (no white highlights)
            colorIndex = 2; // Always red
          }
          
          allSamples.push({
            position: worldPosition,
            colorIndex
          });
        }
      }
      
      // Fill remaining slots with part-based coloring
      const remaining = PARTICLE_COUNT - allSamples.length;
      for (let i = 0; i < remaining; i++) {
        const randomIdx = Math.floor(Math.random() * samplers.length);
        const { sampler, matrix, partName } = samplers[randomIdx];
        
        const tempPosition = new THREE.Vector3();
        const tempNormal = new THREE.Vector3();
        sampler.sample(tempPosition, tempNormal);
        
        const worldPosition = tempPosition.clone().applyMatrix4(matrix);
        const isBlack = isBlackPart(partName);
        
        // No white highlights - pure colors only
        let colorIndex: number;
        if (isBlack) {
          colorIndex = 0; // Always black
        } else {
          colorIndex = 2; // Always red
        }
        
        allSamples.push({
          position: worldPosition,
          colorIndex
        });
      }
      
      // Additional pass: Add extra particles to ensure complete coverage of missing parts
      // This helps fill any gaps and ensures all parts are visible
      const extraParticles = Math.min(10000, PARTICLE_COUNT - allSamples.length);
      for (let i = 0; i < extraParticles; i++) {
        // Sample from all parts to cover any missing areas
        const randomIdx = Math.floor(Math.random() * samplers.length);
        const { sampler, matrix, partName } = samplers[randomIdx];
        
        const tempPosition = new THREE.Vector3();
        const tempNormal = new THREE.Vector3();
        sampler.sample(tempPosition, tempNormal);
        
        const worldPosition = tempPosition.clone().applyMatrix4(matrix);
        const isBlack = isBlackPart(partName);
        
        let colorIndex: number;
        if (isBlack) {
          colorIndex = 0; // Always black
        } else {
          colorIndex = 2; // Always red
        }
        
        allSamples.push({
          position: worldPosition,
          colorIndex
        });
      }
      
      // Get frame samplers once for reuse in multiple passes
      const frameSamplers = samplers.filter(({ partName }) => isFramePart(partName));
      
      // Frame-specific pass: Add 25,000 particles and spread them evenly across frame parts
      // This ensures maximum coverage and distribution of particles in the frame
      const frameExtraParticles = Math.min(25000, PARTICLE_COUNT - allSamples.length);
      if (frameSamplers.length > 0) {
        for (let i = 0; i < frameExtraParticles; i++) {
          // Distribute evenly across all frame parts
          const frameIdx = i % frameSamplers.length;
          const { sampler, matrix, partName } = frameSamplers[frameIdx];
          
          const tempPosition = new THREE.Vector3();
          const tempNormal = new THREE.Vector3();
          sampler.sample(tempPosition, tempNormal);
          
          const worldPosition = tempPosition.clone().applyMatrix4(matrix);
          
          // Frame parts are always red
          allSamples.push({
            position: worldPosition,
            colorIndex: 2 // Red for frame
          });
        }
      }
      
      // Tire and Seat-specific pass: Add 5000 particles and spread them evenly across tire and seat parts
      // This ensures better coverage and distribution of particles in tires and seat
      const tireSeatExtraParticles = Math.min(5000, PARTICLE_COUNT - allSamples.length);
      const tireSeatSamplers = samplers.filter(({ partName }) => {
        const name = partName.toLowerCase();
        return isTirePart(partName) || name.includes('seat') || name.includes('saddle');
      });
      if (tireSeatSamplers.length > 0) {
        for (let i = 0; i < tireSeatExtraParticles; i++) {
          // Distribute evenly across all tire and seat parts
          const partIdx = i % tireSeatSamplers.length;
          const { sampler, matrix, partName } = tireSeatSamplers[partIdx];
          
          const tempPosition = new THREE.Vector3();
          const tempNormal = new THREE.Vector3();
          sampler.sample(tempPosition, tempNormal);
          
          const worldPosition = tempPosition.clone().applyMatrix4(matrix);
          
          // Tire and seat parts are always black
          allSamples.push({
            position: worldPosition,
            colorIndex: 0 // Black for tire and seat
          });
        }
      }
      
      // Seat and Seat Post (Rod) specific pass: Add 3000 particles for seat and connecting rod
      // This ensures complete coverage of seat and the rod that connects it to the frame
      const seatRodExtraParticles = Math.min(3000, PARTICLE_COUNT - allSamples.length);
      const seatRodSamplers = samplers.filter(({ partName }) => {
        const name = partName.toLowerCase();
        return name.includes('seat') || name.includes('saddle') || name.includes('post') || name.includes('rod') || name.includes('stem');
      });
      if (seatRodSamplers.length > 0) {
        for (let i = 0; i < seatRodExtraParticles; i++) {
          // Distribute evenly across all seat and rod parts
          const partIdx = i % seatRodSamplers.length;
          const { sampler, matrix, partName } = seatRodSamplers[partIdx];
          
          const tempPosition = new THREE.Vector3();
          const tempNormal = new THREE.Vector3();
          sampler.sample(tempPosition, tempNormal);
          
          const worldPosition = tempPosition.clone().applyMatrix4(matrix);
          
          // Seat and rod parts are always black
          allSamples.push({
            position: worldPosition,
            colorIndex: 0 // Black for seat and rod
          });
        }
      }
      
      // Middle Frame specific pass: Add 20,000 particles to the middle section of the bicycle frame
      // This ensures maximum coverage of the central frame area
      const middleFrameExtraParticles = Math.min(20000, PARTICLE_COUNT - allSamples.length);
      if (frameSamplers.length > 0) {
        for (let i = 0; i < middleFrameExtraParticles; i++) {
          // Distribute evenly across all frame parts (focusing on middle section)
          const frameIdx = i % frameSamplers.length;
          const { sampler, matrix, partName } = frameSamplers[frameIdx];
          
          const tempPosition = new THREE.Vector3();
          const tempNormal = new THREE.Vector3();
          sampler.sample(tempPosition, tempNormal);
          
          // Transform to world space
          const worldPosition = tempPosition.clone().applyMatrix4(matrix);
          
          // Filter for middle section: particles closer to center (y-axis and z-axis)
          // This focuses particles on the middle/center of the frame
          const distanceFromCenter = Math.sqrt(worldPosition.x * worldPosition.x + worldPosition.z * worldPosition.z);
          const isMiddleSection = distanceFromCenter < 1.5; // Middle section threshold
          
          // If not in middle section, resample
          if (!isMiddleSection && i < middleFrameExtraParticles - 100) {
            // Try to get a position closer to center
            sampler.sample(tempPosition, tempNormal);
            const retryPosition = tempPosition.clone().applyMatrix4(matrix);
            const retryDistance = Math.sqrt(retryPosition.x * retryPosition.x + retryPosition.z * retryPosition.z);
            if (retryDistance < distanceFromCenter) {
              worldPosition.copy(retryPosition);
            }
          }
          
          // Frame parts are always red
          allSamples.push({
            position: worldPosition,
            colorIndex: 2 // Red for frame
          });
        }
      }
      
      // Triangular Frame Extra Particles: Add 50,000 particles specifically to the triangular frame
      // This ensures maximum density and coverage of the main triangular bicycle frame structure
      const triangularFrameExtraParticles = Math.min(50000, PARTICLE_COUNT - allSamples.length);
      if (frameSamplers.length > 0) {
        for (let i = 0; i < triangularFrameExtraParticles; i++) {
          // Distribute evenly across all frame parts (focusing on triangular structure)
          const frameIdx = i % frameSamplers.length;
          const { sampler, matrix, partName } = frameSamplers[frameIdx];
          
          const tempPosition = new THREE.Vector3();
          const tempNormal = new THREE.Vector3();
          sampler.sample(tempPosition, tempNormal);
          
          const worldPosition = tempPosition.clone().applyMatrix4(matrix);
          
          // Frame parts are always red
          allSamples.push({
            position: worldPosition,
            colorIndex: 2 // Red for frame
          });
        }
      }

      // Seat Extra Particles: Add 5,000 particles specifically to the seat
      // This ensures better coverage and density of the seat area
      const seatExtraParticles = Math.min(5000, PARTICLE_COUNT - allSamples.length);
      const seatSamplers = samplers.filter(({ partName }) => {
        const name = partName.toLowerCase();
        return name.includes('seat') || name.includes('saddle');
      });
      if (seatSamplers.length > 0) {
        for (let i = 0; i < seatExtraParticles; i++) {
          // Distribute evenly across all seat parts
          const seatIdx = i % seatSamplers.length;
          const { sampler, matrix, partName } = seatSamplers[seatIdx];
          
          const tempPosition = new THREE.Vector3();
          const tempNormal = new THREE.Vector3();
          sampler.sample(tempPosition, tempNormal);
          
          const worldPosition = tempPosition.clone().applyMatrix4(matrix);
          
          // Seat parts are always black
          allSamples.push({
            position: worldPosition,
            colorIndex: 0 // Black for seat
          });
        }
      }

      // Full Model Coverage Pass: Add 300,000 particles spread across entire model
      // This ensures maximum coverage and density across all parts
      const fullModelExtraParticles = Math.min(300000, PARTICLE_COUNT - allSamples.length);
      if (samplers.length > 0) {
        for (let i = 0; i < fullModelExtraParticles; i++) {
          // Distribute evenly across all parts of the model
          const partIdx = i % samplers.length;
          const { sampler, matrix, partName } = samplers[partIdx];
          
          const tempPosition = new THREE.Vector3();
          const tempNormal = new THREE.Vector3();
          sampler.sample(tempPosition, tempNormal);
          
          const worldPosition = tempPosition.clone().applyMatrix4(matrix);
          
          // Determine color based on part type
          const isBlack = isBlackPart(partName);
          let colorIndex: number;
          if (isBlack) {
            colorIndex = 0; // Black for black parts
          } else {
            colorIndex = 2; // Red for red parts
          }
          
          allSamples.push({
            position: worldPosition,
            colorIndex
          });
        }
      }
      
      // Cleanup temp meshes
      tempMeshes.forEach(mesh => {
        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach(m => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
        mesh.geometry.dispose();
      });

      // Create point cloud geometry
      const positions = new Float32Array(PARTICLE_COUNT * 3);
      const colors = new Float32Array(PARTICLE_COUNT * 3);
      const randomSeeds = new Float32Array(PARTICLE_COUNT);
      
      // Matte-Luxury Color Palette
      const obsidianBlack = new THREE.Color(OBSIDIAN_BLACK);
      const matteGrey = new THREE.Color(MATTE_GREY_HIGHLIGHT);
      const luxuryRed = new THREE.Color(SAMAJWADI_RED);
      const whiteHot = new THREE.Color(WHITE_HOT_SPECULAR);

      for (let i = 0; i < PARTICLE_COUNT && i < allSamples.length; i++) {
        const sample = allSamples[i];
        const i3 = i * 3;
        
        // Position (will be adjusted for scale/position)
        positions[i3] = sample.position.x;
        positions[i3 + 1] = sample.position.y;
        positions[i3 + 2] = sample.position.z;
        
        // Matte-Luxury Color Assignment
        let color: THREE.Color;
        switch (sample.colorIndex) {
          case 0: color = obsidianBlack; break;  // 90% - Obsidian Black parts
          case 1: color = matteGrey; break;       // 10% - Matte Grey highlight in black
          case 2: color = luxuryRed; break;       // 90% - Matte Luxury Red parts
          case 3: color = whiteHot; break;        // 10% - White-Hot specular in red
          default: color = luxuryRed;
        }
        
        colors[i3] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;
        
        // Random seed for noise/jitter (0-1)
        randomSeeds[i] = Math.random();
      }

      // Apply scale and position (grounded at y = 0)
      const scale = 0.35;
      const baseY = -0.55; // Adjusted to ground tires at y = 0
      
      for (let i = 0; i < positions.length; i += 3) {
        positions[i] = positions[i] * scale;
        positions[i + 1] = positions[i + 1] * scale + baseY;
        positions[i + 2] = positions[i + 2] * scale;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geometry.setAttribute('randomSeed', new THREE.BufferAttribute(randomSeeds, 1));

      // Cleanup geometries
      geometries.forEach(({ geometry }) => geometry.dispose());

      return geometry;
    } catch (error) {
      console.error('Error creating particle geometry:', error);
      const empty = new THREE.BufferGeometry();
      const positions = new Float32Array(PARTICLE_COUNT * 3);
      const colors = new Float32Array(PARTICLE_COUNT * 3);
      const red = new THREE.Color(SAMAJWADI_RED);
      // Fill with default red color
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        colors[i3] = red.r;
        colors[i3 + 1] = red.g;
        colors[i3 + 2] = red.b;
      }
      empty.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      empty.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      empty.setAttribute('randomSeed', new THREE.BufferAttribute(new Float32Array(PARTICLE_COUNT), 1));
      return empty;
    }
  }, [gltfScene]);

  // Simplified Noise Function (stable Simplex implementation)
  const noiseFunction = `
    vec3 mod289(vec3 x) {
      return x - floor(x * (1.0 / 289.0)) * 289.0;
    }
    
    vec4 mod289(vec4 x) {
      return x - floor(x * (1.0 / 289.0)) * 289.0;
    }
    
    vec4 permute(vec4 x) {
      return mod289(((x*34.0)+1.0)*x);
    }
    
    float snoise(vec3 v) {
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      
      i = mod289(i);
      vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0))
        + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      
      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
      
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      
      vec4 norm = vec4(1.79284291400159) - vec4(0.85373472095314) * vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;
      
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }
  `;

  // Luxury Light-Reactive Shader Material - Awwwards Quality
  const shaderMaterial = useMemo(() => {
    const vertexShader = `
      precision highp float;
      
      attribute float randomSeed;
      uniform float uTime;
      uniform vec3 uMouseWorldPos;
      uniform vec3 uCameraPosition;
      
      varying vec3 vColor;
      varying float vDistanceToMouse;
      varying float vLightIntensity;
      varying float vDepth;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      
      ${noiseFunction}
      
      void main() {
        vec3 pos = position;
        
        // Calculate world position first
        vec3 worldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
        vWorldPos = worldPos;
        
        // Virtual Studio Light from Top-Left (Cinematic Lighting)
        vec3 lightDir = normalize(vec3(-1.0, 1.0, -0.5)); // Top-left direction
        vec3 normal = normalize(worldPos - vec3(0.0, 0.0, 0.0)); // Approximate normal from center
        float lightDot = dot(normal, lightDir);
        
        // Light-reactive intensity: Bright on light side, dim on dark side
        vLightIntensity = lightDot * 0.5 + 0.5; // Map from -1,1 to 0,1
        vLightIntensity = pow(vLightIntensity, 1.2); // Slight gamma for depth
        
        // Organic Pulse Animation (Heartbeat - 1% expand/contract)
        float pulse = sin(uTime * 1.5) * 0.01; // 1% rhythmic wave
        pos *= (1.0 + pulse);
        
        // GPU-Accelerated Noise for "Living" Jitter
        vec3 noiseInput = pos * 5.0 + vec3(randomSeed * 50.0);
        float noise = snoise(noiseInput + uTime * 2.0);
        float noise2 = snoise(noiseInput * 1.3 + uTime * 3.0);
        
        // High-frequency, low-amplitude vibration
        vec3 jitter = vec3(
          noise * 0.008,
          noise2 * 0.008,
          (noise + noise2) * 0.004
        );
        
        // Mouse Repulsion Effect
        vec3 mouseDir = worldPos - uMouseWorldPos;
        float distanceToMouse = length(mouseDir);
        vDistanceToMouse = distanceToMouse;
        
        if (distanceToMouse > 0.001) {
          float repulsionStrength = 1.0 / (1.0 + distanceToMouse * 8.0);
          vec3 repulsionJitter = normalize(mouseDir) * repulsionStrength * 0.015;
          jitter += repulsionJitter;
        }
        
        // Apply jitter
        pos += jitter;
        
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        
        // Depth of Field: Distance from camera center
        float cameraDistance = length(worldPos - uCameraPosition);
        float focusDistance = 3.5; // Focus at center of bike
        vDepth = abs(cameraDistance - focusDistance);
        
        // Very Small Particle Size - Fine Dust
        float distance = max(-mvPosition.z, 0.1);
        float baseSize = 0.6; // Very small particles
        float dofSize = vDepth * 0.2; // Smaller bokeh effect
        float pointSize = (baseSize + dofSize) * (300.0 / distance);
        gl_PointSize = clamp(pointSize, 0.3, 1.5); // Very small size range
        
        // Pass to fragment shader
        vColor = color;
        
        // Calculate normal for glass effect (approximate from position)
        vNormal = normalize(worldPos - vec3(0.0, 0.0, 0.0));
      }
    `;
    
    const fragmentShader = `
      precision highp float;
      
      varying vec3 vColor;
      varying float vDistanceToMouse;
      varying float vLightIntensity;
      varying float vDepth;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      
      uniform float uTime;
      uniform vec3 uCameraPosition;
      
      ${noiseFunction}
      
      void main() {
        // Sharp Hard-Edged Circle (Glass Shard Shape)
        vec2 center = gl_PointCoord - vec2(0.5);
        float dist = length(center);
        
        // Hard step function - sharp edge at 0.5 radius
        if (dist > 0.5) discard;
        
        // Depth of Field (Bokeh): More transparent when out of focus
        float focusRange = 0.5;
        float dofAlpha = 1.0 - smoothstep(0.0, focusRange * 2.0, vDepth);
        dofAlpha = max(dofAlpha, 0.3); // Minimum visibility
        
        // Glass Effect: Fresnel for edge highlights
        vec3 viewDir = normalize(uCameraPosition - vWorldPos);
        float fresnel = pow(1.0 - dot(viewDir, vNormal), 2.0);
        
        // Enhanced Glass Shimmer Effect - Premium Quality
        float shimmer = snoise(vWorldPos * 4.0 + uTime * 1.0) * 0.2 + 0.8; // More pronounced shimmer
        float shimmer2 = snoise(vWorldPos * 2.0 + uTime * 0.5) * 0.1 + 0.9; // Secondary shimmer layer
        shimmer = shimmer * shimmer2; // Combined shimmer layers
        
        // Enhanced Glass Refraction-like effect
        float refraction = abs(sin(vDepth * 0.4 + uTime * 0.5)) * 0.15 + 0.85; // More visible refraction
        
        // Enhanced Light-Reactive Shading - Premium Quality
        float shadowIntensity = 0.6 + vLightIntensity * 0.4; // 60% base + 40% light (more visible)
        
        // Base color (red or black) with glass properties
        vec3 baseColor = vColor;
        
        // Apply enhanced glass effects (no white tint)
        vec3 glassColor = baseColor * shadowIntensity * shimmer * refraction;
        
        // No white edge highlights - removed white shining
        
        // Enhanced color intensity and saturation
        glassColor = mix(glassColor, baseColor, 0.25); // Mix with original color
        glassColor = pow(glassColor, vec3(0.95)); // Slight gamma boost for richness
        
        // Mouse Glow Effect (enhanced for glass)
        float mouseGlow = 1.0 + (1.0 / (1.0 + vDistanceToMouse * 5.0)) * 0.3;
        vec3 finalColor = glassColor * mouseGlow;
        
        // Enhanced Glass transparency - Premium Quality
        // Better edge definition for glass particles
        float edgeFade = smoothstep(0.4, 0.5, dist); // Smooth edge fade
        float glassAlpha = dofAlpha * (0.75 + dist * 0.25); // Edges more visible (glass effect)
        glassAlpha = clamp(glassAlpha, 0.7, 1.0); // Higher minimum for better visibility
        
        // Enhanced particle edge quality
        float particleEdge = 1.0 - smoothstep(0.45, 0.5, dist); // Sharp but smooth edge
        glassAlpha *= particleEdge; // Apply edge fade
        
        gl_FragColor = vec4(finalColor, glassAlpha);
      }
    `;
    
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMouseWorldPos: { value: new THREE.Vector3(0, 0, 0) },
        uCameraPosition: { value: new THREE.Vector3() },
      },
      vertexShader,
      fragmentShader,
      transparent: true, // Glass requires transparency
      vertexColors: true,
      blending: THREE.NormalBlending, // Normal blending for better visibility
      depthWrite: false, // Better for transparency
      depthTest: true,
    });
  }, []);

  // Apple/Tesla-Style Mouse Interaction + Mouse Repulsion
  useFrame((state) => {
    if (!groupRef.current || !pointsRef.current) return;

    // Update shader uniforms
    const material = pointsRef.current.material as THREE.ShaderMaterial;
    if (material.uniforms) {
      material.uniforms.uTime.value = state.clock.getElapsedTime();
      material.uniforms.uCameraPosition.value.copy(camera.position);
      
      // Calculate mouse world position for repulsion
      if (mousePos) {
        // Convert normalized screen coordinates to world position
        const vector = new THREE.Vector3(mousePos.x * 2, -mousePos.y * 2, 0.5);
        vector.unproject(camera);
        const dir = vector.sub(camera.position).normalize();
        const distance = 3.0; // Approximate distance to model
        mouseWorldPos.current = camera.position.clone().add(dir.multiplyScalar(distance));
        material.uniforms.uMouseWorldPos.value.copy(mouseWorldPos.current);
      }
    }

    // Update target rotations from mouse
    if (mousePos) {
      targetRotationY.current = mousePos.x * Math.PI * 2; // Full 360° rotation
      targetRotationX.current = -mousePos.y * (Math.PI / 6); // 30° max tilt
    }

    // Heavy Museum-Quality Inertia (lerp: 0.03 - Heavy, Expensive Machinery)
    smoothRotationY.current += (targetRotationY.current - smoothRotationY.current) * 0.03;
    smoothRotationX.current += (targetRotationX.current - smoothRotationX.current) * 0.03;

    // Apply rotations to the whole "Bicycle Cloud"
    groupRef.current.rotation.y = smoothRotationY.current;
    groupRef.current.rotation.x = smoothRotationX.current;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={pointGeometry} material={shaderMaterial} />
    </group>
  );
}

export default function BicycleSketchfab({ mousePos }: { mousePos?: { x: number; y: number } }) {
  return (
    <Suspense fallback={null}>
      <BicycleParticleSculpture mousePos={mousePos} />
    </Suspense>
  );
}

// Preload the model for better performance
useGLTF.preload("/models/bicycle.glb");
