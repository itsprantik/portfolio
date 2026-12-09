export type Project = {
  id: string
  title: string
  tagline: string
  description: string
  tech: string[]
  links: { label: string; href: string }[]
  accent: string
  kind?: 'neuron' | 'codesos' | 'aero' | 'object' | 'prism' | 'vexauriq' | 'webos'
  image?: string // optional: path like '/images/neuron.png' replaces the drawn poster
  status?: string // optional: e.g. 'In progress', shown on the detail panel
}