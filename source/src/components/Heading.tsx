import { motion } from 'motion/react';
import { ease } from '../hooks';

/** Section heading whose lines rise into place once. */
export default function Heading({ lines }: { lines: string[] }) {
  return (
    <motion.h2 initial="off" whileInView="on" viewport={{ once: true, amount: 0.7 }} transition={{ staggerChildren: 0.1 }}>
      {lines.map((l) => (
        <span className="mask" key={l}>
          <motion.span variants={{ off: { y: '115%' }, on: { y: 0 } }} transition={{ duration: 1.1, ease }}>{l}</motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
