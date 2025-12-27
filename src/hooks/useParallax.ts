import { useState, useEffect, useCallback } from "react";

interface ParallaxValues {
  scrollY: number;
  scrollProgress: number;
}

export const useParallax = (containerHeight: number = 1000): ParallaxValues => {
  const [values, setValues] = useState<ParallaxValues>({
    scrollY: 0,
    scrollProgress: 0,
  });

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const scrollProgress = Math.min(scrollY / containerHeight, 1);
    
    setValues({
      scrollY,
      scrollProgress,
    });
  }, [containerHeight]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  return values;
};

// Helper to calculate parallax transform
export const getParallaxTransform = (
  scrollY: number,
  speed: number = 0.5,
  direction: "up" | "down" = "up"
): string => {
  const movement = scrollY * speed * (direction === "up" ? -1 : 1);
  return `translateY(${movement}px)`;
};

// Helper to calculate parallax opacity
export const getParallaxOpacity = (
  scrollProgress: number,
  fadeStart: number = 0,
  fadeEnd: number = 1
): number => {
  if (scrollProgress < fadeStart) return 1;
  if (scrollProgress > fadeEnd) return 0;
  return 1 - (scrollProgress - fadeStart) / (fadeEnd - fadeStart);
};

// Helper for scale effect
export const getParallaxScale = (
  scrollProgress: number,
  minScale: number = 0.8,
  maxScale: number = 1
): number => {
  return maxScale - (scrollProgress * (maxScale - minScale));
};
