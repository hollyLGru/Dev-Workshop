import InvoiceBrowser from '@/components/InvoiceBrowser'

export const metadata = { title: 'Invoices' }

export default function InvoicesPage() {
  return (
    <div>
      <p className="text-sm font-medium text-blue-700">Lab · PAID</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
        Invoices
      </h1>
      <p className="mt-3 max-w-3xl text-gray-600">
        The list is a client component. It loads rows from GET /api/invoices,
        filters them with React Select, and formats the dates with Luxon.
      </p>
      <div className="mt-6">
        <InvoiceBrowser />
      </div>
    </div>
  )
}
