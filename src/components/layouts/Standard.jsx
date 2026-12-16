import React from 'react'
import Link from 'next/link'

const StandardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-gray-900 hover:text-gray-600"
          >
            Main
          </Link>
          <Link
            href="/projects"
            className="text-sm font-semibold tracking-tight text-gray-900 hover:text-gray-600"
          >
            Projects
          </Link>
        </nav>
      </header>
      <main>
        <div className="mx-auto max-w-3xl px-6 py-10">{children}</div>
      </main>
    </div>
  )
}

export default StandardLayout
