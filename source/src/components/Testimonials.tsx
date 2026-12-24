import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ease, reduced } from '../hooks';
import { testimonials } from '../data';

const ADVANCE_MS = 6200;

/** What the managers who were actually there said. One quote reads large at a time,
 * picked from a short list of names rather than three identical boxes -- the same
 * pick-a-label-watch-the-content-change move the Story section already uses. The
 * thin rule under the active name fills over the dwell time, doubling as the only
 * progress indicator; hovering or focusing the panel holds it in place. */
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(true);
  const paused = useRef(false);

  useEffect(() => {
    if (!running || reduced()) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % testimonials.length), ADVANCE_MS);
    return () => clearTimeout(id);
  }, [active, running]);

  const pick = (i: number) => { setActive(i); setRunning(true); };

  const current = testimonials[active];

  return (
    <div
      className="wrap quotes-switch"
      onMouseEnter={() => { paused.current = true; setRunning(false); }}
      onMouseLeave={() => { paused.current = false; setRunning(true); }}
    >
      <div className="q-nav">
        {testimonials.map((t, i) => (
          <button key={t.name} className={i === active ? 'on' : ''} onClick={() => pick(i)}>
            <span className="q-name">{t.name}</span>
            <span className="small soft">{t.title}</span>
            <span className="q-bar">
              <span className={i === active && running ? 'q-fill run' : 'q-fill'} style={i === active && running ? { animationDuration: `${ADVANCE_MS}ms` } : undefined} />
            </span>
          </button>
        ))}
      </div>
      <div className="q-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease }}
          >
            <blockquote>&ldquo;{current.text}&rdquo;</blockquote>
            <a className="link q-source" href={current.link} target="_blank" rel="noreferrer">View on LinkedIn</a>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
