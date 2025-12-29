'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { MathUtils } from 'three';
import * as THREE from 'three';

interface BicycleProps {
  mousePos: { x: number; y: number };
}

// High-density vertex sampler for 150,000 point cloud
function geometryToEmberPoints(geometry: THREE.BufferGeometry, density: number = 6000): Float32Array {
  const positions: number[] = [];
  const positionAttribute = geometry.attributes.position;
  
  if (!positionAttribute) return new Float32Array(0);
  
  const vertexCount = positionAttribute.count;
  const step = Math.max(1, Math.floor(vertexCount / density));
  
  for (let i = 0; i < vertexCount; i += step) {
    const x = positionAttribute.getX(i);
    const y = positionAttribute.getY(i);
    const z = positionAttribute.getZ(i);
    positions.push(x, y, z);
  }
  
  return new Float32Array(positions);
}

export default function Bicycle({ mousePos }: BicycleProps) {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotationY = useRef(0);
  const targetRotationX = useRef(0);
  const currentRotationY = useRef(0);
  const currentRotationX = useRef(0);

  // Embers material - glowing red dots with AdditiveBlending
  const emberMaterial = useMemo(() => {
    return new THREE.PointsMaterial({
      color: new THREE.Color(0xED1C24), // Exact Samajwadi Red
      size: 0.015,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending, // Overlapping dots get brighter - 'Energy' feel
      sizeAttenuation: true,
      depthWrite: false,
    });
  }, []);

  // Generate 150,000 point 'Classic Atlas-style' bicycle
  const bicyclePoints = useMemo(() => {
    const allPositions: number[] = [];
    
    // REAR WHEEL - Tire (TorusGeometry, high resolution)
    const rearTire = new THREE.TorusGeometry(0.3, 0.022, 64, 256);
    const rearTirePoints = geometryToEmberPoints(rearTire, 20000);
    allPositions.push(...Array.from(rearTirePoints));
    rearTire.dispose();

    // REAR WHEEL - Rim (Thinner TorusGeometry)
    const rearRim = new THREE.TorusGeometry(0.28, 0.008, 64, 256);
    const rearRimPoints = geometryToEmberPoints(rearRim, 10000);
    allPositions.push(...Array.from(rearRimPoints));
    rearRim.dispose();

    // FRONT WHEEL - Tire (TorusGeometry, high resolution)
    const frontTire = new THREE.TorusGeometry(0.3, 0.022, 64, 256);
    const frontTirePoints = geometryToEmberPoints(frontTire, 20000);
    const frontTireTransformed = new Float32Array(frontTirePoints.length);
    for (let i = 0; i < frontTirePoints.length; i += 3) {
      frontTireTransformed[i] = frontTirePoints[i] + 1.0;
      frontTireTransformed[i + 1] = frontTirePoints[i + 1];
      frontTireTransformed[i + 2] = frontTirePoints[i + 2];
    }
    allPositions.push(...Array.from(frontTireTransformed));
    frontTire.dispose();

    // FRONT WHEEL - Rim (Thinner TorusGeometry)
    const frontRim = new THREE.TorusGeometry(0.28, 0.008, 64, 256);
    const frontRimPoints = geometryToEmberPoints(frontRim, 10000);
    const frontRimTransformed = new Float32Array(frontRimPoints.length);
    for (let i = 0; i < frontRimPoints.length; i += 3) {
      frontRimTransformed[i] = frontRimPoints[i] + 1.0;
      frontRimTransformed[i + 1] = frontRimPoints[i + 1];
      frontRimTransformed[i + 2] = frontRimPoints[i + 2];
    }
    allPositions.push(...Array.from(frontRimTransformed));
    frontRim.dispose();

    // SPOKES - Exactly 40 per wheel (80 total) - Vital for High-End look
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI * 2;
      // Rear wheel spokes - thin cylinders
      const rearSpoke = new THREE.CylinderGeometry(0.0015, 0.0015, 0.3, 16);
      rearSpoke.rotateZ(angle);
      rearSpoke.translate(-0.5, -0.1, 0);
      const rearSpokePoints = geometryToEmberPoints(rearSpoke, 1200);
      allPositions.push(...Array.from(rearSpokePoints));
      rearSpoke.dispose();

      // Front wheel spokes
      const frontSpoke = new THREE.CylinderGeometry(0.0015, 0.0015, 0.3, 16);
      frontSpoke.rotateZ(angle);
      frontSpoke.translate(0.5, -0.1, 0);
      const frontSpokePoints = geometryToEmberPoints(frontSpoke, 1200);
      allPositions.push(...Array.from(frontSpokePoints));
      frontSpoke.dispose();
    }

    // MAIN FRAME - 6 CylinderGeometries with high radial segments (perfectly round)
    // Top Tube (angled)
    const topTube = new THREE.CylinderGeometry(0.022, 0.022, 0.7, 64);
    topTube.rotateZ(Math.PI / 7);
    topTube.translate(-0.08, 0.35, 0);
    const topTubePoints = geometryToEmberPoints(topTube, 8000);
    allPositions.push(...Array.from(topTubePoints));
    topTube.dispose();

    // Down Tube (angled)
    const downTube = new THREE.CylinderGeometry(0.022, 0.022, 0.6, 64);
    downTube.rotateZ(-Math.PI / 5.5);
    downTube.translate(-0.08, 0.06, 0);
    const downTubePoints = geometryToEmberPoints(downTube, 8000);
    allPositions.push(...Array.from(downTubePoints));
    downTube.dispose();

    // Seat Tube (vertical)
    const seatTube = new THREE.CylinderGeometry(0.022, 0.022, 0.48, 64);
    seatTube.translate(-0.3, 0.26, 0);
    const seatTubePoints = geometryToEmberPoints(seatTube, 8000);
    allPositions.push(...Array.from(seatTubePoints));
    seatTube.dispose();

    // Chain Stays (angled)
    const chainStay = new THREE.CylinderGeometry(0.022, 0.022, 0.46, 64);
    chainStay.rotateZ(-Math.PI / 7);
    chainStay.translate(-0.3, 0, 0);
    const chainStayPoints = geometryToEmberPoints(chainStay, 7000);
    allPositions.push(...Array.from(chainStayPoints));
    chainStay.dispose();

    // Seat Stays (angled)
    const seatStay = new THREE.CylinderGeometry(0.022, 0.022, 0.42, 64);
    seatStay.rotateZ(Math.PI / 5);
    seatStay.translate(-0.24, 0.2, 0);
    const seatStayPoints = geometryToEmberPoints(seatStay, 7000);
    allPositions.push(...Array.from(seatStayPoints));
    seatStay.dispose();

    // Head Tube (vertical, front)
    const headTube = new THREE.CylinderGeometry(0.022, 0.022, 0.18, 64);
    headTube.translate(0.2, 0.35, 0);
    const headTubePoints = geometryToEmberPoints(headTube, 3000);
    allPositions.push(...Array.from(headTubePoints));
    headTube.dispose();

    // FRONT FORK - Two fork legs
    const forkLeg1 = new THREE.CylinderGeometry(0.018, 0.018, 0.46, 64);
    forkLeg1.rotateZ(-Math.PI / 12);
    forkLeg1.translate(0.2, 0.13, 0);
    const forkLeg1Points = geometryToEmberPoints(forkLeg1, 5000);
    allPositions.push(...Array.from(forkLeg1Points));
    forkLeg1.dispose();

    const forkLeg2 = new THREE.CylinderGeometry(0.018, 0.018, 0.46, 64);
    forkLeg2.rotateZ(Math.PI / 12);
    forkLeg2.translate(0.2, 0.13, 0);
    const forkLeg2Points = geometryToEmberPoints(forkLeg2, 5000);
    allPositions.push(...Array.from(forkLeg2Points));
    forkLeg2.dispose();

    // HANDLEBARS - Bent tube (TorusGeometry arc)
    const handlebars = new THREE.TorusGeometry(0.26, 0.016, 32, 128, Math.PI);
    handlebars.rotateX(Math.PI / 2);
    handlebars.rotateY(Math.PI / 2);
    handlebars.translate(0.2, 0.52, 0);
    const handlebarsPoints = geometryToEmberPoints(handlebars, 6000);
    allPositions.push(...Array.from(handlebarsPoints));
    handlebars.dispose();

    // SEAT - Curved (ConeGeometry with high segments)
    const seat = new THREE.ConeGeometry(0.12, 0.1, 32, 1, true);
    seat.rotateX(-Math.PI / 2);
    seat.rotateZ(Math.PI / 10);
    seat.translate(-0.3, 0.48, 0);
    const seatPoints = geometryToEmberPoints(seat, 4000);
    allPositions.push(...Array.from(seatPoints));
    seat.dispose();

    // PEDALS - Two distinct pedals
    const pedal1 = new THREE.BoxGeometry(0.12, 0.03, 0.2, 8, 4, 8);
    pedal1.translate(-0.02, 0.01, 0);
    const pedal1Points = geometryToEmberPoints(pedal1, 3000);
    allPositions.push(...Array.from(pedal1Points));
    pedal1.dispose();

    const pedal2 = new THREE.BoxGeometry(0.12, 0.03, 0.2, 8, 4, 8);
    pedal2.translate(-0.58, 0.01, 0);
    const pedal2Points = geometryToEmberPoints(pedal2, 3000);
    allPositions.push(...Array.from(pedal2Points));
    pedal2.dispose();

    // BOTTOM BRACKET / CRANK
    const bottomBracket = new THREE.CylinderGeometry(0.038, 0.038, 0.14, 64);
    bottomBracket.translate(-0.3, 0, 0);
    const bottomBracketPoints = geometryToEmberPoints(bottomBracket, 3000);
    allPositions.push(...Array.from(bottomBracketPoints));
    bottomBracket.dispose();

    // CRANK ARMS (2)
    const crankArm1 = new THREE.CylinderGeometry(0.014, 0.014, 0.32, 32);
    crankArm1.rotateZ(Math.PI / 4);
    crankArm1.translate(-0.3, 0, 0);
    const crankArm1Points = geometryToEmberPoints(crankArm1, 2000);
    allPositions.push(...Array.from(crankArm1Points));
    crankArm1.dispose();

    const crankArm2 = new THREE.CylinderGeometry(0.014, 0.014, 0.32, 32);
    crankArm2.rotateZ(-Math.PI / 4);
    crankArm2.translate(-0.3, 0, 0);
    const crankArm2Points = geometryToEmberPoints(crankArm2, 2000);
    allPositions.push(...Array.from(crankArm2Points));
    crankArm2.dispose();

    // HUBS (2)
    const rearHub = new THREE.CylinderGeometry(0.048, 0.048, 0.03, 64);
    rearHub.translate(-0.5, -0.1, 0);
    const rearHubPoints = geometryToEmberPoints(rearHub, 3000);
    allPositions.push(...Array.from(rearHubPoints));
    rearHub.dispose();

    const frontHub = new THREE.CylinderGeometry(0.048, 0.048, 0.03, 64);
    frontHub.translate(0.5, -0.1, 0);
    const frontHubPoints = geometryToEmberPoints(frontHub, 3000);
    allPositions.push(...Array.from(frontHubPoints));
    frontHub.dispose();

    // CHAIN (dense representation)
    for (let i = 0; i <= 100; i++) {
      const t = i / 100;
      const chainX = -0.3 + (0.25 - (-0.3)) * t * 0.4 + (0.5 - 0.25) * (t * 0.4 + 0.6);
      const chainY = 0 + (-0.1 - 0) * t * 0.5;
      const chainZ = Math.sin(t * Math.PI * 15) * 0.015;
      allPositions.push(chainX, chainY, chainZ);
    }

    // Additional density fill for solid appearance (fill frame tubes)
    for (let i = 0; i < 8000; i++) {
      const t = Math.random();
      const start = new THREE.Vector3(-0.08, 0.35, 0);
      const end = new THREE.Vector3(0.2, 0.35, 0);
      const point = start.clone().lerp(end, t);
      point.add(new THREE.Vector3(
        (Math.random() - 0.5) * 0.028,
        (Math.random() - 0.5) * 0.028,
        (Math.random() - 0.5) * 0.025
      ));
      allPositions.push(point.x, point.y, point.z);
    }

    return new Float32Array(allPositions);
  }, []);

  // Create geometry from points
  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(bicyclePoints, 3));
    return geom;
  }, [bicyclePoints]);

  // Heavy dynamics - 300kg luxury object moving in water (lerp: 0.04)
  useFrame(() => {
    if (!groupRef.current) return;

    // Mouse tracking - link rotation to mouse position
    targetRotationY.current = mousePos.x * Math.PI * 0.5; // Y rotation from mouse X
    targetRotationX.current = -mousePos.y * Math.PI * 0.3; // X rotation from mouse Y

    // Heavy lerp (0.04) - feels like luxury object in water
    currentRotationY.current = MathUtils.lerp(
      currentRotationY.current,
      targetRotationY.current,
      0.04
    );
    currentRotationX.current = MathUtils.lerp(
      currentRotationX.current,
      targetRotationX.current,
      0.04
    );

    // Apply rotations
    groupRef.current.rotation.y = currentRotationY.current;
    groupRef.current.rotation.x = currentRotationX.current;
  });

  return (
    <Float speed={0.8} rotationIntensity={0.08} floatIntensity={0.15}>
      <group ref={groupRef} position={[0, -0.5, 0]} scale={[2.5, 2.5, 2.5]}>
        <points geometry={geometry} material={emberMaterial} />
      </group>
    </Float>
  );
}
