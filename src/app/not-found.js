import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <p className="text-lg font-medium text-gray-900">
        That page is not in Workshop.
      </p>
      <Link
        href="/"
        className="mt-3 inline-block text-sm font-medium text-gray-500 hover:text-gray-900"
      >
        Back to the course
      </Link>
    </div>
  )
}
