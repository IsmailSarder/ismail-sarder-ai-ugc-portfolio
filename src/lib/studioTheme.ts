import React, { useState, useRef, useEffect, useCallback } from 'react';

export interface Tilt3DState {
  ref: React.RefObject<HTMLDivElement | null>;
  isHovered: boolean;
  glare: { x: number; y: number; opacity: number };
  tiltStyle: React.CSSProperties;
  handlers: {
    onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
  };
}

/**
 * Smooth hardware-accelerated 3D tilt hover hook for cards.
 * Automatically disables on touch devices and prefers-reduced-motion.
 */
export function useTilt3D(maxTilt = 8, scale = 1.02): Tilt3DState {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [glare, setGlare] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });
  const [isHovered, setIsHovered] = useState(false);
  const [disabled, setDisabled] = useState(true);

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setDisabled(isTouch || mediaQuery.matches);

    const onChange = (e: MediaQueryListEvent) => {
      setDisabled(isTouch || e.matches);
    };
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (disabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((mouseY - centerY) / centerY) * -maxTilt;
      const rotateY = ((mouseX - centerX) / centerX) * maxTilt;
      setTilt({ x: rotateX, y: rotateY });
      setGlare({
        x: (mouseX / rect.width) * 100,
        y: (mouseY / rect.height) * 100,
        opacity: 0.75,
      });
    },
    [disabled, maxTilt]
  );

  const onMouseEnter = useCallback(() => {
    if (!disabled) setIsHovered(true);
  }, [disabled]);

  const onMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  }, []);

  const tiltStyle: React.CSSProperties = !disabled
    ? {
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${
          isHovered ? scale : 1
        }, ${isHovered ? scale : 1}, 1)`,
        transformStyle: 'preserve-3d',
        transition: isHovered
          ? 'transform 0.08s ease-out, box-shadow 0.25s ease-out, border-color 0.25s ease-out'
          : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s ease-out, border-color 0.3s ease-out',
      }
    : {};

  return {
    ref,
    isHovered,
    glare,
    tiltStyle,
    handlers: {
      onMouseMove,
      onMouseEnter,
      onMouseLeave,
    },
  };
}
