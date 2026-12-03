import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

export type HydraulicDemoMode = 'scroll' | 'manual' | 'loader' | 'excavate' | 'stabilize';

export interface ManualControls {
  frontLift: number; // 0..100
  rearDig: number; // 0..100
  stabilizers: number; // 0..100
}

interface BackhoeModelProps {
  scrollProgressRef: React.MutableRefObject<number>;
  demoMode: HydraulicDemoMode;
  manualRef: React.MutableRefObject<ManualControls>;
  dragYawRef: React.MutableRefObject<number>;
}

const Wheel: React.FC<{
  position: [number, number, number];
  radius: number;
  width: number;
  wheelRef?: React.RefObject<THREE.Group>;
}> = ({ position, radius, width, wheelRef }) => {
  const lugs = useMemo(() => {
    const count = 14;
    return Array.from({ length: count }, (_, i) => (i / count) * Math.PI * 2);
  }, []);

  return (
    <group position={position} ref={wheelRef}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, width, 28]} />
        <meshStandardMaterial color="#181A1F" roughness={0.86} metalness={0.08} />
      </mesh>
      {lugs.map((angle, i) => (
        <mesh
          key={i}
          position={[0, Math.sin(angle) * (radius + 0.015), Math.cos(angle) * (radius + 0.015)]}
          rotation={[angle, 0, 0]}
          castShadow
        >
          <boxGeometry args={[width * 0.92, 0.045, 0.07]} />
          <meshStandardMaterial color="#111317" roughness={0.92} />
        </mesh>
      ))}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[radius * 0.56, radius * 0.56, width + 0.02, 20]} />
        <meshStandardMaterial color="#E59819" roughness={0.3} metalness={0.48} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[radius * 0.22, radius * 0.22, width + 0.06, 16]} />
        <meshStandardMaterial color="#1F242D" roughness={0.35} metalness={0.7} />
      </mesh>
    </group>
  );
};

const ArticulatedBackhoe: React.FC<BackhoeModelProps> = ({
  scrollProgressRef,
  demoMode,
  manualRef,
  dragYawRef,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const frontArmRef = useRef<THREE.Group>(null);
  const frontBucketRef = useRef<THREE.Group>(null);
  const rearSwingRef = useRef<THREE.Group>(null);
  const boomRef = useRef<THREE.Group>(null);
  const stickRef = useRef<THREE.Group>(null);
  const rearBucketRef = useRef<THREE.Group>(null);
  const leftStabRef = useRef<THREE.Group>(null);
  const rightStabRef = useRef<THREE.Group>(null);

  const wFL = useRef<THREE.Group>(null);
  const wFR = useRef<THREE.Group>(null);
  const wRL = useRef<THREE.Group>(null);
  const wRR = useRef<THREE.Group>(null);

  const bodyGold = '#E59819';
  const darkSteel = '#161A22';
  const warmSteel = '#2B3240';
  const chrome = '#E5E7EB';

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgressRef.current;
    const damp = Math.min(delta * 6.0, 0.18);

    let targetYaw = -0.58 + p * Math.PI * 1.45 + dragYawRef.current + state.pointer.x * 0.14;
    let targetFrontArm = 0.08;
    let targetFrontBucket = -0.15;
    let targetBoom = 0.65;
    let targetStick = -1.35;
    let targetRearBucket = -0.95;
    let targetSwing = 0;
    let targetStab = 0.08;

    if (demoMode === 'manual') {
      const m = manualRef.current;
      const fl = m.frontLift / 100;
      const rd = m.rearDig / 100;
      const st = m.stabilizers / 100;

      targetYaw = -0.45 + dragYawRef.current + state.pointer.x * 0.12;
      targetFrontArm = -0.35 + fl * 1.05;
      targetFrontBucket = -0.5 + fl * 0.85;
      targetBoom = 0.72 - rd * 1.15;
      targetStick = -1.42 + rd * 1.05;
      targetRearBucket = -0.35 - rd * 1.2;
      targetStab = 0.04 + st * 0.84;
    } else if (demoMode === 'scroll') {
      if (p < 0.28) {
        const local = p / 0.28;
        targetFrontArm = 0.1 + Math.sin(t * 1.1) * 0.03 + local * 0.15;
        targetFrontBucket = -0.12;
        targetBoom = 0.72 + Math.sin(t * 0.9) * 0.03;
        targetStick = -1.45;
        targetRearBucket = -0.85;
        targetStab = 0.05;
      } else if (p < 0.62) {
        const local = (p - 0.28) / 0.34;
        const scoop = Math.sin(local * Math.PI);
        targetFrontArm = -0.34 + scoop * 0.74;
        targetFrontBucket = -0.45 + scoop * 0.68;
        targetBoom = 0.68;
        targetStick = -1.38;
        targetRearBucket = -0.9;
        targetStab = 0.05;
      } else if (p < 0.88) {
        const local = (p - 0.62) / 0.26;
        const dig = Math.sin(local * Math.PI);
        targetFrontArm = -0.22;
        targetFrontBucket = -0.32;
        targetStab = 0.78;
        targetBoom = 0.55 - dig * 0.95;
        targetStick = -1.15 + dig * 0.75;
        targetRearBucket = -0.35 - dig * 1.15;
        targetSwing = Math.sin(local * Math.PI * 2) * 0.28;
      } else {
        targetFrontArm = 0.32 + Math.sin(t * 1.2) * 0.08;
        targetFrontBucket = -0.2;
        targetStab = 0.55;
        targetBoom = 0.15 + Math.sin(t * 1.1) * 0.14;
        targetStick = -0.78 + Math.cos(t * 1.1) * 0.16;
        targetRearBucket = -0.75 + Math.sin(t * 1.4) * 0.2;
      }
    } else if (demoMode === 'loader') {
      targetYaw = 0.52 + dragYawRef.current + state.pointer.x * 0.12;
      targetFrontArm = 0.18 + Math.sin(t * 1.6) * 0.48;
      targetFrontBucket = -0.25 + Math.cos(t * 1.6) * 0.45;
      targetStab = 0.05;
    } else if (demoMode === 'excavate') {
      targetYaw = 2.45 + dragYawRef.current + state.pointer.x * 0.12;
      targetStab = 0.84;
      targetFrontArm = -0.22;
      targetBoom = 0.05 + Math.sin(t * 1.45) * 0.48;
      targetStick = -0.85 + Math.cos(t * 1.45) * 0.42;
      targetRearBucket = -0.8 + Math.sin(t * 1.45 + 0.8) * 0.55;
      targetSwing = Math.sin(t * 0.7) * 0.32;
    } else if (demoMode === 'stabilize') {
      targetYaw = 1.65 + dragYawRef.current + state.pointer.x * 0.12;
      targetStab = 0.45 + Math.sin(t * 1.8) * 0.38;
      targetBoom = 0.35;
      targetStick = -0.95;
    }

    if (rootRef.current) {
      rootRef.current.rotation.y += (targetYaw - rootRef.current.rotation.y) * damp;
      rootRef.current.position.y = Math.sin(t * 1.2) * 0.01;
    }
    if (frontArmRef.current) {
      frontArmRef.current.rotation.x += (targetFrontArm - frontArmRef.current.rotation.x) * damp;
    }
    if (frontBucketRef.current) {
      frontBucketRef.current.rotation.x +=
        (targetFrontBucket - frontBucketRef.current.rotation.x) * damp;
    }
    if (rearSwingRef.current) {
      rearSwingRef.current.rotation.y += (targetSwing - rearSwingRef.current.rotation.y) * damp;
    }
    if (boomRef.current) {
      boomRef.current.rotation.x += (targetBoom - boomRef.current.rotation.x) * damp;
    }
    if (stickRef.current) {
      stickRef.current.rotation.x += (targetStick - stickRef.current.rotation.x) * damp;
    }
    if (rearBucketRef.current) {
      rearBucketRef.current.rotation.x +=
        (targetRearBucket - rearBucketRef.current.rotation.x) * damp;
    }
    if (leftStabRef.current) {
      leftStabRef.current.rotation.z += (targetStab - leftStabRef.current.rotation.z) * damp;
    }
    if (rightStabRef.current) {
      rightStabRef.current.rotation.z += (-targetStab - rightStabRef.current.rotation.z) * damp;
    }

    const wheelSpin = p * Math.PI * 3.5;
    [wFL, wFR, wRL, wRR].forEach((w) => {
      if (w.current) {
        w.current.rotation.x += (wheelSpin - w.current.rotation.x) * damp;
      }
    });
  });

  return (
    <group ref={rootRef} position={[0, -0.58, 0]} scale={0.95}>
      {/* Main Chassis */}
      <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 0.42, 2.35]} />
        <meshStandardMaterial color={darkSteel} roughness={0.45} metalness={0.58} />
      </mesh>

      {/* Engine Hood */}
      <mesh position={[0, 1.12, 0.65]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.56, 1.18]} />
        <meshStandardMaterial color={bodyGold} roughness={0.28} metalness={0.3} />
      </mesh>
      <mesh position={[0, 1.1, 1.25]} castShadow>
        <boxGeometry args={[0.78, 0.44, 0.04]} />
        <meshStandardMaterial color="#0D1016" roughness={0.65} metalness={0.4} />
      </mesh>
      <mesh position={[0.32, 1.62, 0.72]} castShadow>
        <cylinderGeometry args={[0.045, 0.055, 0.55, 12]} />
        <meshStandardMaterial color={darkSteel} roughness={0.35} metalness={0.75} />
      </mesh>

      {/* ROPS Cabin */}
      <group position={[0, 1.56, -0.35]}>
        <mesh castShadow>
          <boxGeometry args={[1.04, 1.05, 1.12]} />
          <meshPhysicalMaterial
            color="#151D26"
            roughness={0.1}
            metalness={0.18}
            transparent
            opacity={0.48}
          />
        </mesh>
        {[
          [-0.51, 0, 0.54],
          [0.51, 0, 0.54],
          [-0.51, 0, -0.54],
          [0.51, 0, -0.54],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} castShadow>
            <boxGeometry args={[0.075, 1.08, 0.075]} />
            <meshStandardMaterial color={darkSteel} roughness={0.35} metalness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 0.56, 0]} castShadow>
          <boxGeometry args={[1.16, 0.1, 1.24]} />
          <meshStandardMaterial color={darkSteel} roughness={0.38} metalness={0.55} />
        </mesh>
        <mesh position={[0, 0.67, 0.25]}>
          <cylinderGeometry args={[0.065, 0.08, 0.12, 14]} />
          <meshStandardMaterial
            color="#F59E0B"
            emissive="#F59E0B"
            emissiveIntensity={0.85}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, -0.22, -0.05]}>
          <boxGeometry args={[0.45, 0.42, 0.42]} />
          <meshStandardMaterial color="#232730" roughness={0.85} />
        </mesh>
      </group>

      {/* Rear Fenders */}
      <mesh position={[0.72, 1.05, -0.55]} castShadow>
        <boxGeometry args={[0.32, 0.09, 0.92]} />
        <meshStandardMaterial color={bodyGold} roughness={0.3} metalness={0.28} />
      </mesh>
      <mesh position={[-0.72, 1.05, -0.55]} castShadow>
        <boxGeometry args={[0.32, 0.09, 0.92]} />
        <meshStandardMaterial color={bodyGold} roughness={0.3} metalness={0.28} />
      </mesh>

      {/* 4 Wheels */}
      <Wheel position={[0.72, 0.44, 0.88]} radius={0.44} width={0.32} wheelRef={wFR} />
      <Wheel position={[-0.72, 0.44, 0.88]} radius={0.44} width={0.32} wheelRef={wFL} />
      <Wheel position={[0.76, 0.62, -0.58]} radius={0.62} width={0.42} wheelRef={wRR} />
      <Wheel position={[-0.76, 0.62, -0.58]} radius={0.62} width={0.42} wheelRef={wRL} />

      {/* Front Loader */}
      <group ref={frontArmRef} position={[0, 1.05, 0.35]}>
        {[-0.64, 0.64].map((xPos, idx) => (
          <group key={idx} position={[xPos, 0, 0]}>
            <mesh position={[0, -0.14, 0.82]} rotation={[0.26, 0, 0]} castShadow>
              <boxGeometry args={[0.11, 0.14, 1.72]} />
              <meshStandardMaterial color={bodyGold} roughness={0.28} metalness={0.3} />
            </mesh>
            <mesh position={[0, -0.26, 0.65]} rotation={[0.34, 0, 0]}>
              <cylinderGeometry args={[0.042, 0.042, 1.0, 12]} />
              <meshStandardMaterial color={darkSteel} roughness={0.35} metalness={0.65} />
            </mesh>
            <mesh position={[0, -0.18, 1.15]} rotation={[0.34, 0, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 0.55, 10]} />
              <meshStandardMaterial color={chrome} roughness={0.12} metalness={0.92} />
            </mesh>
          </group>
        ))}

        <mesh position={[0, -0.22, 1.25]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 1.32, 12]} />
          <meshStandardMaterial color={darkSteel} roughness={0.4} metalness={0.6} />
        </mesh>

        <group ref={frontBucketRef} position={[0, -0.44, 1.65]}>
          <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.76, 0.56, 0.09]} />
            <meshStandardMaterial color={darkSteel} roughness={0.45} metalness={0.55} />
          </mesh>
          <mesh position={[0, -0.14, 0.34]} castShadow receiveShadow>
            <boxGeometry args={[1.76, 0.08, 0.68]} />
            <meshStandardMaterial color={warmSteel} roughness={0.4} metalness={0.65} />
          </mesh>
          <mesh position={[0, 0.38, 0.14]} rotation={[0.35, 0, 0]} castShadow>
            <boxGeometry args={[1.76, 0.07, 0.32]} />
            <meshStandardMaterial color={darkSteel} roughness={0.45} metalness={0.55} />
          </mesh>
          {[-0.85, 0.85].map((x, idx) => (
            <mesh key={idx} position={[x, 0.11, 0.25]} castShadow>
              <boxGeometry args={[0.07, 0.54, 0.58]} />
              <meshStandardMaterial color={darkSteel} roughness={0.45} metalness={0.55} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Rear Stabilizers */}
      <group position={[0, 0.62, -1.18]}>
        <group ref={leftStabRef} position={[0.56, 0, 0]}>
          <mesh position={[0.14, -0.32, 0]} rotation={[0, 0, 0.35]} castShadow>
            <boxGeometry args={[0.1, 0.72, 0.12]} />
            <meshStandardMaterial color={bodyGold} roughness={0.3} metalness={0.3} />
          </mesh>
          <mesh position={[0.28, -0.66, 0]} castShadow>
            <boxGeometry args={[0.26, 0.06, 0.24]} />
            <meshStandardMaterial color={darkSteel} roughness={0.6} metalness={0.5} />
          </mesh>
        </group>
        <group ref={rightStabRef} position={[-0.56, 0, 0]}>
          <mesh position={[-0.14, -0.32, 0]} rotation={[0, 0, -0.35]} castShadow>
            <boxGeometry args={[0.1, 0.72, 0.12]} />
            <meshStandardMaterial color={bodyGold} roughness={0.3} metalness={0.3} />
          </mesh>
          <mesh position={[-0.28, -0.66, 0]} castShadow>
            <boxGeometry args={[0.26, 0.06, 0.24]} />
            <meshStandardMaterial color={darkSteel} roughness={0.6} metalness={0.5} />
          </mesh>
        </group>
      </group>

      {/* Rear Articulated Backhoe */}
      <group ref={rearSwingRef} position={[0, 0.76, -1.25]}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.44, 0.32]} />
          <meshStandardMaterial color={darkSteel} roughness={0.45} metalness={0.6} />
        </mesh>
        <group ref={boomRef} position={[0, 0.12, -0.1]}>
          <mesh position={[0, 0.78, -0.45]} rotation={[-0.52, 0, 0]} castShadow>
            <boxGeometry args={[0.22, 1.78, 0.24]} />
            <meshStandardMaterial color={bodyGold} roughness={0.28} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0.55, -0.12]} rotation={[-0.45, 0, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.85, 12]} />
            <meshStandardMaterial color={darkSteel} roughness={0.35} metalness={0.65} />
          </mesh>
          <mesh position={[0, 0.92, -0.32]} rotation={[-0.45, 0, 0]}>
            <cylinderGeometry args={[0.032, 0.032, 0.55, 10]} />
            <meshStandardMaterial color={chrome} roughness={0.12} metalness={0.92} />
          </mesh>
          <group ref={stickRef} position={[0, 1.54, -0.9]}>
            <mesh position={[0, -0.78, -0.22]} rotation={[0.26, 0, 0]} castShadow>
              <boxGeometry args={[0.17, 1.62, 0.19]} />
              <meshStandardMaterial color={bodyGold} roughness={0.28} metalness={0.3} />
            </mesh>
            <mesh position={[0, -0.48, 0.04]} rotation={[0.22, 0, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.72, 12]} />
              <meshStandardMaterial color={darkSteel} roughness={0.35} metalness={0.65} />
            </mesh>
            <mesh position={[0, -0.9, -0.05]} rotation={[0.22, 0, 0]}>
              <cylinderGeometry args={[0.026, 0.026, 0.45, 10]} />
              <meshStandardMaterial color={chrome} roughness={0.12} metalness={0.92} />
            </mesh>
            <group ref={rearBucketRef} position={[0, -1.56, -0.42]}>
              <mesh position={[0, -0.16, 0.14]} rotation={[0.45, 0, 0]} castShadow>
                <boxGeometry args={[0.48, 0.42, 0.46]} />
                <meshStandardMaterial color={darkSteel} roughness={0.48} metalness={0.58} />
              </mesh>
              {[-0.18, -0.06, 0.06, 0.18].map((x, idx) => (
                <mesh key={idx} position={[x, -0.38, 0.34]} rotation={[0.7, 0, 0]} castShadow>
                  <coneGeometry args={[0.032, 0.14, 4]} />
                  <meshStandardMaterial color={chrome} roughness={0.3} metalness={0.85} />
                </mesh>
              ))}
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

interface Backhoe3DSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  demoMode: HydraulicDemoMode;
  manualRef: React.MutableRefObject<ManualControls>;
}

export const Backhoe3DScene: React.FC<Backhoe3DSceneProps> = ({
  scrollProgressRef,
  demoMode,
  manualRef,
}) => {
  const dragYawRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);

  return (
    <div
      className="w-full h-full cursor-grab active:cursor-grabbing select-none touch-pan-y"
      onPointerDown={(e) => {
        draggingRef.current = true;
        lastXRef.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        const dx = e.clientX - lastXRef.current;
        lastXRef.current = e.clientX;
        dragYawRef.current += dx * 0.009;
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerLeave={() => {
        draggingRef.current = false;
      }}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [4.8, 2.55, 5.4], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight
          position={[7, 11, 7]}
          intensity={1.95}
          color="#FFF9EE"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-6, 5, -5]} intensity={0.8} color="#D6ECFA" />
        <pointLight position={[0, 4, 3]} intensity={0.45} color="#FDE68A" />

        <ArticulatedBackhoe
          scrollProgressRef={scrollProgressRef}
          demoMode={demoMode}
          manualRef={manualRef}
          dragYawRef={dragYawRef}
        />

        <ContactShadows
          position={[0, -0.59, 0]}
          opacity={0.34}
          scale={11}
          blur={2.1}
          far={4}
          color="#0D1017"
        />
      </Canvas>
    </div>
  );
};
