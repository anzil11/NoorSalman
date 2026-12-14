import { useEffect, useRef } from 'react';
import { initPageScrollAnimations, ScrollTrigger } from '../animations/gsapAnimations';

export function useScrollAnimation(dependencyKey?: string) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    const ctx = initPageScrollAnimations(el);
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [dependencyKey]);

  return scopeRef;
}
