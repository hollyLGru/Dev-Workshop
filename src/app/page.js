import Link from 'next/link'
import lessons, { labs } from '@/content/course'
import Card from '@/components/Card'
import LessonRow from '@/components/LessonRow'

export default function HomePage() {
  return (
    <div>
      <p className="text-sm font-medium text-blue-700">New developer course</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
        Workshop
      </h1>
      <p className="mt-3 max-w-3xl text-lg text-gray-600">
        This is a Next.js app laid out like builds, PAID, signup-connect, and
        api. The packages sit in package.json. The Tailwind plugins sit in
        tailwind.config.js. Every screen is the App Router. There is no
        src/pages directory.
      </p>

      <h2 className="mt-10 text-sm font-semibold uppercase tracking-wide text-gray-500">
        Labs
      </h2>
      <div className="mt-3 grid gap-4 md:grid-cols-3">
        {labs.map((lab) => (
          <Link key={lab.href} href={lab.href} className="block">
            <Card classes="h-full transition hover:shadow-md">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                {lab.repo}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-gray-900">
                {lab.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600">{lab.summary}</p>
            </Card>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-sm font-semibold uppercase tracking-wide text-gray-500">
        Lessons
      </h2>
      <div className="mt-3 divide-y divide-gray-200 overflow-hidden rounded-lg border border-gray-200 bg-white">
        {lessons.map((lesson) => (
          <LessonRow key={lesson.slug} lesson={lesson} />
        ))}
      </div>
    </div>
  )
}
