import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Generates a lightweight procedural brushed-metal roughness texture
 * so specular highlights feel tactile and metallic rather than flat plastic.
 */
function createBrushedRoughnessTexture() {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    const shade = 104 + ((y * 37) % 48);
    ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
    ctx.fillRect(0, y, size, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 2);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Signature Crimson Noir 3D Sculpture:
 * An intertwined dark cherry-red metallic knot framed by fine gunmetal
 * and crimson architectural orbital rings around a polished obsidian core.
 */
export function CrimsonSculpture({
  pointerRef,
  scrollProgressRef,
  isMobile = false,
  reducedMotion = false,
  introComplete = true,
}) {
  const rootRef = useRef(null);
  const knotRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);

  const roughnessMap = useMemo(() => createBrushedRoughnessTexture(), []);

  const geometries = useMemo(() => {
    const tubularSegments = isMobile ? 128 : 220;
    const radialSegments = isMobile ? 24 : 40;
    const ringSegments = isMobile ? 84 : 140;

    return {
      knot: new THREE.TorusKnotGeometry(1.0, 0.25, tubularSegments, radialSegments, 2, 3),
      outerRing: new THREE.TorusGeometry(1.68, 0.018, 16, ringSegments),
      innerRing: new THREE.TorusGeometry(1.42, 0.011, 16, ringSegments),
      core: new THREE.SphereGeometry(0.28, 32, 32),
    };
  }, [isMobile]);

  const materials = useMemo(() => {
    return {
      knot: new THREE.MeshPhysicalMaterial({
        color: '#7c041e',
        metalness: 0.9,
        roughness: 0.28,
        roughnessMap: roughnessMap || null,
        clearcoat: 0.72,
        clearcoatRoughness: 0.16,
        reflectivity: 0.92,
        emissive: '#1e0006',
        emissiveIntensity: 0.25,
        envMapIntensity: 1.45,
      }),
      outerRing: new THREE.MeshStandardMaterial({
        color: '#292929',
        metalness: 0.92,
        roughness: 0.24,
        envMapIntensity: 1.3,
      }),
      innerRing: new THREE.MeshStandardMaterial({
        color: '#d2042d',
        metalness: 0.84,
        roughness: 0.28,
        emissive: '#3a000d',
        emissiveIntensity: 0.2,
        envMapIntensity: 1.25,
      }),
      core: new THREE.MeshPhysicalMaterial({
        color: '#0a0a0a',
        metalness: 0.75,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.6,
      }),
    };
  }, [roughnessMap]);

  // Explicit GPU resource cleanup on unmount.
  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((geometry) => geometry.dispose());
      Object.values(materials).forEach((material) => material.dispose());
      if (roughnessMap) roughnessMap.dispose();
    };
  }, [geometries, materials, roughnessMap]);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const targetScale = introComplete ? (isMobile ? 0.88 : 1.0) : 0.84;

    if (reducedMotion) {
      root.scale.setScalar(isMobile ? 0.88 : 1.0);
      root.rotation.set(0.18, -0.35, 0.08);
      root.position.set(0, 0, 0);
      return;
    }

    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    const nextScale = THREE.MathUtils.damp(root.scale.x, targetScale, 4.2, dt);
    root.scale.setScalar(nextScale);

    // Gentle vertical float + scroll exit drift
    const scrollOffset = scrollProgressRef?.current || 0;
    const floatY = Math.sin(elapsed * 0.75) * 0.07;
    const targetY = floatY + scrollOffset * 0.45;
    root.position.y = THREE.MathUtils.damp(root.position.y, targetY, 4.5, dt);

    // Damped pointer response (desktop fine pointers only)
    const pointer = pointerRef?.current;
    const pointerX = !isMobile && pointer?.active ? pointer.x * 0.28 : 0;
    const pointerY = !isMobile && pointer?.active ? pointer.y * 0.2 : 0;

    const targetRotX = 0.16 - pointerY + scrollOffset * 0.35;
    const targetRotY = -0.3 + pointerX + scrollOffset * 0.65;

    root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetRotX, 3.6, dt);
    root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRotY, 3.6, dt);

    // Calm continuous sculptural rotation
    if (knotRef.current) {
      knotRef.current.rotation.y += dt * 0.18;
      knotRef.current.rotation.z = Math.sin(elapsed * 0.35) * 0.08;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= dt * 0.11;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.09;
      innerRingRef.current.rotation.y -= dt * 0.14;
    }
  });

  return (
    <group ref={rootRef} scale={isMobile ? 0.88 : 1.0}>
      <mesh
        ref={knotRef}
        geometry={geometries.knot}
        material={materials.knot}
      />

      <mesh
        ref={outerRingRef}
        geometry={geometries.outerRing}
        material={materials.outerRing}
        rotation={[Math.PI / 2.6, 0.38, 0]}
      />

      <mesh
        ref={innerRingRef}
        geometry={geometries.innerRing}
        material={materials.innerRing}
        rotation={[-Math.PI / 3.4, -0.5, 0.4]}
      />

      <mesh geometry={geometries.core} material={materials.core} />
    </group>
  );
}
