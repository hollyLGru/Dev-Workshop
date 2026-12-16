import Link from 'next/link'

const lessons = [
  'Introduction to HTML and CSS',
  'Elements and Tags',
  'Working With Text',
  'Lists',
  'Links and Images',
  'Project: Recipes',
]

export default function ModuleOnePage() {
  return (
    <div>
      <Link
        href="/"
        className="text-sm font-medium text-gray-500 hover:text-gray-900"
      >
        Modules
      </Link>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
        Module 1 - HTML Foundations
      </h1>
      <ol className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {lessons.map((lesson, index) => (
          <li
            key={lesson}
            className="flex items-baseline gap-4 border-b border-gray-200 px-5 py-4 last:border-b-0"
          >
            <span className="w-6 shrink-0 text-sm tabular-nums text-gray-400">
              {index + 1}
            </span>
            <h2 className="text-base font-medium text-gray-900">{lesson}</h2>
          </li>
        ))}
      </ol>
    </div>
  )
}
