import { motion } from 'motion/react';
import { ease } from '../hooks';
import LiveDemo from './LiveDemo';
import billfoldShot from '../assets/billfold-dashboard.webp';
import iipShot from '../assets/iip-overview.webp';
import blueCircleShot from '../assets/blue-circle-app.webp';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.9, ease },
};

/** Personal projects, each with a real screenshot where one exists and a link to the code. */
export default function Projects() {
  return (
    <>
      <div className="wrap duo project">
        <motion.a className="shot" href="https://github.com/hadialafyouni/billfold" target="_blank" rel="noreferrer" {...fadeUp}>
          <img src={billfoldShot} alt="Billfold dashboard showing invoice totals and recent client activity" loading="lazy" />
        </motion.a>
        <div>
          <h3>Billfold<small>Solo build</small></h3>
          <p className="soft">A multi-tenant SaaS invoicing and CRM platform, built from the ground up. Every business that signs up gets its own isolated workspace, with tenant-scoped authentication, invoice management with PDF generation, subscription billing on Stripe, and role-based permissions.</p>
          <p className="soft">The part I cared most about getting right was the tenant isolation itself. Every database query is scoped to the tenant from the authenticated JWT, never from a URL or request body, so one tenant can't read, list or even detect another's data. Backed by automated tests and CI, and runs on Stripe in test mode.</p>
          <a className="link" href="https://github.com/hadialafyouni/billfold" target="_blank" rel="noreferrer">View the code on GitHub</a>
          <LiveDemo />
        </div>
      </div>

      <div className="wrap duo project">
        <motion.a
          className="shot"
          href="https://github.com/hadialafyouni/integration-intelligence"
          target="_blank"
          rel="noreferrer"
          {...fadeUp}
        >
          <img src={iipShot} alt="Command center dashboard showing live risk events, an animated world map and open incidents" loading="lazy" />
        </motion.a>
        <div>
          <h3>Integration Intelligence Platform<small>With <a className="link" href="https://github.com/ThouTarnished" target="_blank" rel="noreferrer">Fuad Akeela</a></small></h3>
          <p className="soft">A fraud and identity-risk detection system for NovaBank, a fictional bank. It scores every sign-in, payment and admin action, groups suspicious activity into incidents, and shows it all live, with an AI analyst you can question in plain English.</p>
          <p className="soft">I came up with the concept and built the first working version myself: a FastAPI service behind an API key, an explainable rule-based risk engine, and a Simulation Center that replays attacks. The AI analyst only ever explains what the risk engine had already decided, it doesn't make the call itself.</p>
          <p className="soft">For the second version I rebuilt the risk engine with 11 weighted signals mapped to MITRE ATT&CK, added real geo-velocity checks for impossible travel, redesigned the dashboard with an animated world threat map and a what-if Risk Lab, and got the AI analyst from 2 correct answers out of 20 test questions up to all 20.</p>
          <a className="link" href="https://github.com/hadialafyouni/integration-intelligence" target="_blank" rel="noreferrer">View the code on GitHub</a>
        </div>
      </div>

      <div className="wrap duo project">
        <motion.a className="shot" href="https://github.com/hadialafyouni/Blue-Circle" target="_blank" rel="noreferrer" {...fadeUp}>
          <img src={blueCircleShot} alt="Blue Circle screens for matching support communities, an AI parenting chat assistant, and a support group" loading="lazy" />
        </motion.a>
        <div>
          <h3>Blue Circle<small>Graduation project lead, Al Ain University</small></h3>
          <p className="soft">A Flutter app for parents and caregivers of children with autism spectrum disorder. It uses Google Maps to surface nearby sensory-friendly places and safe spaces, lets parents share safety notes and recommendations in community groups, and has an AI assistant that answers questions about routines, behavior and sensory needs using each child's saved profile.</p>
          <p className="soft">I led it from concept to a tested build as my graduation project.</p>
          <a className="link" href="https://github.com/hadialafyouni/Blue-Circle" target="_blank" rel="noreferrer">View the code on GitHub</a>
        </div>
      </div>
    </>
  );
}
