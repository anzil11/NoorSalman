import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initPageScrollAnimations(container: HTMLElement): gsap.Context {
  return gsap.context(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const isMobile = window.innerWidth < 768;

    // Subtle scrub parallax on desktop media frames (section/card reveals handled by Framer Motion)
    if (!isMobile) {
      const parallaxEls = gsap.utils.toArray<HTMLElement>('.gsap-parallax', container);
      parallaxEls.forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }
  }, container);
}

export function initScrollProgressBar(barElement: HTMLElement): () => void {
  if (prefersReducedMotion()) {
    barElement.style.transform = 'scaleX(0)';
    return () => {};
  }

  const ctx = gsap.context(() => {
    gsap.fromTo(
      barElement,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      }
    );
  });

  return () => ctx.revert();
}

export { gsap, ScrollTrigger };
