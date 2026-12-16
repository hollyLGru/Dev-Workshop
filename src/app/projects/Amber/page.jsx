import Link from 'next/link'

export default function AmberPage() {
  return (
    <div>
      <Link
        href="/projects"
        className="text-sm font-medium text-gray-500 hover:text-gray-900"
      >
        Projects
      </Link>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
        Amber
      </h1>
    </div>
  )
}
