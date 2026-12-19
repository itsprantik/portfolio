export type Experiment = {
  name: string
  blurb: string
  tech: string
  status?: string
}

export const experiments: Experiment[] = [
  {
    name: 'Run Dino Run',
    blurb: 'An endless-runner game with upgraded graphics.',
    tech: 'Java Swing',
  },
  {
    name: 'RedLine',
    blurb: 'An F1-themed typing race where the car speed follows your typing speed.',
    tech: 'TypeScript',
  },
  {
    name: 'F1 Career Game',
    blurb: 'An F1-inspired career game for phones, from karting up to F1.',
    tech: 'Mobile',
    status: 'In progress',
  },
  {
    name: 'KART CHAOS',
    blurb: 'A shopping cart game in a mall, under progress.',
    tech: 'Type script',
  },
]