'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { List, X } from '@phosphor-icons/react'
import Badge from '@/components/Badge'

const links = [
  { href: '/', label: 'Course', match: 'course' },
  { href: '/lab/clients', label: 'Clients', match: 'prefix' },
  { href: '/lab/invoices', label: 'Invoices', match: 'prefix' },
  { href: '/lab/signup', label: 'Signup', match: 'prefix' },
]

function isActive(pathname, link) {
  if (link.match === 'course') {
    return pathname === '/' || pathname.startsWith('/lessons')
  }
  return pathname === link.href || pathname.startsWith(`${link.href}/`)
}

export default function Header({ user }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="mb-6 border-b border-gray-200">
      <div className="flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#004ebf] text-sm font-semibold text-white">
            W
          </span>
          <span className="text-lg font-semibold text-gray-900">Workshop</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium ${
                isActive(pathname, link)
                  ? 'text-blue-700'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">
              {user?.name || 'Signed out'}
            </p>
            <p className="text-xs text-gray-500">
              {user?.email || 'No session'}
            </p>
          </div>
          {user?.trainee ? <Badge type="info">Trainee</Badge> : null}
        </div>

        <button
          type="button"
          className="inline-flex items-center rounded-md p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </div>

      {open ? (
        <div className="space-y-1 border-t border-gray-100 py-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-md px-3 py-2 text-sm font-medium ${
                isActive(pathname, link)
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <p className="px-3 pt-2 text-sm text-gray-500">
            {user?.name || 'Signed out'}
          </p>
        </div>
      ) : null}
    </header>
  )
}
