export type Experiment = { title: string; blurb: string; tech: string; status?: string }

export const experiments: Experiment[] = [
  {
    title: 'Run Dino Run',
    blurb: 'An endless-runner game with upgraded graphics.',
    tech: 'Java Swing',
  },
  {
    title: 'RedLine',
    blurb: 'An F1-themed typing race where the car speed follows your typing speed.',
    tech: 'TypeScript',
  },
  {
    title: 'F1 Career Game',
    blurb: 'An F1-inspired career game for phones, from karting up to F1.',
    tech: 'Mobile',
    status: 'In progress',
  },
]