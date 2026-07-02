import { useState, useEffect } from 'react';

/**
 * Detects device performance tier for progressive enhancement.
 * Tier 1: High-end — full 3D + particles + effects
 * Tier 2: Mid-range — simplified 3D, fewer particles
 * Tier 3: Low-end — no WebGL, elegant static fallback
 */
export function useDeviceTier() {
  const [tier, setTier] = useState(1); // Default to high-end until detected

  useEffect(() => {
    let detectedTier = 1;

    // Check connection speed
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const slowConnection = connection && (
      connection.effectiveType === 'slow-2g' ||
      connection.effectiveType === '2g' ||
      connection.saveData === true
    );

    // Check CPU cores
    const cores = navigator.hardwareConcurrency || 4;

    // Check if WebGL is available and get renderer info
    let webglTier = 1;
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) {
        webglTier = 3;
      } else {
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        if (debugInfo) {
          const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL).toLowerCase();
          // Detect integrated/mobile GPUs as tier 2
          if (renderer.includes('intel') || renderer.includes('mali') || renderer.includes('adreno')) {
            webglTier = 2;
          }
        }
      }
    } catch {
      webglTier = 3;
    }

    // Check if mobile
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const isTablet = /(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(navigator.userAgent);

    if (slowConnection || webglTier === 3) {
      detectedTier = 3;
    } else if (isMobile || cores <= 4 || webglTier === 2) {
      detectedTier = isTablet ? 2 : 2;
    } else {
      detectedTier = 1;
    }

    setTier(detectedTier);
  }, []);

  return {
    tier,
    isHighEnd: tier === 1,
    isMidRange: tier === 2,
    isLowEnd: tier === 3,
    showWebGL: tier <= 2,
    showParticles: tier === 1,
    showPostProcessing: tier === 1,
  };
}
