const lessons = [
  {
    slug: 'layout',
    number: '01',
    title: 'Where the code lives',
    summary:
      'The folders, the package file, and the plugin files, and which repo you will see them in.',
    href: '/lessons/layout',
  },
  {
    slug: 'router',
    number: '02',
    title: 'The App Router',
    summary:
      'page.js, layout.js, loading.js, and error.js. There is no src/pages directory in this course.',
    href: '/lessons/router',
  },
  {
    slug: 'components',
    number: '03',
    title: 'Components and hooks',
    summary:
      'Shared UI in src/components, client hooks in src/hooks, and the use client boundary.',
    href: '/lessons/components',
  },
  {
    slug: 'styling',
    number: '04',
    title: 'Tailwind and CSS',
    summary: 'One stylesheet, three Tailwind plugins, and the NProgress bar.',
    href: '/lessons/styling',
  },
  {
    slug: 'api',
    number: '05',
    title: 'Route handlers',
    summary:
      'API routes live in src/app/api. Older apps still keep them in src/pages/api.',
    href: '/lessons/api',
  },
  {
    slug: 'data',
    number: '06',
    title: 'Postgres and sample data',
    summary:
      'dbConfig and pg, the same shape as builds. Sample cooperatives when no database is set.',
    href: '/lessons/data',
  },
  {
    slug: 'auth',
    number: '07',
    title: 'Auth0',
    summary:
      'The session helper builds uses, and the classroom user this course uses when secrets are absent.',
    href: '/lessons/auth',
  },
  {
    slug: 'forms',
    number: '08',
    title: 'Forms',
    summary:
      'React Hook Form, React Select, and a dropzone, the way signup-connect collects a subscriber.',
    href: '/lessons/forms',
  },
]

export const labs = [
  {
    href: '/lab/clients',
    repo: 'builds',
    title: 'Clients',
    summary: 'A server-rendered list, a search box, and a dynamic route.',
  },
  {
    href: '/lab/invoices',
    repo: 'PAID',
    title: 'Invoices',
    summary:
      'A client page that loads rows from a route handler and filters them.',
  },
  {
    href: '/lab/signup',
    repo: 'signup-connect',
    title: 'Signup',
    summary:
      'A form that posts to a route handler and shows the validation errors.',
  },
]

export function lessonNeighbors(slug) {
  const index = lessons.findIndex((lesson) => lesson.slug === slug)
  return {
    previous: lessons[index - 1] || null,
    next: lessons[index + 1] || null,
  }
}

export default lessons
