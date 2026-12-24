import { motion } from 'motion/react';
import { ease } from '../hooks';
import { testimonials } from '../data';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.9, ease },
};

/** What the managers who were actually there said, linked back to their own LinkedIn posts. */
export default function Testimonials() {
  return (
    <div className="wrap quotes">
      {testimonials.map((t, i) => (
        <motion.figure className="quote" key={t.name} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
          <blockquote>&ldquo;{t.text}&rdquo;</blockquote>
          <figcaption>
            <a className="link" href={t.link} target="_blank" rel="noreferrer">{t.name}</a>
            <span className="soft">{t.title}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
