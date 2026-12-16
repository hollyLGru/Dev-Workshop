import { dataSource } from '@/utils/db'
import { listInvoices } from '@/utils/invoices'
import requireUser from '@/utils/requireUser'

export async function GET() {
  const { response } = await requireUser()
  if (response) return response

  try {
    const invoices = await listInvoices()
    return Response.json({ data: invoices, source: dataSource() })
  } catch (err) {
    console.log(err)
    return Response.json({ error: 'Could not load invoices.' }, { status: 500 })
  }
}
