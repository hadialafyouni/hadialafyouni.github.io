import { useEffect, useState } from 'react';

const ENDPOINT = 'https://billfold-production.up.railway.app/health';

type State = 'checking' | 'up' | 'down';

export default function StatusStrip() {
  const [state, setState] = useState<State>('checking');
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function ping() {
      const started = performance.now();
      try {
        const res = await fetch(ENDPOINT, { cache: 'no-store' });
        const body = await res.json().catch(() => null);
        const elapsed = Math.round(performance.now() - started);
        if (cancelled) return;
        setMs(elapsed);
        setState(res.ok && body?.ok ? 'up' : 'down');
      } catch {
        if (cancelled) return;
        setMs(null);
        setState('down');
      }
    }

    ping();
    const id = setInterval(ping, 45_000);
    return () => { cancelled = true; clearInterval(id); };
  }, []);

  const label = state === 'checking' ? 'pinging Billfold…' : state === 'up' ? 'Billfold API is live' : 'Billfold API unreachable';

  return (
    <a className="status-strip" href="https://github.com/hadialafyouni/billfold" target="_blank" rel="noreferrer" aria-label={`${label}${ms !== null ? `, ${ms} milliseconds` : ''}`}>
      <i className={`dot ${state}`} />
      <span>{label}</span>
      {ms !== null && <span className="soft status-ms">{ms}ms</span>}
    </a>
  );
}
