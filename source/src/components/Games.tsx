import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ease } from '../hooks';
import { games } from '../data';

const cell = (i: number) => [50 + (i % 3) * 50, 50 + Math.floor(i / 3) * 50];
const moves: [string, number][] = [['x', 4], ['o', 0], ['x', 8], ['o', 2], ['x', 1], ['o', 7], ['x', 3], ['o', 5], ['x', 6]];

function TicTacToe({ t }: { t: number }) {
  const shown = t % 12;
  return (
    <svg viewBox="0 0 200 200">
      <path className="faint" d="M75 28v144M125 28v144M28 75h144M28 125h144" />
      {moves.map(([m, at], i) => {
        const [x, y] = cell(at);
        const on = { pathLength: i < shown ? 1 : 0, opacity: i < shown ? 1 : 0 };
        return m === 'x'
          ? <motion.path key={i} d={`M${x - 11} ${y - 11}l22 22M${x + 11} ${y - 11}l-22 22`} initial={false} animate={on} transition={{ duration: 0.4 }} />
          : <motion.circle key={i} cx={x} cy={y} r={12} initial={false} animate={on} transition={{ duration: 0.4 }} />;
      })}
    </svg>
  );
}

// Looking for 67: the range halves around each guess.
const search = [[1, 100, 50], [51, 100, 75], [51, 74, 62], [63, 74, 68], [63, 67, 65], [66, 67, 66], [67, 67, 67]];

function BinarySearch({ t }: { t: number }) {
  const [lo, hi, guess] = search[Math.min(t % 9, 6)];
  const x = (n: number) => 20 + ((n - 1) / 99) * 160;
  return (
    <svg viewBox="0 0 200 200">
      <text x="100" y="112" textAnchor="middle">{guess}</text>
      <path className="faint" d="M20 150h160" />
      <motion.rect y={147} height={6} initial={false} animate={{ x: x(lo), width: Math.max(6, x(hi) - x(lo)) }} transition={{ duration: 0.7, ease }} />
    </svg>
  );
}

const faces = ['M-9 -9h18v18h-18z', 'M0 -11 11 9h-22z', 'M-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0'];
const deck = [0, 1, 2, 2, 0, 1];
const flips = [[], [0], [0, 4], [0, 4, 1], [0, 4, 1, 5], [0, 4, 1, 5, 2], [0, 4, 1, 5, 2, 3], [0, 4, 1, 5, 2, 3], []];

function Memory({ t }: { t: number }) {
  const open = flips[t % flips.length];
  return (
    <svg viewBox="0 0 200 200">
      {deck.map((f, i) => {
        const x = 50 + (i % 3) * 50, y = 68 + Math.floor(i / 3) * 64, up = open.includes(i);
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect className={up ? 'outline' : 'back'} x={-20} y={-27} width={40} height={54} rx={4} />
            <motion.path d={faces[f]} initial={false} animate={{ scale: up ? 1 : 0 }} transition={{ duration: 0.45, ease }} />
          </g>
        );
      })}
    </svg>
  );
}

const art = [TicTacToe, BinarySearch, Memory];

export default function Games() {
  const root = useRef<HTMLUListElement>(null);
  const seen = useInView(root, { amount: 0.3 });
  const [t, setT] = useState(3);
  useEffect(() => {
    if (!seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setT((n) => n + 1), 950);
    return () => clearInterval(timer);
  }, [seen]);

  return (
    <ul className="games" ref={root}>
      {games.map((g, i) => {
        const Art = art[i];
        return (
          <li key={g.name}>
            <a href={g.link} target="_blank" rel="noreferrer">
              <div className="art" aria-hidden="true"><Art t={t} /></div>
              <h3>{g.name}</h3>
              <p className="soft">{g.text}</p>
              <span className="link">Play it</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
