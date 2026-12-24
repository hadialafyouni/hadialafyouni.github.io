import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ease } from '../hooks';

type Mark = { id: number; gap: number; size: number; pasted: boolean };

/** A small local version of the idea behind the paste detection project. Nothing is stored or sent. */
export default function PasteCheck() {
  const [value, setValue] = useState('');
  const [marks, setMarks] = useState<Mark[]>([]);
  const last = useRef(0);
  const id = useRef(0);

  const add = (size: number, pasted: boolean) => {
    const now = performance.now();
    const gap = last.current ? Math.min(34, 4 + (now - last.current) / 18) : 0;
    last.current = now;
    setMarks((m) => [...m, { id: ++id.current, gap, size, pasted }].slice(-40));
  };
  const reset = () => { setValue(''); setMarks([]); last.current = 0; };
  const paste = () => {
    const sample = 'blue-horse-battery';
    setValue(sample);
    last.current = 0;
    setMarks([]);
    requestAnimationFrame(() => add(sample.length, true));
  };

  const pasted = marks.some((m) => m.pasted);
  const state = pasted ? 'no' : value ? 'ok' : '';
  const verdict = pasted ? 'Rejected' : value ? 'Allowed' : 'Type something';
  const reason = pasted
    ? 'The whole password arrived at once, so it was pasted.'
    : value ? 'It arrived key by key, with a human rhythm.' : 'Then try pasting it instead, and watch the difference.';

  return (
    <div className="paste">
      <label htmlFor="demo">Made-up password</label>
      <input
        id="demo" type="text" value={value} autoComplete="off" spellCheck={false} maxLength={40}
        onChange={(e) => {
          const next = e.target.value;
          const kind = (e.nativeEvent as InputEvent).inputType ?? '';
          const grew = next.length - value.length;
          if (!next) { reset(); return; }
          setValue(next);
          if (/Paste|Drop|Replacement/.test(kind)) add(Math.max(grew, 1), true);
          else if (grew > 0) add(1, false);
        }}
      />
      <div className="marks" aria-hidden="true">
        {marks.map((m) => (
          <motion.i
            key={m.id}
            className={m.pasted ? 'no' : ''}
            style={{ marginLeft: m.gap, width: m.pasted ? m.size * 13 : 3 }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.4, ease }}
          />
        ))}
      </div>
      <div className="verdict" role="status">
        <span className="mask"><motion.strong key={verdict} className={state} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.7, ease }}>{verdict}</motion.strong></span>
        <p>{reason}</p>
      </div>
      <div className="paste-actions">
        <button className="btn quiet" type="button" onClick={paste}>Paste one for me</button>
        {value && <button className="link" type="button" onClick={reset}>Clear</button>}
      </div>
      <p className="soft small">A simplified version that runs only in your browser.</p>
    </div>
  );
}
