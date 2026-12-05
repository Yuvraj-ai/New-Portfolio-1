export type LinkIcon = 'github' | 'linkedin' | 'leetcode' | 'mail' | 'website'

export interface ContactItem {
  type: 'phone' | 'email' | 'location'
  label: string
  href?: string
}

export interface SocialLink {
  label: string
  href: string
  icon: LinkIcon
}

export interface ResumeLink {
  label: string
  href: string
}

export interface Basics {
  name: string
  designation: string
  avatar: string
  avatarAlt: string
  contact: ContactItem[]
  links: SocialLink[]
  resume: ResumeLink
}

export interface SectionLabels {
  summary: string
  skills: string
  experience: string
  publications: string
  projects: string
  education: string
  certifications: string
  additional: string
}

export interface SkillGroup {
  label: string
  items: string[]
}

export interface Experience {
  role: string
  company: string
  period: string[] | string
  type: string[]
  location: string
  bullets: string[]
}

export interface PublicationMetric {
  name: string
  value: number
}

export interface Publication {
  title: string
  kicker?: string
  authors?: string[]
  venue: string
  description: string
  metrics?: {
    label: string
    items: PublicationMetric[]
  }
  href?: string
  linkLabel?: string
}

export interface Project {
  name: string
  subtitle?: string
  href?: string
  images?: string[]
  imageAlt?: string
  portrait?: boolean
  description: string
}

export interface Education {
  degree: string
  college: string
  period: string[] | string
  location?: string
}

export interface Certification {
  name: string
  issuer?: string
  href?: string
}

export interface AdditionalInfo {
  label: string
  value: string
}

export interface Profile {
  basics: Basics
  sections: SectionLabels
  summary: string
  skills: SkillGroup[]
  experience: Experience[]
  publications: Publication[]
  projects: Project[]
  education: Education[]
  certifications: Certification[]
  additional: AdditionalInfo[]
}
