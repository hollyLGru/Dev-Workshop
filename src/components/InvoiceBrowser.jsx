'use client'

import { useEffect, useMemo, useState } from 'react'
import Select from 'react-select'
import Alert from '@/components/Alert'
import Badge from '@/components/Badge'
import Loading from '@/components/Loading'
import SampleNotice from '@/components/SampleNotice'
import { formatDay, formatMoney } from '@/utils/format'
import { statusBadge, statusLabel } from '@/components/status'

const filters = [
  { value: 'all', label: 'All statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'approved', label: 'Approved' },
  { value: 'paid', label: 'Paid' },
]

export default function InvoiceBrowser() {
  const [status, setStatus] = useState('loading')
  const [source, setSource] = useState('sample')
  const [invoices, setInvoices] = useState([])
  const [filter, setFilter] = useState(filters[0])

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch('/api/invoices', {
          signal: controller.signal,
        })
        const body = await response.json()
        if (!response.ok) {
          setStatus('error')
          return
        }
        setInvoices(Array.isArray(body.data) ? body.data : [])
        setSource(body.source === 'database' ? 'database' : 'sample')
        setStatus('ready')
      } catch (err) {
        if (err.name === 'AbortError') return
        setStatus('error')
      }
    }

    load()
    return () => controller.abort()
  }, [])

  const rows = useMemo(() => {
    if (!filter || filter.value === 'all') return invoices
    return invoices.filter((invoice) => invoice.status === filter.value)
  }, [filter, invoices])

  const total = rows.reduce(
    (sum, invoice) => sum + Number(invoice.amount || 0),
    0
  )

  if (status === 'loading') {
    return <Loading compact message="Loading invoices..." />
  }

  if (status === 'error') {
    return (
      <Alert type="error">
        There was an error fetching invoices. Refresh the page to try again.
      </Alert>
    )
  }

  return (
    <div>
      <SampleNotice source={source} />
      <label
        htmlFor="invoice-filter"
        className="mt-4 block text-sm font-medium text-gray-700"
      >
        Status
      </label>
      <Select
        inputId="invoice-filter"
        instanceId="invoice-filter"
        options={filters}
        value={filter}
        onChange={(option) => setFilter(option || filters[0])}
        className="mt-1"
        classNamePrefix="workshop-select"
      />

      {rows.length === 0 ? (
        <p className="mt-6 text-sm text-gray-600">
          No invoices with that status.
        </p>
      ) : (
        <>
          <div className="mt-4 hidden overflow-hidden rounded-lg border border-gray-200 md:block">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-3">Invoice</th>
                  <th className="px-4 py-3">Cooperative</th>
                  <th className="px-4 py-3">Issued</th>
                  <th className="px-4 py-3">Due</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {rows.map((invoice) => (
                  <tr key={invoice.id}>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {invoice.id}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {invoice.clientName}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {formatDay(String(invoice.issuedOn).slice(0, 10))}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {formatDay(String(invoice.dueOn).slice(0, 10))}
                    </td>
                    <td className="px-4 py-3">
                      <Badge type={statusBadge(invoice.status)}>
                        {statusLabel(invoice.status)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right text-gray-900">
                      {formatMoney(invoice.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-4 space-y-3 md:hidden">
            {rows.map((invoice) => (
              <li
                key={invoice.id}
                className="rounded-lg border border-gray-200 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-gray-900">{invoice.id}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      {invoice.clientName}
                    </p>
                  </div>
                  <p className="font-medium text-gray-900">
                    {formatMoney(invoice.amount)}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <Badge type={statusBadge(invoice.status)}>
                    {statusLabel(invoice.status)}
                  </Badge>
                  <p className="text-xs text-gray-500">
                    Due {formatDay(String(invoice.dueOn).slice(0, 10))}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-sm text-gray-700">
            {rows.length} {rows.length === 1 ? 'invoice' : 'invoices'} ·{' '}
            {formatMoney(total)}
          </p>
        </>
      )}
    </div>
  )
}
