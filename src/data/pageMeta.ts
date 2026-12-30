export interface StaticRouteMeta {
  path: string
  title: string
  description: string
  canonicalUrl: string
}

export const SITE_BASE_URL = 'https://ahmeddev.web.app'

export const STATIC_PAGE_META: Record<'work' | 'about' | 'writing' | 'review', StaticRouteMeta> = {
  work: {
    path: '/work',
    title: 'Projects & Systems — Ahmed Hussain | Software Developer in Karachi',
    description:
      'Case studies and projects by Ahmed Hussain, including HookPulse, ShifaManagement, Online Art Gallery, Stayza, Mockrithm, and E-Books.',
    canonicalUrl: `${SITE_BASE_URL}/work`,
  },
  about: {
    path: '/about',
    title: 'About Ahmed — Software & Backend Developer in Karachi',
    description:
      'Background, core stack (C#, ASP.NET Core, SQL Server, PostgreSQL, React), contract experience at Shifa Home Health Care, and direct contact channels.',
    canonicalUrl: `${SITE_BASE_URL}/about`,
  },
  writing: {
    path: '/writing',
    title: 'Field Notes & Writing — Ahmed Hussain | Software Developer',
    description:
      'Practical notes on webhook debugging, backend engineering, caching, probabilistic filters, and C# design habits.',
    canonicalUrl: `${SITE_BASE_URL}/writing`,
  },
  review: {
    path: '/review',
    title: 'Recommendations & Feedback — Ahmed Hussain',
    description:
      'Notes and feedback from clients, product owners, and collaborators on project delivery, backend engineering, and communication.',
    canonicalUrl: `${SITE_BASE_URL}/review`,
  },
}
