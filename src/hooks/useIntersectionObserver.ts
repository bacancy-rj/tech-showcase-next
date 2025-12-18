import React, { useEffect, useRef, useState } from 'react';

/**
 * Custom hook for Intersection Observer API
 * Use case: Infinite scroll, lazy loading, analytics
 * Demonstrates: refs, browser APIs, cleanup
 * 
 * @param options - IntersectionObserver options
 * @returns [ref, isIntersecting, entry]
 * 
 * @example
 * const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.5 });
 * 
 * return (
 *   <div ref={ref}>
 *     {isIntersecting ? 'Visible!' : 'Not visible'}
 *   </div>
 * );
 */
export function useIntersectionObserver(
  options: globalThis.IntersectionObserverInit = {}
): [React.RefObject<HTMLDivElement | null>, boolean, IntersectionObserverEntry | null] {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Create observer
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
      setEntry(entry);
    }, options);

    // Observe element
    observer.observe(element);

    // Cleanup - critical for preventing memory leaks
    return () => {
      observer.disconnect();
    };
  }, [options]);

  return [ref, isIntersecting, entry];
}
