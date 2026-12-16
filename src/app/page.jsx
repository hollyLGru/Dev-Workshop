import Link from 'next/link'
export default function HomePage() {
  return (
    <div>
      <h1>Modules</h1>
      <ol>
        <li>
          <Link href="/modules/1">Module 1 - HTML Foundations</Link>
        </li>
        <li>
          <Link href="/modules/2">Module 2</Link>
        </li>
        <li>
          <Link href="/modules/3">Module 3</Link>
        </li>
      </ol>
    </div>
  )
}
