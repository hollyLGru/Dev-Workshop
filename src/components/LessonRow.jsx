'use client'

import Link from 'next/link'
import useProgress from '@/hooks/useProgress'

export default function LessonRow({ lesson }) {
  const { ready, done } = useProgress()
  const complete = ready && done[lesson.slug]

  return (
    <Link
      href={lesson.href}
      className="flex items-start justify-between gap-4 px-4 py-4 hover:bg-gray-50 sm:px-6"
    >
      <span>
        <span className="block text-xs font-medium text-gray-500">
          Lesson {lesson.number}
        </span>
        <span className="mt-1 block font-medium text-gray-900">
          {lesson.title}
        </span>
        <span className="mt-1 block text-sm text-gray-600">
          {lesson.summary}
        </span>
      </span>
      <span
        className={`mt-1 shrink-0 rounded px-2 py-1 text-xs font-medium ${
          complete ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
        }`}
      >
        {complete ? 'Done' : 'Open'}
      </span>
    </Link>
  )
}
