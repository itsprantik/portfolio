import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    id: 'neuron',
    title: 'NEURON',
    tagline: 'Offline AI that builds mini web projects',
    description:
      'An offline AI exhibition project that generates HTML, CSS and JavaScript mini-projects using a locally running language model.',
    tech: ['React', 'TypeScript', 'Vite', 'llama.cpp'],
    links: [],
    accent: '#3be0ff',
    kind: 'neuron',
    image: '/images/projects/neuron.png',
  },
  {
    id: 'codes-os',
    title: 'CODES OS',
    tagline: 'An experimental Arch-based operating system',
    description:
      'An experimental operating system project based on Arch Linux, with a custom desktop shell and developer-focused vision.',
    tech: ['Arch Linux', 'Custom desktop shell'],
    links: [],
    accent: '#1793d1',
    kind: 'codesos',
    image: '/images/projects/codes-os.png',
  },
  {
    id: 'active-aero',
    title: 'ACTIVE AERO',
    tagline: 'Interactive wind tunnel and aerodynamics',
    description:
      'An interactive automotive aerodynamics and wind tunnel project involving 3D vehicle models, airflow visualization and ESP32 hardware integration.',
    tech: ['ESP32', 'TypeScript', '3D models', 'Airflow visualization'],
    links: [],
    accent: '#ff4a1c',
    kind: 'aero',
    image: '/images/projects/active-aero.png',
  },
  {
    id: 'prism-frames',
    title: 'Prism Frames',
    tagline: '3D vehicle figures, posters and frames',
    description:
      'A sub-company of VEXAURIQ that makes 3D vehicle figures, posters and frames.',
    tech: ['3D figures', 'Posters', 'Frames'],
    links: [],
    accent: '#2d8c8b',
    kind: 'prism',
    image: '/images/projects/prism-frames.png',
  },
  {
    id: 'vexauriq',
    title: 'VEXAURIQ',
    tagline: 'One vision. Many possibilities.',
    description:
      'The parent company website for VEXAURIQ, built with Node.js. The home page is built; more pages are still to come.',
    tech: ['Node.js', 'Express', 'EJS'],
    links: [],
    accent: '#8a8a8a',
    kind: 'vexauriq',
    status: 'In progress',
    image: '/images/projects/vexauriq.png',
  },
  {
    id: 'web-os',
    title: 'WEB OS',
    tagline: 'A macOS-style operating system in the browser',
    description:
      'A custom web OS with draggable windows, a dock, a menu bar and apps such as Finder, Settings, Terminal and a music player.',
    tech: ['React', 'TypeScript', 'Vite', 'Zustand', 'Tailwind', 'Electron'],
    links: [{ label: 'GitHub', href: 'https://github.com/itsprantik/MacOS' }],
    accent: '#5b3b8c',
    kind: 'webos',
    status: 'In progress',
    image: '/images/projects/web-os.png',
  },
]