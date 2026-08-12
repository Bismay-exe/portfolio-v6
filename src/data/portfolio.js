// ─────────────────────────────────────────────────────────────
// src/data/portfolio.js
// Single source of truth for all portfolio content.
// Update here and it propagates across every section automatically.
// ─────────────────────────────────────────────────────────────

export const INFO = {
  name: 'Bismay',
  fullName: 'Bismay Sundar Mahanta',
  initials: 'BSM',
  title: 'Full Stack Developer',
  subtitle: 'UI/UX Designer',
  email: 'bismaysundarmahanta@gmail.com',
  github: 'https://github.com/Bismay-exe',
  linkedin: 'https://linkedin.com/in/bismay', // update with your real URL
  location: 'India',
  bio: `I'm a full stack developer and designer who builds digital systems where design meets engineering.
I care deeply about performance, interaction design, and creating experiences that feel alive.
Currently exploring GSAP, WebGL, and generative design.`,
}

// ─────────────────────────────────────────────────────────────
// SKILLS — grouped by discipline
// ─────────────────────────────────────────────────────────────
export const SKILL_GROUPS = [
  {
    title: 'CREATIVE FRONTEND',
    items: [
      { label: 'GRAPHICS',  value: 'WebGL 2.0, Three.js, React, Custom GLSL Shaders' },
      { label: 'MOTION',    value: 'GSAP ScrollTrigger, Lenis, Render-loop Optimization' },
      { label: 'CORE',      value: 'React, JavaScript, Tailwind CSS, CSS3D Architecture' },
    ],
  },
  {
    title: 'FULL STACK SYSTEMS',
    items: [
      { label: 'FRONTEND',  value: 'React, Next.js, TypeScript, Tailwind CSS' },
      { label: 'BACKEND',   value: 'Node.js, Express, Supabase, REST APIs' },
      { label: 'DATA',      value: 'PostgreSQL, MongoDB, Authentication, Real-time Systems' },
    ],
  },
  {
    title: 'PRODUCT DESIGN',
    items: [
      { label: 'UI / UX',   value: 'Interface Design, Prototyping, Design Systems' },
      { label: 'TOOLS',     value: 'Figma, Blender, Motion Design, Visual Systems' },
      { label: 'APPROACH',  value: 'Interaction-first, performance-aware, scalable' },
    ],
  },
]

// ─────────────────────────────────────────────────────────────
// PROJECTS
// ─────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 'aster',
    title: 'Aster',
    year: '2026',
    description:
      'A personal finance experience designed to make spending, saving, and financial patterns easier to understand.',
    image: 'https://images.openai.com/static-rsc-4/ATfu-eCRUh6stwq89YbLWmjcT1POh0nVqNojBE0l8mQu5P4P0SaL7qcyxBtJkP0EwGH8yI938Zikhf2OQmJve3CwtIq545WdCTJlfk0vu8K3HSThbdPW8tIwy6k2CxMYysogA9q3xSofPFr-DmtexokTTuy7SH4hvQvDMcfFFUm3zPxtLsvX68xWuVrygaEY?purpose=fullsize',
    link: '#',
    bg: '#5288c5',
    number: '01',
  },
  {
    id: 'css-shape-generator',
    title: 'CSS-Shape-Generator',
    year: '2026',
    description:
      'A fast visual tool to craft advanced CSS shapes and instantly export clean, usable code for real-world layouts.',
    image: null, // set to local import path or URL
    link: '#',
    bg: '#e5dcc9',
    number: '02',
  },
  {
    id: 'project-3',
    title: 'Project Three',
    year: '2026',
    description: 'A short description of what this project is and why it exists.',
    image: null,
    link: '#',
    bg: '#d6e0d3',
    number: '03',
  },
  {
    id: 'project-4',
    title: 'Project Four',
    year: '2026',
    description: 'A short description of what this project is and why it exists.',
    image: null,
    link: '#',
    bg: '#c8d8e8',
    number: '04',
  },
]

// ─────────────────────────────────────────────────────────────
// EXPERIENCE — timeline entries (newest first)
// ─────────────────────────────────────────────────────────────
export const EXPERIENCE = [
  {
    id: 'exp-1',
    role: 'Full Stack Developer Intern',
    company: 'Company Name',
    period: 'Jan 2026 — Present',
    type: 'Internship',
    description:
      'Built and shipped production features using React, Node.js, and PostgreSQL. Collaborated with designers to implement pixel-perfect UIs with smooth GSAP animations.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'GSAP'],
  },
  {
    id: 'exp-2',
    role: 'Frontend Developer',
    company: 'Freelance',
    period: 'Jun 2025 — Dec 2025',
    type: 'Freelance',
    description:
      'Designed and built custom portfolio and landing page websites for clients. Focused on responsive design, performance, and modern animations.',
    tags: ['React', 'Tailwind CSS', 'GSAP', 'Figma'],
  },
  {
    id: 'exp-3',
    role: 'Open Source Contributor',
    company: 'Various Projects',
    period: '2024 — 2025',
    type: 'Open Source',
    description:
      'Contributed UI components and bug fixes to open-source React libraries. Improved documentation and added accessibility improvements.',
    tags: ['React', 'TypeScript', 'OSS'],
  },
]

// ─────────────────────────────────────────────────────────────
// NAV LINKS
// ─────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]
