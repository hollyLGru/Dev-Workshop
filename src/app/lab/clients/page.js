import ClientTable from '@/components/ClientTable'
import SampleNotice from '@/components/SampleNotice'
import { dataSource } from '@/utils/db'
import { listClients } from '@/utils/clients'

export const metadata = { title: 'Clients' }

export default async function ClientsPage() {
  const clients = await listClients()

  return (
    <div>
      <p className="text-sm font-medium text-blue-700">Lab · builds</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
        Clients
      </h1>
      <p className="mt-3 max-w-3xl text-gray-600">
        The page is a server component. It calls listClients and passes the rows
        into the table. Search is client state. A row opens a dynamic route.
      </p>
      <div className="mt-6">
        <SampleNotice source={dataSource()} />
        <ClientTable clients={clients} />
      </div>
    </div>
  )
}
