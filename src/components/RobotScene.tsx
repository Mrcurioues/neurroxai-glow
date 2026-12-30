import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// Sub-component: Precise 3D Robot matching reference design
function RobotModel() {
  const headRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouse.current.targetX = (e.clientX / innerWidth) * 2 - 1;
      mouse.current.targetY = -(e.clientY / innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;

    const mx = mouse.current.x;
    const my = mouse.current.y;

    if (headRef.current) {
      headRef.current.rotation.y = mx * 0.5;
      headRef.current.rotation.x = -my * 0.3;
      headRef.current.rotation.z = -mx * 0.1;
      headRef.current.position.x = mx * 0.1;
    }

    if (bodyRef.current) {
      bodyRef.current.rotation.y = mx * 0.1;
      bodyRef.current.rotation.x = -my * 0.05;
    }
  });

  const materials = React.useMemo(() => ({
    // Matte White Shell
    whiteShell: (
      <meshPhysicalMaterial
        color="#f0f0f0"
        metalness={0.1}
        roughness={0.3}
        clearcoat={0.3}
        clearcoatRoughness={0.2}
      />
    ),
    // Glossy Piano Black for joints, limbs, face
    blackGloss: (
      <meshPhysicalMaterial
        color="#050505"
        metalness={0.8}
        roughness={0.05}
        clearcoat={1.0}
        clearcoatRoughness={0.02}
      />
    ),
    // Pure White Glow
    whiteGlow: (
      <meshStandardMaterial
        color="#ffffff"
        emissive="#ffffff"
        emissiveIntensity={4.5}
        toneMapped={false}
      />
    ),
  }), []);

  return (
    <group position={[0, -0.8, 0]}>
      {/* --- BODY --- */}
      <group ref={bodyRef}>
        {/* Main Torso */}
        <mesh position={[0, 0.2, 0]} scale={[1.4, 1.3, 1.1]}>
          <sphereGeometry args={[1, 64, 64]} />
          {materials.whiteShell}
        </mesh>

        {/* Chest Glowing Ring */}
        <mesh position={[0, 0.2, 1.06]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.32, 0.09, 32, 64]} />
          {materials.whiteGlow}
        </mesh>

        {/* Pelvis / Lower Body */}
        <mesh position={[0, -0.7, 0]} scale={[0.9, 0.9, 0.8]}>
          <sphereGeometry args={[1, 64, 64]} />
          {materials.whiteShell}
        </mesh>
        
        {/* Separation Seam */}
        <mesh position={[0, -0.3, 0]} scale={[1.15, 0.05, 0.95]}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial color="#050505" roughness={0.1} />
        </mesh>

        {/* --- ARMS --- */}
        {/* Left Arm */}
        <group position={[-1.4, 0.6, 0]} rotation={[0, 0, 0.15]}>
          <mesh><sphereGeometry args={[0.38, 32, 32]} />{materials.whiteShell}</mesh>
          <mesh position={[0, -0.6, 0]}><cylinderGeometry args={[0.16, 0.16, 1.0, 32]} />{materials.blackGloss}</mesh>
          <mesh position={[0, -1.2, 0]}><capsuleGeometry args={[0.35, 0.5, 32, 32]} />{materials.whiteShell}</mesh>
          <group position={[0, -1.75, 0]}>
            <mesh><sphereGeometry args={[0.22, 32, 32]} />{materials.blackGloss}</mesh>
            <mesh position={[-0.12, -0.25, 0.05]} rotation={[0.3, 0, 0.2]}><capsuleGeometry args={[0.07, 0.25]} />{materials.blackGloss}</mesh>
            <mesh position={[0, -0.28, 0.05]} rotation={[0.3, 0, 0]}><capsuleGeometry args={[0.07, 0.25]} />{materials.blackGloss}</mesh>
            <mesh position={[0.12, -0.25, 0.05]} rotation={[0.3, 0, -0.2]}><capsuleGeometry args={[0.07, 0.25]} />{materials.blackGloss}</mesh>
          </group>
        </group>

        {/* Right Arm */}
        <group position={[1.4, 0.6, 0]} rotation={[0, 0, -0.15]}>
          <mesh><sphereGeometry args={[0.38, 32, 32]} />{materials.whiteShell}</mesh>
          <mesh position={[0, -0.6, 0]}><cylinderGeometry args={[0.16, 0.16, 1.0, 32]} />{materials.blackGloss}</mesh>
          <mesh position={[0, -1.2, 0]}><capsuleGeometry args={[0.35, 0.5, 32, 32]} />{materials.whiteShell}</mesh>
          <group position={[0, -1.75, 0]}>
            <mesh><sphereGeometry args={[0.22, 32, 32]} />{materials.blackGloss}</mesh>
            <mesh position={[-0.12, -0.25, 0.05]} rotation={[0.3, 0, 0.2]}><capsuleGeometry args={[0.07, 0.25]} />{materials.blackGloss}</mesh>
            <mesh position={[0, -0.28, 0.05]} rotation={[0.3, 0, 0]}><capsuleGeometry args={[0.07, 0.25]} />{materials.blackGloss}</mesh>
            <mesh position={[0.12, -0.25, 0.05]} rotation={[0.3, 0, -0.2]}><capsuleGeometry args={[0.07, 0.25]} />{materials.blackGloss}</mesh>
          </group>
        </group>
      </group>

      {/* --- NECK --- */}
      <mesh position={[0, 1.4, 0]}><cylinderGeometry args={[0.3, 0.35, 0.4, 32]} /><meshStandardMaterial color="#000000" roughness={0.1} /></mesh>

      {/* --- HEAD --- */}
      <group ref={headRef} position={[0, 2.4, 0]}>
        {/* Main Shell */}
        <mesh scale={[1.85, 1.4, 1.4]}>
          <sphereGeometry args={[1, 64, 64]} />
          {materials.whiteShell}
        </mesh>

        {/* Visor Glass (Seamlessly merged into head, no outer ring) */}
        <mesh position={[0, 0, 0.85]} scale={[1.5, 1.1, 0.4]}>
          <sphereGeometry args={[1, 64, 64]} />
          {materials.blackGloss}
        </mesh>

        {/* Eyes (Thicker, perfectly rounded) */}
        <group position={[-0.55, 0.2, 1.24]}>
          <mesh><torusGeometry args={[0.22, 0.065, 32, 64, Math.PI]} />{materials.whiteGlow}</mesh>
          <mesh position={[-0.22, 0, 0]}><sphereGeometry args={[0.065, 16, 16]} />{materials.whiteGlow}</mesh>
          <mesh position={[0.22, 0, 0]}><sphereGeometry args={[0.065, 16, 16]} />{materials.whiteGlow}</mesh>
        </group>
        <group position={[0.55, 0.2, 1.24]}>
          <mesh><torusGeometry args={[0.22, 0.065, 32, 64, Math.PI]} />{materials.whiteGlow}</mesh>
          <mesh position={[-0.22, 0, 0]}><sphereGeometry args={[0.065, 16, 16]} />{materials.whiteGlow}</mesh>
          <mesh position={[0.22, 0, 0]}><sphereGeometry args={[0.065, 16, 16]} />{materials.whiteGlow}</mesh>
        </group>

        {/* Mouth */}
        <group position={[0, -0.2, 1.24]} rotation={[0, 0, Math.PI * 1.15]}>
          <mesh><torusGeometry args={[0.32, 0.055, 32, 64, Math.PI * 0.7]} />{materials.whiteGlow}</mesh>
        </group>
        {/* Mouth Caps */}
        <mesh position={[-0.15, -0.13, 1.24]}><sphereGeometry args={[0.055, 16, 16]} />{materials.whiteGlow}</mesh>
        <mesh position={[0.15, -0.13, 1.24]}><sphereGeometry args={[0.055, 16, 16]} />{materials.whiteGlow}</mesh>

        {/* Ears (Thinner cylinder with exactly 1 centered glowing ring) */}
        <group position={[-1.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <mesh><cylinderGeometry args={[0.6, 0.6, 0.26, 64]} />{materials.whiteShell}</mesh>
          <mesh position={[0, 0.13, 0]} scale={[1, 0.3, 1]}><sphereGeometry args={[0.6, 32, 32]} />{materials.whiteShell}</mesh>
          <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.6, 0.05, 32, 64]} />{materials.whiteGlow}</mesh>
        </group>
        <group position={[1.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <mesh><cylinderGeometry args={[0.6, 0.6, 0.26, 64]} />{materials.whiteShell}</mesh>
          <mesh position={[0, -0.13, 0]} scale={[1, 0.3, 1]}><sphereGeometry args={[0.6, 32, 32]} />{materials.whiteShell}</mesh>
          <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.6, 0.05, 32, 64]} />{materials.whiteGlow}</mesh>
        </group>
      </group>
    </group>
  );
}

export default function RobotScene() {
  return (
    <div className="w-full h-full relative z-0 flex items-center justify-center pointer-events-none select-none">
      <Canvas
        camera={{ position: [0, 0.3, 11], fov: 42 }}
        className="w-full h-full pointer-events-none"
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.8} />
        {/* Soft front key light */}
        <directionalLight position={[4, 5, 6]} intensity={1.5} color="#ffffff" />
        {/* Strong rim light for gloss edges */}
        <directionalLight position={[-2, 8, -6]} intensity={4} color="#ffffff" />
        
        <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2}>
          <RobotModel />
        </Float>
        
        <ContactShadows position={[0, -2.8, 0]} opacity={0.8} scale={15} blur={2.5} far={4} />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
