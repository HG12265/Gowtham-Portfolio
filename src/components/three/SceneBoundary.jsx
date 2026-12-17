import { Component, Suspense, useState } from 'react';
import { useMotion } from '../../hooks/useMotion';
import { getGraphicsCapability } from '../../utils/webgl';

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
 * Lazy-loading 3D boundary (used only for dev-only 3D reference previews).
 * Evaluates WebGL capability lazily when mounted rather than on public homepage load.
 */
export function SceneBoundary({ children, fallback = null, forceFallback = false }) {
  const { reducedMotion } = useMotion();
  const [graphics] = useState(() => getGraphicsCapability(reducedMotion));

  if (forceFallback || !graphics.supported || graphics.tier === 'fallback') {
    return fallback;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </WebGLErrorBoundary>
  );
}
