import fs from 'fs'
import path from 'path'
import Link from 'next/link'

const projectTitles = {
  recipe: 'HTML Recipe',
}

function projectTitle(slug) {
  if (projectTitles[slug]) return projectTitles[slug]

  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function getPeople() {
  const dir = path.join(process.cwd(), 'src/app/projects')

  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b))
    .map((name) => {
      const personDir = path.join(dir, name)
      const projects = fs
        .readdirSync(personDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .filter((entry) => {
          const projectDir = path.join(personDir, entry.name)
          return (
            fs.existsSync(path.join(projectDir, 'page.jsx')) ||
            fs.existsSync(path.join(projectDir, 'page.js'))
          )
        })
        .map((entry) => ({
          title: projectTitle(entry.name),
          href: `/projects/${name}/${entry.name}`,
        }))
        .sort((a, b) => a.title.localeCompare(b.title))

      return { name, projects }
    })
}

export default function ProjectsPage() {
  const people = getPeople()

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
        Projects
      </h1>
      <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {people.map((person) => (
          <section
            key={person.name}
            className="border-b border-gray-200 px-5 py-4 last:border-b-0"
          >
            <h2 className="text-base font-medium text-gray-900">
              {person.name}
            </h2>
            {person.projects.length === 0 ? (
              <p className="mt-2 text-sm text-gray-500">No projects yet.</p>
            ) : (
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {person.projects.map((project) => (
                  <li key={project.href}>
                    <Link
                      href={project.href}
                      className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      {project.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
