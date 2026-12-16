'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Badge from '@/components/Badge'
import { formatCount } from '@/utils/format'
import { statusBadge, statusLabel } from '@/components/status'

export default function ClientTable({ clients }) {
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()
  const rows = useMemo(() => {
    if (!needle) return clients
    return clients.filter((client) => {
      const haystack =
        `${client.name} ${client.state} ${client.status}`.toLowerCase()
      return haystack.includes(needle)
    })
  }, [clients, needle])

  return (
    <div>
      <label
        htmlFor="client-search"
        className="block text-sm font-medium text-gray-700"
      >
        Search cooperatives
      </label>
      <input
        id="client-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Name, state, or status"
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
      />

      {clients.length === 0 ? (
        <p className="mt-6 text-sm text-gray-600">No cooperatives yet.</p>
      ) : rows.length === 0 ? (
        <p className="mt-6 text-sm text-gray-600">
          No cooperatives match “{query.trim()}”.
        </p>
      ) : (
        <>
          <div className="mt-4 hidden overflow-hidden rounded-lg border border-gray-200 md:block">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-3">Cooperative</th>
                  <th className="px-4 py-3">State</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Subscribers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {rows.map((client) => (
                  <tr key={client.id}>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      <Link
                        href={`/lab/clients/${client.id}`}
                        className="text-blue-700 hover:text-blue-800"
                      >
                        {client.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{client.state}</td>
                    <td className="px-4 py-3">
                      <Badge type={statusBadge(client.status)}>
                        {statusLabel(client.status)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right text-gray-600">
                      {formatCount(client.subscribers)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-4 space-y-3 md:hidden">
            {rows.map((client) => (
              <li
                key={client.id}
                className="rounded-lg border border-gray-200 p-4"
              >
                <Link
                  href={`/lab/clients/${client.id}`}
                  className="font-medium text-blue-700"
                >
                  {client.name}
                </Link>
                <p className="mt-1 text-sm text-gray-600">{client.state}</p>
                <div className="mt-2 flex items-center justify-between">
                  <Badge type={statusBadge(client.status)}>
                    {statusLabel(client.status)}
                  </Badge>
                  <span className="text-sm text-gray-600">
                    {formatCount(client.subscribers)} subscribers
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
