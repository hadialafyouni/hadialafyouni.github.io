import { useEffect, useState } from 'react';

const HEALTH = 'https://billfold-production.up.railway.app/health';
const APP_URL = 'https://empathetic-flexibility-production-623d9fbf.up.railway.app';

type State = 'checking' | 'up' | 'down';

/** Quietly confirms the deployed app is actually reachable before inviting anyone
 * to click through to it, rather than showing a permanent status dot. No dot, no
 * polling badge -- just a button that only claims to be live once it has checked. */
export default function LiveDemo() {
  const [state, setState] = useState<State>('checking');

  useEffect(() => {
    let cancelled = false;
    fetch(HEALTH, { cache: 'no-store' })
      .then((res) => res.json().catch(() => null))
      .then((body) => { if (!cancelled) setState(body?.ok ? 'up' : 'down'); })
      .catch(() => { if (!cancelled) setState('down'); });
    return () => { cancelled = true; };
  }, []);

  if (state === 'down') return null;

  return (
    <a
      className={`live-demo ${state}`}
      href={APP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Open the live, deployed Billfold app in a new tab"
    >
      <span className="live-demo-label">
        <span>Open live demo</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M8 7h9v9" /></svg>
      </span>
    </a>
  );
}
