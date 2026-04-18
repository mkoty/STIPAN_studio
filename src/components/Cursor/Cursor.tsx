import { useEffect, useRef, useState } from 'react';
import styles from './Cursor.module.css';

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    let raf = 0;
    let x = 0, y = 0, tx = 0, ty = 0;
    function move(e: PointerEvent) { tx = e.clientX; ty = e.clientY; }
    function tick() {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    }
    function over(e: PointerEvent) {
      const t = e.target as HTMLElement;
      setHovering(!!t.closest('a, button, [data-cursor="hover"]'));
    }
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  return <div ref={dotRef} className={`${styles.dot} ${hovering ? styles.hover : ''}`} aria-hidden="true" />;
}
