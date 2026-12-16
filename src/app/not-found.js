import Link from 'next/link'

export default function NotFound() {
  return (
    <>
      <p className="font-medium">That page is not in Workshop.</p>
      <Link href="/" className="mt-2 inline-block underline">
        Back to the course
      </Link>
    </>
  )
}
