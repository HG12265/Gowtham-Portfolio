import { useRef } from 'react';
import { Environment, Lightformer } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Controlled Dark-Studio Lighting Rig.
 * Uses procedural Lightformer panels inside Drei Environment so the metallic
 * sculpture receives museum-grade reflections with zero external HDR downloads.
 */
export function SceneLighting({ pointerRef, isMobile = false, reducedMotion = false }) {
  const rimLightRef = useRef(null);

  useFrame((_, delta) => {
    if (!rimLightRef.current || isMobile || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const pointer = pointerRef?.current;
    const targetX = pointer?.active ? -3.5 + pointer.x * 1.4 : -3.5;
    const targetY = pointer?.active ? 1.8 + pointer.y * 1.1 : 1.8;

    rimLightRef.current.position.x = THREE.MathUtils.damp(
      rimLightRef.current.position.x,
      targetX,
      3.5,
      dt
    );
    rimLightRef.current.position.y = THREE.MathUtils.damp(
      rimLightRef.current.position.y,
      targetY,
      3.5,
      dt
    );
  });

  return (
    <>
      <ambientLight intensity={0.28} color="#1f1416" />

      {/* Soft neutral studio key light */}
      <directionalLight position={[4.5, 4.2, 5.5]} intensity={2.1} color="#f5f5f5" />

      {/* Restrained cool-neutral fill */}
      <directionalLight position={[-4, -2.5, 2.5]} intensity={0.75} color="#a1a1aa" />

      {/* Controlled cherry-red rim light */}
      <pointLight
        ref={rimLightRef}
        position={[-3.5, 1.8, -2.6]}
        intensity={18}
        distance={14}
        decay={2}
        color="#d2042d"
      />

      {/* Subtle warm highlight accent */}
      <pointLight
        position={[2.8, -2.4, -2.2]}
        intensity={8}
        distance={12}
        decay={2}
        color="#ff3658"
      />

      {/* Procedural studio reflections */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#f5f5f5"
            scale={[6, 2, 1]}
            position={[3.5, 3, 4]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={3.6}
            color="#d2042d"
            scale={[5, 2.5, 1]}
            position={[-4, 1.5, -2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.6}
            color="#ff3658"
            scale={[3, 3, 1]}
            position={[2.5, -2.5, -3]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            color="#292929"
            scale={[8, 4, 1]}
            position={[0, -4, 2]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>
    </>
  );
}
