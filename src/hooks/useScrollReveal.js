import { useEffect, useRef, useState } from 'react';

/**
 * Observes when an element enters or leaves the viewport so animations
 * play smoothly both when scrolling down and when scrolling back up,
 * while respecting reduced-motion preferences.
 */
export function useScrollReveal({
  threshold = 0.02,
  rootMargin = '-12px 0px -12px 0px',
  immediate = false,
} = {}) {
  const elementRef = useRef(null);
  const prefersReduced =
    typeof window !== 'undefined' &&
    (Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) ||
      !('IntersectionObserver' in window));

  const [isVisible, setIsVisible] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced) return undefined;

    const node = elementRef.current;
    if (!node) return undefined;

    let frame1;
    let frame2;

    if (immediate) {
      frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          const rect = node.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            setIsVisible(true);
          }
        });
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      if (frame1) window.cancelAnimationFrame(frame1);
      if (frame2) window.cancelAnimationFrame(frame2);
      observer.disconnect();
    };
  }, [immediate, prefersReduced, rootMargin, threshold]);

  return { ref: elementRef, isVisible };
}
