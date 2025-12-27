import { useEffect, useRef, useState, useCallback } from "react";

interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export const useScrollAnimation = (options: ScrollAnimationOptions = {}) => {
  const { threshold = 0.1, rootMargin = "0px", triggerOnce = true } = options;
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            setHasAnimated(true);
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible: isVisible || hasAnimated };
};

// Hook for staggered children animations
export const useStaggerAnimation = (
  itemCount: number,
  options: ScrollAnimationOptions & { staggerDelay?: number } = {}
) => {
  const { staggerDelay = 0.1, ...scrollOptions } = options;
  const { ref, isVisible } = useScrollAnimation(scrollOptions);

  const getStaggerDelay = useCallback(
    (index: number) => ({
      transitionDelay: isVisible ? `${index * staggerDelay}s` : "0s",
    }),
    [isVisible, staggerDelay]
  );

  return { ref, isVisible, getStaggerDelay };
};

// Animation class helper
export const getAnimationClasses = (
  isVisible: boolean,
  animation: "fade-up" | "fade-down" | "fade-left" | "fade-right" | "scale" | "blur" = "fade-up"
): string => {
  const baseClasses = "transition-all duration-700 ease-out";
  
  const hiddenClasses: Record<string, string> = {
    "fade-up": "opacity-0 translate-y-8",
    "fade-down": "opacity-0 -translate-y-8",
    "fade-left": "opacity-0 translate-x-8",
    "fade-right": "opacity-0 -translate-x-8",
    "scale": "opacity-0 scale-95",
    "blur": "opacity-0 blur-sm",
  };

  const visibleClasses = "opacity-100 translate-y-0 translate-x-0 scale-100 blur-0";

  return `${baseClasses} ${isVisible ? visibleClasses : hiddenClasses[animation]}`;
};
