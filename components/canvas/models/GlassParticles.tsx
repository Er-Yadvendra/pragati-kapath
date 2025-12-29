"use client";
import React, { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Premium Glass Particles - Floating Crystal Shards
const GLASS_PARTICLE_COUNT = 5000; // 5,000 glass particles for premium effect

// Glass Particles Component
export default function GlassParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const { camera } = useThree();

  // Generate glass particles around the bicycle
  const { positions, sizes, opacities, velocities } = useMemo(() => {
    const pos = new Float32Array(GLASS_PARTICLE_COUNT * 3);
    const size = new Float32Array(GLASS_PARTICLE_COUNT);
    const opacity = new Float32Array(GLASS_PARTICLE_COUNT);
    const vel = new Float32Array(GLASS_PARTICLE_COUNT * 3);

    for (let i = 0; i < GLASS_PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      
      // Distribute particles in a sphere around the bicycle (radius 2-4 units)
      const radius = 2 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i3 + 2] = radius * Math.cos(phi);
      
      // Random sizes (smaller glass shards)
      size[i] = 0.02 + Math.random() * 0.03;
      
      // Varying opacity for depth
      opacity[i] = 0.3 + Math.random() * 0.4;
      
      // Random velocities for floating motion
      vel[i3] = (Math.random() - 0.5) * 0.001;
      vel[i3 + 1] = (Math.random() - 0.5) * 0.001;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.001;
    }

    return { positions: pos, sizes: size, opacities: opacity, velocities: vel };
  }, []);

  // Glass Shader Material - Premium Crystal Effect
  const glassMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCameraPosition: { value: new THREE.Vector3() },
      },
      vertexShader: `
        attribute float size;
        attribute float opacity;
        
        varying vec3 vPosition;
        varying vec3 vNormal;
        varying float vOpacity;
        varying float vDistance;
        
        void main() {
          vPosition = position;
          vNormal = normalize(normalMatrix * vec3(0.0, 0.0, 1.0));
          
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vDistance = length(mvPosition.xyz);
          vOpacity = opacity;
          
          // Point size based on distance (smaller when far)
          float pointSize = size * (300.0 / max(-mvPosition.z, 0.1));
          gl_PointSize = clamp(pointSize, 1.0, 10.0);
          
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        precision highp float;
        
        varying vec3 vPosition;
        varying vec3 vNormal;
        varying float vOpacity;
        varying float vDistance;
        
        uniform float uTime;
        uniform vec3 uCameraPosition;
        
        // Simplex Noise for glass shimmer
        vec3 mod289(vec3 x) {
          return x - floor(x * (1.0 / 289.0)) * 289.0;
        }
        
        vec4 mod289(vec4 x) {
          return x - floor(x * (1.0 / 289.0)) * 289.0;
        }
        
        vec4 permute(vec4 x) {
          return mod289(((x*34.0)+1.0)*x);
        }
        
        vec4 taylorInvSqrt(vec4 r) {
          return 1.79284291400159 - 0.85373472095314 * r;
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
          
          vec4 x = x_ *ns.x + ns.yyyy;
          vec4 y = y_ *ns.x + ns.yyyy;
          vec4 h = 1.0 - abs(x) - abs(y);
          
          vec4 b0 = vec4(x.xy, y.xy);
          vec4 b1 = vec4(x.zw, y.zw);
          
          vec4 s0 = floor(b0)*2.0 + 1.0;
          vec4 s1 = floor(b1)*2.0 + 1.0;
          vec4 sh = -step(h, vec4(0.0));
          
          vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
          vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
          
          vec3 p0 = vec3(a0.xy, h.x);
          vec3 p1 = vec3(a0.zw, h.y);
          vec3 p2 = vec3(a1.xy, h.z);
          vec3 p3 = vec3(a1.zw, h.w);
          
          vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
          p0 *= norm.x;
          p1 *= norm.y;
          p2 *= norm.z;
          p3 *= norm.w;
          
          vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
          m = m * m;
          return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
        }
        
        void main() {
          // Sharp circular glass shard
          vec2 center = gl_PointCoord - vec2(0.5);
          float dist = length(center);
          
          if (dist > 0.5) discard;
          
          // Glass color - crystal clear with slight blue tint
          vec3 glassColor = vec3(0.9, 0.95, 1.0);
          
          // Fresnel effect for glass edges
          vec3 viewDir = normalize(uCameraPosition - vPosition);
          float fresnel = pow(1.0 - dot(viewDir, vNormal), 2.0);
          
          // Shimmer effect using noise
          float shimmer = snoise(vPosition * 2.0 + uTime * 0.5) * 0.3 + 0.7;
          
          // Glass refraction-like effect
          float refraction = abs(sin(vDistance * 0.5 + uTime * 0.3)) * 0.2 + 0.8;
          
          // Final color with premium glass properties
          vec3 finalColor = glassColor * shimmer * refraction;
          finalColor += vec3(fresnel * 0.5); // Edge highlight
          
          // Distance-based opacity fade
          float distanceFade = 1.0 - smoothstep(1.0, 5.0, vDistance);
          
          gl_FragColor = vec4(finalColor, vOpacity * distanceFade * (1.0 - dist * 2.0));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending, // Premium glass glow effect
      vertexColors: false,
    });
  }, []);

  // Create geometry with attributes
  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geom.setAttribute('opacity', new THREE.BufferAttribute(opacities, 1));
    return geom;
  }, [positions, sizes, opacities]);

  // Animate glass particles
  useFrame((state, delta) => {
    if (!pointsRef.current || !geometry) return;

    const positions = geometry.attributes.position.array as Float32Array;
    const time = state.clock.elapsedTime;

    // Update particle positions with floating motion
    for (let i = 0; i < GLASS_PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      
      // Gentle floating motion
      positions[i3] += Math.sin(time + i * 0.01) * 0.0001;
      positions[i3 + 1] += Math.cos(time + i * 0.01) * 0.0001;
      positions[i3 + 2] += Math.sin(time * 0.5 + i * 0.01) * 0.0001;
    }

    geometry.attributes.position.needsUpdate = true;

    // Update shader uniforms
    if (glassMaterial.uniforms) {
      glassMaterial.uniforms.uTime.value = time;
      glassMaterial.uniforms.uCameraPosition.value.copy(camera.position);
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry} material={glassMaterial} />
  );
}

