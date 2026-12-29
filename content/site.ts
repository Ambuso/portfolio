// Everything about me that more than one page uses. Change a fact here and every page follows.

export const site = {
  name: 'Dismas Mike',
  title: 'Data & Infrastructure Engineer',
  place: 'Nairobi, Kenya',
  url: 'https://dismas-mike-portfolio.vercel.app',
  email: 'dismasmik3@gmail.com',
  github: 'https://github.com/Ambuso',
  linkedin: 'https://www.linkedin.com/in/dismas-mike-ba14362b1/',
  cv: '/assets/Dismas_Mike_CV.pdf',
  ogImage: '/assets/og.png',
  description:
    "Dismas Mike is a data and infrastructure engineer in Nairobi. He designed and built the data standard Fireside's operations, reporting and logistics run on, on Airflow 3, Kubernetes and Argo CD, and builds MapKwetu, an atlas of Africa's energy infrastructure. Open to remote roles.",
  shareDescription:
    'I design whole systems and build them: a data platform on Airflow 3, Kubernetes and Argo CD, the apps on top of it, and MapKwetu, an atlas of Africa’s energy infrastructure.',
} as const

export type NavLink = { label: string; id: string }

/** Homepage sections, in page order. The header links to them. */
export const sections: NavLink[] = [
  { label: 'Work', id: 'work' },
  { label: 'MapKwetu', id: 'mapkwetu' },
  { label: 'Writing', id: 'writing' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
]
