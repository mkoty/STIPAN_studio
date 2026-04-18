import { useEffect } from 'react';
import Lenis from 'lenis';

export function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let raf = 0;
    function tick(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    // Anchor links: intercept hash navigation and smooth-scroll via Lenis.
    function onClick(e: MouseEvent) {
      const target = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const id = target.getAttribute('href')!.slice(1);
      if (!id) return;
      const node = document.getElementById(id);
      if (!node) return;
      e.preventDefault();
      lenis.scrollTo(node, { offset: -80 });
      history.replaceState(null, '', `#${id}`);
    }
    document.addEventListener('click', onClick);

    // Honor initial hash on mount.
    if (location.hash) {
      const id = location.hash.slice(1);
      const node = document.getElementById(id);
      if (node) setTimeout(() => lenis.scrollTo(node, { offset: -80, immediate: true }), 50);
    }

    return () => {
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}
