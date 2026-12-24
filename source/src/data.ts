export const email = 'hadialafyouni@gmail.com';
export const phone = '+971 56 384 4101';
export const linkedin = 'https://www.linkedin.com/in/hadi-afyouni123';
export const github = 'https://github.com/hadialafyouni';

export const testimonials = [
  {
    name: 'Abdul Muhaimin',
    title: 'Head of Technical Consulting, Callsign',
    text: 'We were privileged to have you join our team! You embraced the challenge of learning completely new things and excelled at every opportunity that was in front of you. You certainly made a significant contribution to our latest project.',
    link: 'https://www.linkedin.com/in/hadi-afyouni123',
  },
  {
    name: 'Humayun Awan',
    title: 'Professional Services, Callsign',
    text: 'Congratulations, and thank you so much for your contributions and the work you have delivered in a short time. I hope this will help you in your future endeavors.',
    link: 'https://www.linkedin.com/in/humayunawan/',
  },
  {
    name: 'Anas Akhtar',
    title: 'Sr. Technical Consultant, Callsign',
    text: 'Congratulations on completing your internship. It was a pleasure working with you. You showed real growth in both your technical skills and the way you present your work.',
    link: 'https://www.linkedin.com/in/anas-akhtar-6b302999/',
  },
] as const;

export const games = [
  { name: 'Tic-Tac-Toe', text: 'It reads every possible game before it moves. The best you can get is a draw.', link: 'https://hadialafyouni.github.io/unbeatable-tic-tac-toe/' },
  { name: 'Binary Search', text: 'Think of a number from 1 to 100. It finds it in seven guesses or fewer.', link: 'https://hadialafyouni.github.io/binary-search-ai/' },
  { name: 'Memory Match', text: 'Flip the cards, find the pairs and beat your own best score.', link: 'https://hadialafyouni.github.io/Memory-Match/' },
] as const;

export const skills: [string, string][] = [
  ['Languages', 'JavaScript, TypeScript, Java, SQL, Dart, HTML, CSS'],
  ['Build', 'Node.js, Express, React, Flutter, MySQL, React Testing Library'],
  ['Integration', 'REST, OpenAPI and Swagger, webhooks, state machines, SDKs, JOLT, OAuth 2.0, Postman'],
  ['Security', 'HashiCorp Vault, role-based access, PII redaction, XSS and injection prevention, SOC 2 alignment'],
  ['Delivery', 'Docker and Compose, GitLab CI/CD, JFrog Artifactory, VPN and WAF allowlisting, cloudflared, ngrok, SSH'],
  ['Fraud and identity', 'Fraud detection and orchestration, USSD, SIM-swap signals'],
  ['AI and data', 'OpenAI API, prompt engineering, recommendation systems, data mining, Weka'],
];

export const history = [
  { when: 'Sep to Nov 2026', title: 'Technical Consultant Intern', org: 'Callsign, Abu Dhabi', text: 'Integrations and full-stack work for fraud detection and digital identity. Delivered both projects above and received a letter of recommendation from my manager.' },
  { when: '2025 to 2026', title: 'Graduation project lead, Blue Circle', org: 'Al Ain University', text: 'Led the app from idea to tested build.' },
  { when: '2024 to now', title: 'Independent developer', org: 'Self-directed', text: 'Built and published the three games above, and a silver price forecasting study in Weka.' },
  { when: '2022 to 2026', title: 'BSc Computer Science', org: 'Al Ain University', text: 'AI, data mining, databases, software engineering, mobile development, algorithms, networks and information security.' },
];

export const certificates = [
  ['Azure Essentials Professional Certificate', 'Microsoft and LinkedIn'],
  ['Introduction to Career Skills in Data Analytics', 'LinkedIn Learning'],
  ['Advanced Excel', 'Edraak'],
  ['Data Mining', 'Great Learning'],
  ['Prompt Engineering', 'Course certificate'],
];
