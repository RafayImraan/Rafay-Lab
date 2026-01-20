'use client';

import { useState, useEffect, useMemo } from 'react';

interface DeviceCapabilities {
  isLowEnd: boolean;
  prefersReducedMotion: boolean;
  batteryLevel: number | null;
  connectionSpeed: 'slow' | 'fast' | 'unknown';
  gpuTier: number; // 0 = low, 1 = medium, 2 = high, 3 = ultra
}

interface MotionSettings {
  enableParticles: boolean;
  enableComplexAnimations: boolean;
  enable3DEffects: boolean;
  animationDuration: number;
  particleCount: number;
  enableAmbientSound: boolean;
  enableRealTimeEffects: boolean;
}

export function useMotionBudgeting(): {
  capabilities: DeviceCapabilities;
  settings: MotionSettings;
  updateCapabilities: () => void;
} {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>({
    isLowEnd: false,
    prefersReducedMotion: false,
    batteryLevel: null,
    connectionSpeed: 'unknown',
    gpuTier: 2, // Default to medium
  });

  const detectCapabilities = (): DeviceCapabilities => {
    const newCapabilities: DeviceCapabilities = {
      isLowEnd: false,
      prefersReducedMotion: false,
      batteryLevel: null,
      connectionSpeed: 'unknown',
      gpuTier: 2,
    };

    // Check for reduced motion preference
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      newCapabilities.prefersReducedMotion = mediaQuery.matches;
    }

    // Detect device capabilities
    if (typeof navigator !== 'undefined') {
      // Check hardware concurrency (CPU cores)
      const cores = navigator.hardwareConcurrency || 4;
      if (cores <= 2) {
        newCapabilities.isLowEnd = true;
      }

      // Check device memory (if available)
      // @ts-ignore - deviceMemory is not in all TypeScript definitions
      const deviceMemory = navigator.deviceMemory;
      if (deviceMemory && deviceMemory <= 4) {
        newCapabilities.isLowEnd = true;
      }

      // Check battery level
      if ('getBattery' in navigator) {
        // @ts-ignore - getBattery is not in all TypeScript definitions
        navigator.getBattery().then(battery => {
          setCapabilities(prev => ({ ...prev, batteryLevel: battery.level * 100 }));
        });
      }

      // Estimate connection speed
      if ('connection' in navigator) {
        // @ts-ignore - connection is not in all TypeScript definitions
        const connection = navigator.connection as any;
        if (connection) {
          const effectiveType = connection.effectiveType;
          if (effectiveType === 'slow-2g' || effectiveType === '2g') {
            newCapabilities.connectionSpeed = 'slow';
          } else {
            newCapabilities.connectionSpeed = 'fast';
          }
        }
      }

      // GPU detection (simplified)
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (gl) {
        // @ts-ignore
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        if (debugInfo) {
          // @ts-ignore
          const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
          const rendererString = renderer.toLowerCase();

          // Simple GPU tier detection
          if (rendererString.includes('intel') && rendererString.includes('hd graphics')) {
            newCapabilities.gpuTier = rendererString.includes('620') || rendererString.includes('630') ? 1 : 0;
          } else if (rendererString.includes('nvidia') || rendererString.includes('radeon') || rendererString.includes('geforce')) {
            newCapabilities.gpuTier = 3;
          } else if (rendererString.includes('mali') || rendererString.includes('adreno')) {
            newCapabilities.gpuTier = 1;
          }
        }
      }
    }

    return newCapabilities;
  };

  const settings = useMemo<MotionSettings>(() => {
    const { isLowEnd, prefersReducedMotion, batteryLevel, connectionSpeed, gpuTier } = capabilities;

    // Disable all advanced effects if user prefers reduced motion
    if (prefersReducedMotion) {
      return {
        enableParticles: false,
        enableComplexAnimations: false,
        enable3DEffects: false,
        animationDuration: 0.1,
        particleCount: 0,
        enableAmbientSound: false,
        enableRealTimeEffects: false,
      };
    }

    // Low battery = reduce effects
    const lowBattery = batteryLevel !== null && batteryLevel < 20;
    const slowConnection = connectionSpeed === 'slow';

    return {
      enableParticles: !isLowEnd && !lowBattery && gpuTier >= 2 && !slowConnection,
      enableComplexAnimations: !isLowEnd && !lowBattery,
      enable3DEffects: gpuTier >= 1 && !lowBattery,
      animationDuration: isLowEnd || lowBattery ? 0.3 : 0.5,
      particleCount: isLowEnd || lowBattery ? 500 : slowConnection ? 750 : 1000,
      enableAmbientSound: !isLowEnd && !lowBattery,
      enableRealTimeEffects: gpuTier >= 2 && !lowBattery && !slowConnection,
    };
  }, [capabilities]);

  const updateCapabilities = () => {
    setCapabilities(detectCapabilities());
  };

  useEffect(() => {
    updateCapabilities();

    // Update on visibility change (user returns to tab)
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        updateCapabilities();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Update battery level changes
    if ('getBattery' in navigator) {
      // @ts-ignore
      navigator.getBattery().then(battery => {
        const updateBattery = () => {
          setCapabilities(prev => ({ ...prev, batteryLevel: battery.level * 100 }));
        };

        battery.addEventListener('levelchange', updateBattery);
        return () => battery.removeEventListener('levelchange', updateBattery);
      });
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return {
    capabilities,
    settings,
    updateCapabilities,
  };
}
