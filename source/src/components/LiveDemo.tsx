import { useEffect, useState } from 'react';

const HEALTH = 'https://billfold-production.up.railway.app/health';
const APP_URL = 'https://empathetic-flexibility-production-623d9fbf.up.railway.app';

type State = 'checking' | 'up' | 'down';

/** Quietly confirms the deployed app is actually reachable before inviting anyone
 * to click through to it, rather than showing a permanent status dot. No dot, no
 * polling badge -- a solid filled button (the site's one primary-action style) so
 * it reads as the main thing to do here, not an afterthought next to the GitHub
 * link. A ring expands out from it once, the moment it confirms the app is live. */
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
      className={`btn live-demo ${state}`}
      href={APP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Try the live, deployed Billfold app in a new tab"
    >
      {state === 'up' && <span className="live-ring" aria-hidden="true" />}
      <span className="live-demo-label">
        <span>Try it live</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M8 7h9v9" /></svg>
      </span>
    </a>
  );
}
