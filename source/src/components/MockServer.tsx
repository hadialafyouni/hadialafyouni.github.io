import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { ease, scrollToY, useScramble } from '../hooks';

const steps = [
  { name: 'Catch', text: 'Consultants create their own mock endpoints and watch each request arrive live.', status: 'Received' },
  { name: 'Check', text: 'Their JavaScript validation scripts run on every payload and block the bad ones.', status: 'Valid' },
  { name: 'Redact', text: 'Passwords, API keys and tokens are stripped out of the logs.', status: 'Redacted' },
  { name: 'Encrypt', text: 'Stored data is encrypted with AES-256-GCM, with the keys held in HashiCorp Vault.', status: 'Encrypted' },
];

const rows = [
  { key: 'user', value: 'demo_user', cipher: '9f2ac41be' },
  { key: 'password', value: 'blue-horse', secret: true, cipher: 'e07b5d12fa' },
  { key: 'api_key', value: 'demo_51f0c', secret: true, cipher: '3cc8a6e491' },
  { key: 'country', value: 'AE', cipher: 'b4' },
];

function Row({ row, step, i }: { row: (typeof rows)[number]; step: number; i: number }) {
  const value = step === 3 ? row.cipher : step === 2 && row.secret ? '•'.repeat(row.value.length) : row.value;
  const text = useScramble(value, i * 70);
  const hidden = step >= 2 && (row.secret || step === 3);
  return (
    <div className="row">
      <span>{row.key}</span>
      <b className={hidden ? 'hidden' : ''}>{text}</b>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <motion.path d="M2 8.5 6.2 12.5 14 4" initial={false} animate={{ pathLength: step >= 1 ? 1 : 0, opacity: step >= 1 ? 1 : 0 }} transition={{ duration: 0.45, delay: step === 1 ? 0.25 + i * 0.13 : 0 }} />
      </svg>
    </div>
  );
}

/** One request, followed through the four things the platform does to it. Scrolling moves it along. */
export default function MockServer() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(Math.min(3, Math.max(0, Math.floor(v * 4)))));

  const turn = useTransform(scrollYProgress, [0, 1], [-20, 12]);
  const pitch = useTransform(scrollYProgress, [0, 1], [9, -4]);

  const go = (i: number) => {
    const el = root.current!;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollToY(top + (el.offsetHeight - innerHeight) * ((i + 0.5) / 4));
  };

  return (
    <div className="story" ref={root}>
      <div className="pin wrap">
        <div className="story-text">
          <h3>Internal mock server platform</h3>
          <p className="soft">The team ran their API testing through Beeceptor, a paid third-party tool, and kept hitting limits it couldn't get past. I built them a replacement suited to what they actually needed, and they dropped the subscription.</p>
          <ol>
            {steps.map((s, i) => (
              <li key={s.name} className={i === step ? 'on' : ''}>
                <button onClick={() => go(i)} aria-current={i === step ? 'step' : undefined}>{s.name}</button>
                <motion.div initial={false} animate={{ height: i === step ? 'auto' : 0, opacity: i === step ? 1 : 0 }} transition={{ duration: 0.6, ease }}>
                  <p>{s.text}</p>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
        <div className="story-stage" aria-hidden="true">
          <motion.div className="tilt" style={{ rotateY: turn, rotateX: pitch }}>
          <motion.div className="request rejected" initial={false} animate={step >= 1 ? { x: '34%', y: '-24%', rotate: 9, opacity: 0 } : { x: 0, y: -26, rotate: 0, opacity: 1 }} transition={{ duration: 1, ease }}>
            <header><span>POST /v1/sessions</span><em className={step >= 1 ? 'no' : ''}>{step >= 1 ? 'Blocked' : 'Received'}</em></header>
          </motion.div>
          <motion.div className="request" initial={false} animate={{ y: step === 0 ? 14 : 0 }} transition={{ duration: 0.9, ease }}>
            <header><span>POST /v1/sessions</span><em className={step >= 1 ? 'ok' : ''}>{steps[step].status}</em></header>
            {rows.map((r, i) => <Row key={r.key} row={r} step={step} i={i} />)}
          </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
