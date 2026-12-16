import Link from 'next/link'

const modules = [
  {
    href: '/modules/1',
    number: '01',
    title: 'Module 1 - HTML and Tailwind Foundations',
  },
  { href: '/modules/2', number: '02', title: 'Module 2' },
  { href: '/modules/3', number: '03', title: 'Module 3' },
]

export default function HomePage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
        Modules
      </h1>
      <ol className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {modules.map((module) => (
          <li
            key={module.href}
            className="border-b border-gray-200 last:border-b-0"
          >
            <Link
              href={module.href}
              className="flex items-center gap-4 px-5 py-4 transition hover:bg-gray-50"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs font-medium text-white">
                {module.number}
              </span>
              <span className="font-medium text-gray-900">{module.title}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
