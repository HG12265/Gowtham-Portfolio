import { useRef } from 'react';
import { Environment, Lightformer } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Controlled Studio Lighting Rig.
 * Combines soft neutral hemisphere/key/fill lighting with cherry-red rim accents
 * and procedural Lightformer panels so all metallic surfaces stay clearly sculpted
 * throughout rotation without turning pitch black or neon.
 */
export function SceneLighting({ pointerRef, isMobile = false, reducedMotion = false }) {
  const rimLightRef = useRef(null);

  useFrame((_, delta) => {
    if (!rimLightRef.current || isMobile || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const pointer = pointerRef?.current;
    const targetX = pointer?.active ? -3.4 + pointer.x * 1.4 : -3.4;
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
      <ambientLight intensity={0.48} color="#2c2426" />
      <hemisphereLight args={['#e4e4e7', '#261015', 0.65]} />

      {/* Soft neutral key light */}
      <directionalLight position={[4.5, 4.4, 5.8]} intensity={2.25} color="#f5f5f5" />

      {/* Neutral front-left fill to preserve sculptural readability in shadow regions */}
      <directionalLight position={[-4.2, 1.8, 4.2]} intensity={1.15} color="#d4d4d8" />

      {/* Lower neutral bounce */}
      <directionalLight position={[0, -4.5, 3.0]} intensity={0.6} color="#a1a1aa" />

      {/* Controlled cherry-red rim light */}
      <pointLight
        ref={rimLightRef}
        position={[-3.4, 1.8, -2.2]}
        intensity={20}
        distance={15}
        decay={2}
        color="#d2042d"
      />

      {/* Subtle warm highlight accent */}
      <pointLight
        position={[3.0, -2.2, -1.8]}
        intensity={10}
        distance={13}
        decay={2}
        color="#ff3658"
      />

      {/* Procedural studio reflections */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 5, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.8}
            color="#f5f5f5"
            scale={[6, 2.5, 1]}
            position={[3.6, 3.2, 4.2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.65}
            color="#e4e4e7"
            scale={[5, 3, 1]}
            position={[-4.2, 1.4, 4.0]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={3.6}
            color="#d2042d"
            scale={[5, 2.5, 1]}
            position={[-4, 1.6, -2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.8}
            color="#ff3658"
            scale={[3.2, 3.2, 1]}
            position={[2.5, -2.4, -2.8]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#3a3a40"
            scale={[8, 4, 1]}
            position={[0, -4.2, 2.2]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>
    </>
  );
}
