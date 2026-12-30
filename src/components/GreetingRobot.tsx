import React, { useEffect, useRef } from "react";
import { useGLTF, useAnimations, Float } from "@react-three/drei";
import { Canvas, useFrame, GroupProps } from "@react-three/fiber";
import * as THREE from "three";

type GLTFResult = {
  nodes: Record<string, THREE.Object3D>;
  materials: Record<string, THREE.Material>;
  scene: THREE.Group;
  animations: THREE.AnimationClip[];
};

// Pristine GLTF Base Transforms & Pivot Offset
const BASE_ARM_POS = new THREE.Vector3(-0.0160894, 0.0579912, -0.2116674);
const PIVOT_OFFSET = new THREE.Vector3(-0.01608942, 0.05799121, -0.21166745);

export function RobotModel(props: GroupProps) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations, nodes } = useGLTF("/robot.glb") as unknown as GLTFResult;
  const { actions, names } = useAnimations(animations, group);
  const headRef = useRef<THREE.Object3D | null>(null);
  const armRef = useRef<THREE.Object3D | null>(null);
  const ringsMaterialsRef = useRef<{mat: THREE.MeshPhysicalMaterial, isChest: boolean}[]>([]);
  
  // Track mouse globally with smoothing
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    // Smooth interpolation for the "floating" follow effect
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;

    const x = mouse.current.x;
    const y = mouse.current.y;

    if (!armRef.current && scene) {
      armRef.current = scene.getObjectByName('NULL for Animation arm') || null;
    }
    if (!headRef.current && scene) {
      headRef.current = scene.getObjectByName('Head') || null;
    }

    if (headRef.current) {
      const targetRotationY = x * (Math.PI / 8); 
      const targetPitch = y * (Math.PI / 6); 
      const targetRoll = -x * (Math.PI / 16);

      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetRotationY, 0.1);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, targetPitch, 0.1);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRoll, 0.1);
    }

    // Exact cycle timing matching reference video
    const t = state.clock.elapsedTime;
    
    let liftProgress = 0;
    let waveMotion = 0;
    let isWaving = false;

    // Start waving after 2 seconds
    if (t > 2.0) {
      const cycleTime = t - 2.0;
      const cycleDuration = 7.0; 
      const cycle = cycleTime % cycleDuration;
      
      if (cycle >= 0.2 && cycle < 5.8) {
        isWaving = true;
        if (cycle < 1.0) {
          // Smooth 0.8s raise
          liftProgress = THREE.MathUtils.smoothstep(cycle - 0.2, 0, 0.8);
        } else if (cycle < 4.8) {
          // Active Wave for 3.8 seconds
          liftProgress = 1.0;
          const waveTime = cycle - 1.0;
          waveMotion = Math.sin(waveTime * Math.PI * 3.0); 
        } else {
          // Smooth 1.0s lower
          liftProgress = 1.0 - THREE.MathUtils.smoothstep(cycle - 4.8, 0, 1.0);
        }
      }
    }

    if (armRef.current) {
      // Right arm elevation angle (raises hand up near ear height)
      const liftZBase = -Math.PI / 1.18;
      const waveAngle = waveMotion * 0.35;

      const targetZ = (liftZBase * liftProgress) + (waveAngle * liftProgress);
      const targetX = (waveAngle * 0.35 * liftProgress);
      const targetY = (Math.PI / 3.5 * liftProgress); // Palm turned forward towards camera

      armRef.current.rotation.z = THREE.MathUtils.lerp(armRef.current.rotation.z, targetZ, 0.2);
      armRef.current.rotation.x = THREE.MathUtils.lerp(armRef.current.rotation.x, targetX, 0.2);
      armRef.current.rotation.y = THREE.MathUtils.lerp(armRef.current.rotation.y, targetY, 0.2);

      // PERFECT PIVOT COMPENSATOR:
      // Always calculates exact shoulder joint anchor position from pristine mathematical constants
      const rotatedOffset = PIVOT_OFFSET.clone().applyEuler(armRef.current.rotation);
      armRef.current.position.copy(BASE_ARM_POS).add(PIVOT_OFFSET).sub(rotatedOffset);
    }

    // Color transition: White (idle) <-> Pinkish Coral (#ff4b6e) (waving)
    const targetColor = isWaving ? new THREE.Color("#ff4b6e") : new THREE.Color("#ffffff");
    const baseIntensity = 4.5;
    const pulseTarget = baseIntensity + (waveMotion * 3.2);

    ringsMaterialsRef.current.forEach(({mat, isChest}) => {
      mat.emissive.lerp(targetColor, 0.12);
      mat.color.lerp(targetColor, 0.12);

      if (isChest) {
        if (isWaving && liftProgress > 0.5) {
          mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, pulseTarget, 0.25);
        } else {
          mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, baseIntensity, 0.12);
        }
      }
    });
  });

  useEffect(() => {
    if (names.length > 0) {
      const action = actions[names[0]];
      if (action) {
        action.reset().fadeIn(0.5).play();
      }
    }

    // Set references
    if (nodes) {
       headRef.current = nodes.Head || scene.getObjectByName('Head') || null;
       armRef.current = scene.getObjectByName('NULL for Animation arm') || null;
    }

    // Clear previous refs on re-render
    ringsMaterialsRef.current = [];

    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const name = mesh.name || '';
        
        let color = 0xf0f0f0;
        let roughness = 0.3;
        let metalness = 0.1;
        let clearcoat = 0.3;
        let clearcoatRoughness = 0.2;
        let emissive = 0x000000;
        let emissiveIntensity = 0;

        const lowerName = name.toLowerCase();
        
        const isUpperArmStick = lowerName.includes('forearm');
        const isHandFingers = lowerName.includes('hand');

        let isRing = false;

        if (name.includes('Circle_2') || name.includes('Ears')) {
          color = 0xffffff;
          emissive = 0xffffff;
          emissiveIntensity = 4.5;
          clearcoat = 0.0;
          isRing = true;
        } else if (name.includes('Mouth') || name.includes('Eyes') || name.includes('Glow') || name.includes('Light')) {
          color = 0xffffff;
          emissive = 0xffffff;
          emissiveIntensity = 4.5;
          clearcoat = 0.0;
        } else if (name.includes('Head_2') || name.includes('Visor') || isUpperArmStick || isHandFingers || lowerName.includes('joint') || lowerName.includes('neck') || lowerName.includes('leg') || name.includes('Circle_1')) {
          color = 0x050505;
          roughness = 0.05;
          metalness = 0.8;
          clearcoat = 1.0;
          clearcoatRoughness = 0.02;
        }

        if (mesh.material) {
           const newMat = new THREE.MeshPhysicalMaterial({
             color: color,
             roughness: roughness,
             metalness: metalness,
             clearcoat: clearcoat,
             clearcoatRoughness: clearcoatRoughness,
             emissive: emissive,
             emissiveIntensity: emissiveIntensity,
           });
           mesh.material = newMat;
           if (isRing) {
             ringsMaterialsRef.current.push({
               mat: newMat,
               isChest: name.includes('Circle_2')
             });
           }
        }
      }
    });
  }, [actions, names, scene, nodes]);

  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/robot.glb");

export default function GreetingRobot({ scale = 2.4 }: { scale?: number }) {
  return (
    <div className="w-full h-full relative z-0 flex items-center justify-center pointer-events-auto">
      <Canvas camera={{ position: [0, 1, 5], fov: 50 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} />
        <directionalLight position={[-10, 10, -5]} intensity={1} />
        
        <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2}>
          <RobotModel scale={scale} rotation={[0, -Math.PI / 2, 0]} />
        </Float>
      </Canvas>
    </div>
  );
}
