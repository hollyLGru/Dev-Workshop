import Link from 'next/link'
import Alert from '@/components/Alert'
import Badge from '@/components/Badge'
import Card from '@/components/Card'
import { getClient } from '@/utils/clients'
import { formatCount } from '@/utils/format'
import { statusBadge, statusLabel } from '@/components/status'

export async function generateMetadata({ params }) {
  const { id } = await params
  const client = await getClient(id)
  return { title: client ? client.name : 'Client' }
}

export default async function ClientPage({ params }) {
  const { id } = await params
  const client = await getClient(id)
  if (!client) {
    return (
      <Alert type="warning">
        <p className="font-medium">That client is not on file.</p>
        <Link href="/lab/clients" className="mt-2 inline-block underline">
          Back to clients
        </Link>
      </Alert>
    )
  }

  return (
    <div>
      <Link
        href="/lab/clients"
        className="text-sm font-medium text-blue-700 hover:text-blue-800"
      >
        All clients
      </Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
          {client.name}
        </h1>
        <Badge type={statusBadge(client.status)}>
          {statusLabel(client.status)}
        </Badge>
      </div>
      <Card>
        <dl className="grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-gray-500">State</dt>
            <dd className="mt-1 text-gray-900">{client.state}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Subscribers</dt>
            <dd className="mt-1 text-gray-900">
              {formatCount(client.subscribers)}
            </dd>
          </div>
          <div>
            <dt className="text-gray-500">Id</dt>
            <dd className="mt-1 font-mono text-gray-900">{client.id}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm leading-6 text-gray-700">{client.notes}</p>
      </Card>
    </div>
  )
}
