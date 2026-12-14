import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { initScrollProgressBar, ScrollTrigger } from '../../animations/gsapAnimations';

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const cleanup = initScrollProgressBar(bar);
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshId);
      cleanup();
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[#D93325]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
