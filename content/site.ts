// Types + typed exports over content/site.json. Edit copy in /admin (or the JSON), not in components.
// Rule: every number, claim and technology must trace to the CV, the brief, commit history or a public product page.
import data from "./site.json"

export type Link = { label: string; href: string }

export type Project = {
  id: string
  title: string
  /** Tracked micro-label: role / org and period. */
  label: string
  /** Short copy shown on the card. */
  summary: string[]
  /** Extra points, grouped under a heading, shown only in the detail view. Projects without highlights get no "Details" button. */
  highlights?: { heading: string; items: string[] }[]
  stack: string[]
  links?: Link[]
  /** Screenshot. Omit for client work (NDA): the card renders a typographic composition instead. */
  image?: { src: string; alt: string; width: number; height: number }
  featured?: boolean
  /** Ongoing: shows the green status dot. */
  current?: boolean
}

export type Role = {
  title: string
  company: string
  period: string
  notes: string[]
}

export const site = {
  ...data.site,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? data.site.url,
}

export const nav: Link[] = data.nav
export const projects: Project[] = data.projects
export const experience: Role[] = data.experience
export const skills: { group: string; items: string[] }[] = data.skills
export const recognition: { title: string; issuer: string; date: string }[] = data.recognition
export const certifications: { title: string; issuer: string }[] = data.certifications
