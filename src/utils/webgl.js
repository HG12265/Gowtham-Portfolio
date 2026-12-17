/**
 * WebGL capability & graceful fallback detection for future Phase 02+ 3D scenes.
 * Avoids throwing on headless, software-rendered, or restricted GPU contexts.
 */
export function detectWebGLSupport() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      supported: false,
      webgl2: false,
      renderer: 'unavailable',
      shouldEnable3D: false,
    };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl2 = canvas.getContext('webgl2', {
      powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: false,
    });
    const gl =
      gl2 ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');

    if (!gl) {
      return {
        supported: false,
        webgl2: false,
        renderer: 'none',
        shouldEnable3D: false,
      };
    }

    let renderer = 'unknown';
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || 'unknown';
    }

    const loseContext = gl.getExtension('WEBGL_lose_context');
    if (loseContext) {
      loseContext.loseContext();
    }

    const isLowPowerSoftware = /swiftshader|llvmpipe|software/i.test(renderer);

    return {
      supported: true,
      webgl2: Boolean(gl2),
      renderer,
      shouldEnable3D: !isLowPowerSoftware,
    };
  } catch {
    return {
      supported: false,
      webgl2: false,
      renderer: 'error',
      shouldEnable3D: false,
    };
  }
}

export function getGraphicsCapability(reducedMotion = false) {
  const webgl = detectWebGLSupport();
  return {
    ...webgl,
    tier: !webgl.supported
      ? 'fallback'
      : reducedMotion || !webgl.shouldEnable3D
        ? 'reduced'
        : 'full',
  };
}
