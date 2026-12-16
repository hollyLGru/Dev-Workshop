import Link from 'next/link'
import { lessonNeighbors } from '@/content/course'
import MarkDone from '@/components/MarkDone'

export default function LessonFrame({ lesson, files, children }) {
  const { previous, next } = lessonNeighbors(lesson.slug)

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <article>
        <p className="text-sm font-medium text-blue-700">
          Lesson {lesson.number}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
          {lesson.title}
        </h1>
        <p className="mt-3 text-lg text-gray-600">{lesson.summary}</p>
        <div className="mt-8 space-y-8">{children}</div>
        <MarkDone slug={lesson.slug} />
        <nav className="mt-8 flex flex-col gap-3 border-t border-gray-200 pt-6 sm:flex-row sm:justify-between">
          {previous ? (
            <Link
              href={previous.href}
              className="text-sm font-medium text-blue-700 hover:text-blue-800"
            >
              Previous: {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={next.href}
              className="text-sm font-medium text-blue-700 hover:text-blue-800 sm:text-right"
            >
              Next: {next.title}
            </Link>
          ) : (
            <Link
              href="/lab/signup"
              className="text-sm font-medium text-blue-700 hover:text-blue-800 sm:text-right"
            >
              Open the signup lab
            </Link>
          )}
        </nav>
      </article>
      <aside className="rounded-lg border border-gray-200 bg-gray-50 p-4 lg:sticky lg:top-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          In this repo
        </p>
        <ul className="mt-3 space-y-2">
          {files.map((file) => (
            <li
              key={file}
              className="break-all font-mono text-xs text-gray-800"
            >
              {file}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}
