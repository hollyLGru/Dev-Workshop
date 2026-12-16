import Link from 'next/link'

const lessons = [
  {
    title: 'Introduction to JSX and Tailwind',
    detail:
      'Pages in this workshop are JSX components in src/app. Tailwind classes on the elements handle the styling.',
  },
  {
    title: 'Elements and Tags',
    detail:
      'You still use HTML elements. In JSX the class attribute is className, and every tag closes.',
  },
  {
    title: 'Working with Text',
    detail:
      'Paragraphs, headings, strong, and em work the same way. Utilities such as text-lg and font-semibold set size and weight.',
  },
  {
    title: 'Lists',
    detail:
      'ul, ol, and li still mark up lists. Utilities such as space-y-2 space the items.',
  },
  {
    title: 'Links and Images',
    detail:
      'Link from next/link moves between pages in the app. Tailwind sets the size and placement of images.',
  },
  {
    title: 'Project: Recipes',
    detail:
      'Build the recipe pages as Next.js pages and style them with Tailwind.',
  },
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
        Module 1 - HTML and Tailwind Foundations
      </h1>
      <ol className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {lessons.map((lesson, index) => (
          <li
            key={lesson.title}
            className="flex items-start gap-4 border-b border-gray-200 px-5 py-4 last:border-b-0"
          >
            <span className="w-6 shrink-0 pt-0.5 text-sm tabular-nums text-gray-400">
              {index + 1}
            </span>
            <div className="min-w-0">
              <h2 className="text-base font-medium text-gray-900">
                {lesson.title}
              </h2>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                {lesson.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
