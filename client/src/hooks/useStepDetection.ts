import { useState, useEffect, useCallback, useRef } from 'react';

interface StepDetectionOptions {
  onStep: () => void;
  sensitivity?: number;
}

export function useStepDetection({ onStep, sensitivity = 1.3 }: StepDetectionOptions) {
  const [isActive, setIsActive] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const lastStepTime = useRef(0);
  const lastAcceleration = useRef(0);

  const requestPermission = useCallback(async () => {
    if (typeof DeviceMotionEvent !== 'undefined' && 
        typeof (DeviceMotionEvent as any).requestPermission === 'function') {
      try {
        const response = await (DeviceMotionEvent as any).requestPermission();
        setHasPermission(response === 'granted');
        return response === 'granted';
      } catch (error) {
        console.error('Error requesting motion permission:', error);
        setHasPermission(false);
        return false;
      }
    } else {
      // Not iOS 13+, permission not required
      setHasPermission(true);
      return true;
    }
  }, []);

  const handleMotion = useCallback((event: DeviceMotionEvent) => {
    if (!isActive) return;

    const acceleration = event.accelerationIncludingGravity;
    if (!acceleration || acceleration.x === null || acceleration.y === null || acceleration.z === null) {
      return;
    }

    // Calculate total acceleration magnitude
    const totalAcceleration = Math.sqrt(
      Math.pow(acceleration.x, 2) + 
      Math.pow(acceleration.y, 2) + 
      Math.pow(acceleration.z, 2)
    );

    const currentTime = Date.now();
    const timeSinceLastStep = currentTime - lastStepTime.current;

    // Detect step: significant change in acceleration after minimum time interval
    const accelerationChange = Math.abs(totalAcceleration - lastAcceleration.current);
    
    if (accelerationChange > sensitivity && timeSinceLastStep > 250) {
      // Minimum 250ms between steps (max 4 steps per second)
      lastStepTime.current = currentTime;
      onStep();
    }

    lastAcceleration.current = totalAcceleration;
  }, [isActive, onStep, sensitivity]);

  useEffect(() => {
    if (!isActive || hasPermission === false) return;

    window.addEventListener('devicemotion', handleMotion);

    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, [isActive, hasPermission, handleMotion]);

  const startDetection = useCallback(async () => {
    const granted = await requestPermission();
    if (granted) {
      setIsActive(true);
    }
  }, [requestPermission]);

  const stopDetection = useCallback(() => {
    setIsActive(false);
  }, []);

  return {
    isActive,
    hasPermission,
    startDetection,
    stopDetection,
    requestPermission,
  };
}
