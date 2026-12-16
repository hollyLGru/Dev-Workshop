import { dataSource } from '@/utils/db'
import { listClients } from '@/utils/clients'
import requireUser from '@/utils/requireUser'

export async function GET() {
  const { response } = await requireUser()
  if (response) return response

  try {
    const clients = await listClients()
    return Response.json({ data: clients, source: dataSource() })
  } catch (err) {
    console.log(err)
    return Response.json({ error: 'Could not load clients.' }, { status: 500 })
  }
}
