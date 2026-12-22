export interface ProjectImage {
  src: string
  cover?: boolean
  captionKey?: string
}

export type BentoSize = 'l' | 'm' | 's'

export interface ProjectStat {
  value: string
  label: string
}

export interface Project {
  slug: string
  title: string
  category: 'freelance' | 'personal' | 'university'
  images: ProjectImage[]
  gallerySize?: { width: number, height: number }
  demoVideo?: string
  technologies: string[]
  url?: string
  agency?: { name: string, url: string }
  featured: boolean
  accentColor?: string
  takeawaysCount?: number
  bentoSize?: BentoSize
  year?: string
  role?: string
  stats?: ProjectStat[]
  heroImage?: string
  isMobile?: boolean
}

export interface Skill {
  name: string
  logo: string
  highlighted?: boolean
}

export interface SocialLink {
  label: string
  url: string
  icon: string
}
