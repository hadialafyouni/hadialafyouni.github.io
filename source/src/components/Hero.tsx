import { PointerEvent, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import photo from '../hadi-cut.webp';
import { ease, reduced } from '../hooks';

const statement = ['I connect systems', 'and keep their', 'data safe.'];

function Letters({ text, from }: { text: string; from: number }) {
  return (
    <span className="letters">
      {[...text].map((c, i) => (
        <motion.span key={i} initial={{ y: '120%' }} animate={{ y: 0 }} transition={{ delay: 0.55 + (from + i) * 0.045, duration: 1.2, ease }}>{c}</motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: root, offset: ['start start', 'end end'] });

  // The name parts like a curtain, the portrait dims, and the statement takes its place.
  const left = useTransform(p, [0, 0.55], ['0vw', '-110vw']);
  const right = useTransform(p, [0, 0.55], ['0vw', '110vw']);
  const scale = useTransform(p, [0, 1], [1, 1.16]);
  const dim = useTransform(p, [0.1, 0.55], [0, 0.74]);
  const info = useTransform(p, [0, 0.15], [1, 0]);
  const infoClick = useTransform(p, (v) => (v > 0.12 ? 'none' : 'auto'));

  // The studio light behind the portrait follows the pointer.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });
  const lx = useTransform(sx, (v) => 50 + v * 46);
  const ly = useTransform(sy, (v) => 38 + v * 26);
  const light = useMotionTemplate`radial-gradient(ellipse 46vmax 58vh at ${lx}% ${ly}%, #6b6b6b 0%, #2c2c2c 42%, #000 100%)`;
  const px = useTransform(sx, (v) => v * -22);
  const move = (e: PointerEvent) => {
    if (reduced() || e.pointerType !== 'mouse') return;
    mx.set(e.clientX / innerWidth - 0.5);
    my.set(e.clientY / innerHeight - 0.5);
  };

  return (
    <section className="hero" ref={root} onPointerMove={move}>
      <div className="scene">
        <motion.div className="light" style={{ background: light }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} />
        <motion.div className="portrait" style={{ scale, x: px }}>
          <motion.img
            src={photo}
            alt="Hadi Afyouni"
            initial={{ clipPath: 'inset(0 50% 0 50%)', scale: 1.18 }}
            animate={{ clipPath: 'inset(0 0% 0 0%)', scale: 1 }}
            transition={{ duration: 1.7, ease }}
          />
        </motion.div>
        <motion.div className="dim" style={{ opacity: dim }} />
        <h1 aria-label="Hadi Afyouni">
          <motion.span style={{ x: left }} aria-hidden="true"><Letters text="Hadi" from={0} /></motion.span>
          <motion.span style={{ x: right }} aria-hidden="true"><Letters text="Afyouni" from={4} /></motion.span>
        </h1>
        <p className="statement">
          {statement.map((l, i) => <Line key={l} text={l} p={p} i={i} />)}
        </p>
        <motion.div className="info" style={{ opacity: info, pointerEvents: infoClick }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}>
            <p>Technical consultant and full-stack developer in Abu Dhabi. Open to full-time roles.</p>
            <div>
              <a className="btn" href="#work">See my work</a>
              <a className="btn quiet" href="./HadiAfyouni_CV.pdf" download="Hadi Afyouni CV.pdf">Download CV</a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Line({ text, p, i }: { text: string; p: ReturnType<typeof useScroll>['scrollYProgress']; i: number }) {
  const y = useTransform(p, [0.38 + i * 0.08, 0.66 + i * 0.08], ['115%', '0%']);
  return <span className="mask"><motion.span style={{ y }}>{text}</motion.span></span>;
}
