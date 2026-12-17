import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useMotion } from '../../hooks/useMotion';
import { CrimsonSculpture } from './CrimsonSculpture';
import { SceneLighting } from './SceneLighting';

/**
 * Lazy-loaded React Three Fiber Canvas hosting the Crimson Noir Hero Sculpture.
 * Automatically caps pixel ratio, suspends continuous rendering when offscreen
 * or hidden, and reports WebGL context loss to trigger graceful fallback.
 */
export default function HeroScene({
  pointerRef,
  scrollProgressRef,
  inView = true,
  isPageVisible = true,
  introComplete = true,
  onContextLost,
}) {
  const { reducedMotion } = useMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const canvasElRef = useRef(null);
  const handlerRef = useRef(null);

  const isContinuous = inView && isPageVisible && !reducedMotion;

  useEffect(() => {
    return () => {
      if (canvasElRef.current && handlerRef.current) {
        canvasElRef.current.removeEventListener(
          'webglcontextlost',
          handlerRef.current,
          false
        );
      }
    };
  }, []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      frameloop={isContinuous ? 'always' : 'demand'}
      camera={{ position: [0, 0, 5.9], fov: 38, near: 0.1, far: 30 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        const handleLost = (event) => {
          event.preventDefault();
          if (typeof onContextLost === 'function') {
            onContextLost();
          }
        };
        canvasElRef.current = canvas;
        handlerRef.current = handleLost;
        canvas.addEventListener('webglcontextlost', handleLost, false);
      }}
      style={{ pointerEvents: 'none' }}
    >
      <SceneLighting
        pointerRef={pointerRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
      <CrimsonSculpture
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        introComplete={introComplete}
      />
    </Canvas>
  );
}
