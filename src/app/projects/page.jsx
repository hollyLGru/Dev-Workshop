import Link from 'next/link'

const projects = [
  { href: '/projects/Amanda', name: 'Amanda' },
  { href: '/projects/Amber', name: 'Amber' },
  { href: '/projects/Connor', name: 'Connor' },
  { href: '/projects/Holly', name: 'Holly' },
  { href: '/projects/Zack', name: 'Zack' },
]

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
        Projects
      </h1>
      <ul className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {projects.map((project) => (
          <li
            key={project.href}
            className="border-b border-gray-200 last:border-b-0"
          >
            <Link
              href={project.href}
              className="block px-5 py-4 font-medium text-gray-900 transition hover:bg-gray-50"
            >
              {project.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
