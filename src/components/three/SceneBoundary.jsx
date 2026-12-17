import { Component, Suspense } from 'react';
import { useMotion } from '../../hooks/useMotion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

/**
 * Phase 02+ lazy-loading 3D boundary.
 * Guards Three.js / React Three Fiber canvases behind capability detection,
 * reduced-motion rules, React.Suspense, and an error boundary.
 * No heavy 3D scene is mounted in Phase 01.
 */
export function SceneBoundary({ children, fallback = null }) {
  const { graphics } = useMotion();

  if (!graphics.supported || graphics.tier === 'fallback') {
    return fallback;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </WebGLErrorBoundary>
  );
}
