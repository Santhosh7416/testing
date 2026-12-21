export interface Project {
  title: string
  description: string
  technologies: string[]
  features: string[]
  category: 'Full Stack' | 'Frontend' | 'AI'
  github?: string
  live?: string
  placeholder?: boolean
}

export const profile = {
  name: 'PAINDI VENKATA SAI SANTHOSH',
  shortName: 'Santhosh',
  role: 'Full Stack MERN Developer',
  email: 'venkatasaisanthosh123@gmail.com',
  github: 'https://github.com/Santhosh7416',
  linkedin: 'https://www.linkedin.com/in/paindi-venkata-sai-santhosh-332811328',
}

export const skills = [
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { category: 'Database', items: ['MongoDB'] },
  { category: 'Other', items: ['Git', 'GitHub', 'AI integration', 'Problem solving'] },
]

export const projects: Project[] = [
  {
    title: 'Project details needed',
    description: 'Add a strong MERN or AI project here with real screenshots, features, and measurable outcomes.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    features: ['Placeholder - add key features'],
    category: 'Full Stack',
    placeholder: true,
  },
]
