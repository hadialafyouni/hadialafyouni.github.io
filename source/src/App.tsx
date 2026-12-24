import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig, motion, useMotionValueEvent, useScroll } from 'motion/react';
import Hero from './components/Hero';
import Heading from './components/Heading';
import MockServer from './components/MockServer';
import PasteCheck from './components/PasteCheck';
import Games from './components/Games';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import SocialDock from './components/SocialDock';
import StatusStrip from './components/StatusStrip';
import Contact from './components/Contact';
import { GithubIcon, LinkedinIcon } from './components/Icons';
import { certificates, github, history, linkedin, skills } from './data';
import { ease, reduced, scroller } from './hooks';

const Rule = () => (
  <motion.i className="rule" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} />
);

export default function App() {
  const { scrollY } = useScroll();
  const [away, setAway] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => {
    const was = scrollY.getPrevious() ?? 0;
    if (Math.abs(v - was) > 2) setAway(v > was && v > 120);
  });

  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 });
    scroller.current = lenis;
    return () => { scroller.current = null; lenis.destroy(); };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <header className={`nav ${away ? 'away' : ''}`}>
        <a href="#top">Hadi Afyouni</a>
        <nav>
          <a href="#work">Work</a>
          <a href="#side">Projects</a>
          <a href="#games">Games</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <Hero />

        <section id="work" className="flush">
          <div className="wrap">
            <Heading lines={['Two projects', 'built at Callsign']} />
            <p className="soft lead">Callsign is a UK digital identity and fraud prevention company. I worked there from September to November 2026.</p>
          </div>
          <MockServer />
          <div className="wrap duo">
            <div>
              <h3>Copy-paste credential detection</h3>
              <p className="soft">Real customers type their password. Fraudsters often paste a stolen one. I built a proof of concept that spots the difference while it happens.</p>
              <p className="soft">It connects the Callsign Web SDK to a custom login page through a Node.js proxy, and reads keystroke, clipboard and device signals to allow or reject the login.</p>
            </div>
            <PasteCheck />
          </div>
          <div className="wrap">
            <Heading lines={['What they said']} />
          </div>
          <Testimonials />
        </section>

        <section id="side">
          <div className="wrap">
            <Heading lines={['Personal projects']} />
            <p className="soft lead">Built and shipped outside work, solo and with a friend.</p>
          </div>
          <Projects />
        </section>

        <section id="games">
          <div className="wrap">
            <Heading lines={['Three small games']} />
            <Games />
          </div>
        </section>

        <section id="background">
          <div className="wrap">
            <Heading lines={['Background']} />
            <ol className="history">
              {history.map((h) => (
                <li key={h.title}>
                  <Rule />
                  <span className="soft">{h.when}</span>
                  <h3>{h.title}<small>{h.org}</small></h3>
                  <p className="soft">{h.text}</p>
                </li>
              ))}
            </ol>
            <div className="facts">
              <div>
                <h3>Skills</h3>
                <dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="soft">{v}</dd></div>)}</dl>
              </div>
              <div>
                <h3>Certificates</h3>
                <dl>{certificates.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="soft">{v}</dd></div>)}</dl>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <footer className="wrap soft small foot">
        <span>© 2026 Hadi Afyouni. Built with React and TypeScript.</span>
        <StatusStrip />
        <span className="foot-links">
          <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
        </span>
      </footer>
      <SocialDock />
    </MotionConfig>
  );
}
