import { useCallback, useRef } from "react";

const PERSPECTIVE_PX = 1000;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const NEUTRAL_TRANSFORM = `perspective(${PERSPECTIVE_PX}px) rotateX(0deg) rotateY(0deg)`;

export const useTilt = (maxDegrees = 6) => {
  const elementRef = useRef(null);

  const handleMouseMove = useCallback(
    (event) => {
      const element = elementRef.current;
      if (!element || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
      const bounds = element.getBoundingClientRect();
      const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
      element.style.transform = `perspective(${PERSPECTIVE_PX}px) rotateX(${(-offsetY * maxDegrees * 2).toFixed(2)}deg) rotateY(${(offsetX * maxDegrees * 2).toFixed(2)}deg)`;
    },
    [maxDegrees],
  );

  const handleMouseLeave = useCallback(() => {
    if (elementRef.current) {
      elementRef.current.style.transform = NEUTRAL_TRANSFORM;
    }
  }, []);

  return { elementRef, handleMouseMove, handleMouseLeave };
};
