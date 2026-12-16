import Link from 'next/link'
import Alert from '@/components/Alert'

export default function NotFound() {
  return (
    <Alert type="warning">
      <p className="font-medium">That page is not in Workshop.</p>
      <Link href="/" className="mt-2 inline-block underline">
        Back to the course
      </Link>
    </Alert>
  )
}
