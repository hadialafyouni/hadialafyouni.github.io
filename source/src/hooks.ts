import { useEffect, useState } from 'react';
import type Lenis from 'lenis';

/** The page's smooth scroller, when motion is allowed. */
export const scroller: { current: Lenis | null } = { current: null };
export const scrollToY = (y: number) => (scroller.current ? scroller.current.scrollTo(y, { duration: 1.2 }) : scrollTo(0, y));

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const ease = [0.16, 1, 0.3, 1] as const;

const glyphs = 'abcdef0123456789';

/** Returns text that shuffles through random characters before settling on its new value. */
export function useScramble(target: string, delay = 0) {
  const [text, setText] = useState(target);
  useEffect(() => {
    if (reduced()) { setText(target); return; }
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / 650));
      if (now >= start) {
        const settled = Math.floor(p * target.length);
        setText([...target].map((c, i) => (i < settled ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join(''));
      }
      if (p < 1) raf = requestAnimationFrame(tick);
      else setText(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, delay]);
  return text;
}
