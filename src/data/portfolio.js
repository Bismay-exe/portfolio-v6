export const INFO = {
  name: 'Bismay',
  fullName: 'Bismay Sundar Mahanta',
  initials: 'BSM',
  title: 'Full Stack Developer',
  subtitle: 'UI/UX Designer',
  email: 'bismaysundarmahanta@gmail.com',
  github: 'https://github.com/Bismay-exe',
  linkedin: 'https://linkedin.com/in/bismay-sundar-mahanta/',
  location: 'India',
  bio: `I'm a full stack developer and designer who builds digital systems where design meets engineering.
I care deeply about performance, interaction design, and creating experiences that feel alive.
Currently exploring GSAP, WebGL, and generative design.`,
}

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

export const PROJECTS = [
  {
    id: 'css-shape-generator',
    title: 'CSS-Shape-Generator',
    year: '2025',
    description:
      'A fast visual tool to craft advanced CSS shapes and instantly export clean, usable code for real-world layouts.',
    image: null,
    link: 'https://css-shape-generator-pro.vercel.app/',
    bg: '#e5dcc9',
    number: '01',
  },
  {
    id: 'portfolio-v4',
    title: 'Portfolio-V4',
    year: '2025',
    description:
      'A modern bento-inspired portfolio blending modular layouts, fluid animations, and interactive design with a strong focus on clean aesthetics.',
    image: null,
    link: 'https://bismay-portfolio-v4.vercel.app/',
    bg: '#5288c5',
    number: '02',
  },
  {
    id: 'productivity-dashboard',
    title: 'Productivity Dashboard',
    year: '2026',
    description: 'A single-page productivity web app built using core web technologies (structure, styling, and interactivity).',
    image: null,
    link: 'https://cohort-3-0-assignment09.vercel.app/',
    bg: '#d6e0d3',
    number: '03',
  },
  {
    id: 'skymart',
    title: 'SkyMart',
    year: '2026',
    description: 'SkyMart is a premium, modern e-commerce web application built as part of the COHORT 3.0 curriculum. It features a stunning glassmorphism design, robust data routing, seamless global state management, and per-user data persistence.',
    image: null,
    link: 'https://cohort-3-0-assignment10.vercel.app/',
    bg: '#c8d8e8',
    number: '04',
  },
]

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

export const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]
