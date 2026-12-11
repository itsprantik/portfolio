export type SkillGroup = {
  title: string
  note: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    title: 'Frontend',
    note: 'The stack behind this portfolio, NEURON and WEB OS.',
    items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand'],
  },
  {
    title: 'Motion & 3D',
    note: 'Scroll animation and WebGL, as used in this site.',
    items: ['GSAP', 'ScrollTrigger', 'Three.js', 'React Three Fiber', 'GLSL shaders'],
  },
  {
    title: 'Systems & backend',
    note: 'Web OS work, desktop games and the VEXAURIQ site.',
    items: ['Node.js', 'Java (Swing)', 'Web OS architecture'],
  },
  {
    title: 'AI & hardware',
    note: 'Offline AI in NEURON and the ESP32 wind tunnel.',
    items: ['llama.cpp (offline AI)', 'ESP32'],
  },
]