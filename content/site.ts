// Single source of truth for all copy on the site. Edit text here, not in components.
// Rule: every number, claim and technology must trace to the CV, the brief, commit history or a public product page.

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
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hafidz.dev",
  name: "Hafidz Fadillah",
  firstName: "Hafidz",
  lastName: "Fadillah",
  title: "Software Engineer",
  experience: "4+ years",
  tagline: "I take over live systems and make them stable and easy to extend. Android and Flutter roots, now full stack.",
  description:
    "Hafidz Fadillah is a software engineer who takes over live apps and makes them stable. Flutter, Android, Next.js and Go. See selected work or download the CV.",
  photo: { src: "/images/hafidz.webp", alt: "Hafidz Fadillah standing on the pitch of a football stadium" },
  cv: "/cv/hafidz-fadillah-cv.pdf",
  email: "hafidzfadillah23@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/hafidzfadillah" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hfidzfadillah" },
  ] satisfies Link[],
}

export const nav: Link[] = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
]

export const projects: Project[] = [
  {
    id: "binabola",
    title: "BinaBola",
    label: "Co-founder · 2024 - Present",
    summary: [
      "BinaBola turns football and futsal match video into stats within 24 hours, and its AI cameras record sessions at partner venues. Used at Unileague, Piala Futsal by.U and Papua Football Academy.",
      "I helped finish the MVP and now build features across the Go backend, the internal CMS and the public site.",
    ],
    highlights: [
      {
        heading: "Highlights",
        items: [
          "Built the shared annotation workspace, where several operators tag the same match. Each save is checked against the latest revision, so operators don't overwrite each other.",
          "Added futsal next to football in the backend, CMS and public site: match clock, fouls, substitutions, shootouts and live capture at the venue.",
          "Set up blue-green deploys for the backend, CMS and public site. Traffic moves to a new version only after it passes a health check.",
          "Built self-service signup, a trial and online billing for the academy management app.",
        ],
      },
    ],
    stack: ["Remix", "Go", "Docker", "Nginx", "CI/CD"],
    links: [{ label: "binabola.id", href: "https://binabola.id" }],
    image: { src: "/images/binabola-site.jpg", alt: "BinaBola website showing match statistics and venue camera footage", width: 1440, height: 810 },
    featured: true,
    current: true,
  },
  {
    id: "akoja",
    title: "Akoja ERP",
    label: "PT Akselerasi Informasi Indonesia · 2025 - Present",
    summary: [
      "An ERP that moves several divisions off manual processes, with a Flutter app and a Next.js web app.",
      "I reworked mobile drafts so they auto-save to the server, or to the phone when there is no connection.",
      "My role is mobile and frontend. From there I also build features through the Go and Laravel services behind both apps.",
    ],
    highlights: [
      {
        heading: "Mobile & frontend",
        items: [
          "Made attendance survive a bad connection: a failed submission stays on the phone, photo included, and is retried.",
          "Added a clock-in check that compares the phone's clock with network time.",
          "Cut Google Maps requests on the work order screen: one route call instead of separate route and distance calls, and no new route until the technician has moved 250 m and 3 minutes have passed.",
          "Moved logic out of the large CRM, notification and helpdesk screens into view models (MVVM).",
          "Reduced the JavaScript shared by every web page from 331 kB to 190 kB on first load.",
          "Added a spreadsheet editor to the finance pages, with autosave, conflict handling and Excel import and export.",
        ],
      },
      {
        heading: "Full-stack reach",
        items: [
          "Live technician tracking in Flutter, Go and Next.js. The phone queues locations while offline, and the web dashboard shows who is on the way on a live map.",
          "Fiber device setup from the technician's phone, in Flutter and Go: find the device, check its signal power and configure it on site.",
          "Cashout payments in Next.js and Go, with transfer proofs, PDF merging and an estimated payment date.",
          "Employee transfer, resignation and layoff flows in Next.js and Laravel, with checks before an exit becomes final.",
        ],
      },
    ],
    stack: ["Flutter", "Next.js", "Golang", "Laravel"],
    current: true,
  },
  {
    id: "pancasona",
    title: "Pancasona Tata Nusa",
    label: "Company profile · 2026",
    summary: ["Company profile website built with Next.js and server-side rendering."],
    stack: ["Next.js"],
    links: [{ label: "pancasonatatanusa.id", href: "https://www.pancasonatatanusa.id/" }],
    image: { src: "/images/pancasona.jpg", alt: "Pancasona Tata Nusa website homepage", width: 1440, height: 810 },
  },
  {
    id: "yamaha",
    title: "Yamaha E-Catalogue",
    label: "PT GITS Indonesia · Intern · Mar - May 2025",
    summary: [
      "The Yamaha motorcycle catalogue app, built in FlutterFlow by an Agile team at PT GITS Indonesia. It has an interactive product display, spec comparison and offline mode.",
    ],
    stack: ["FlutterFlow"],
    links: [{ label: "Play Store", href: "https://play.google.com/store/apps/details?id=id.yimm.ecatalogue" }],
  },
  {
    id: "fitlife",
    title: "FitLife",
    label: "Competition project · 2023",
    summary: [
      "A healthy-lifestyle app that recognizes food, turns progress into a game and includes an AI chatbot. 2nd Best Team, Mobile App, IIT Competition 2023.",
    ],
    stack: ["Flutter", "Laravel"],
    image: { src: "/images/fitlife.png", alt: "FitLife app screens", width: 960, height: 540 },
  },
]

export const experience: Role[] = [
  {
    title: "Mobile & Frontend Developer",
    company: "PT Akselerasi Informasi Indonesia",
    period: "May 2025 - Present",
    notes: ["Freelance May to Aug 2025, then contract. Built Akoja ERP modules in Flutter and Next.js, then extended into its Go and Laravel services."],
  },
  {
    title: "Co-founder & Full Stack Engineer",
    company: "BinaBola",
    period: "Late 2024 - Present",
    notes: ["Full time until Feb 2025, part time since Mar 2025."],
  },
  {
    title: "Mobile Engineer (Intern)",
    company: "PT GITS Indonesia",
    period: "Mar - May 2025",
    notes: ["Worked on the Yamaha catalogue app in FlutterFlow."],
  },
  {
    title: "Mobile Developer",
    company: "PT Pineapple Technology Indonesia",
    period: "Sep 2021 - Oct 2024",
    notes: [
      "Live bill-payment (PPOB) apps: mobile credit and data, electricity and water bills, travel tickets. Android (Java) and Flutter.",
      "Started as Android Developer Intern, Mar - Aug 2021.",
    ],
  },
  {
    title: "Mobile Developer (Intern)",
    company: "PT Neuronworks Indonesia",
    period: "Sep - Dec 2020",
    notes: ["Built UI and small features in Flutter."],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: "Mobile", items: ["Flutter / Dart", "Android (Kotlin / Java)", "FlutterFlow"] },
  { group: "Web", items: ["Next.js", "Remix", "TypeScript / JavaScript", "Laravel"] },
  { group: "Backend & data", items: ["Go", "Prisma ORM", "MySQL", "Firebase", "REST API"] },
  { group: "DevOps", items: ["Docker", "Nginx", "CI/CD", "Git"] },
]

export const recognition: { title: string; issuer: string; date: string }[] = [
  {
    title: "Graduated with Distinction, Mobile Development path, top 10%",
    issuer: "Bangkit Academy",
    date: "Jul 2024",
  },
  { title: "Best Entrepreneur-track Capstone Project (BinaBola)", issuer: "Bangkit Academy", date: "Jul 2024" },
  {
    title: "2nd Best Team, Mobile App, IIT Competition",
    issuer: "Intermedia Universitas Amikom Purwokerto",
    date: "Oct 2023",
  },
]

export const certifications: { title: string; issuer: string }[] = [
  { title: "Android Intermediate", issuer: "Dicoding" },
  { title: "AI Fundamentals", issuer: "Dicoding" },
  { title: "Machine Learning for Android", issuer: "Dicoding" },
]
