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
 * Lazy-loading 3D boundary.
 * Guards Three.js / React Three Fiber canvases behind capability detection,
 * context-loss state, React.Suspense, and an error boundary.
 */
export function SceneBoundary({ children, fallback = null, forceFallback = false }) {
  const { graphics } = useMotion();

  if (forceFallback || !graphics.supported || graphics.tier === 'fallback') {
    return fallback;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </WebGLErrorBoundary>
  );
}
