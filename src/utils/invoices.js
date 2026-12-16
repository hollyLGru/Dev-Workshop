import { getPool } from '@/utils/db'
import { invoices } from '@/constants/sampleData'

function asIsoDay(value) {
  if (!value) return ''
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return String(value).slice(0, 10)
}

export async function listInvoices() {
  const pool = await getPool()
  if (!pool) return invoices

  const result = await pool.query(
    `select id,
            client_id as "clientId",
            client_name as "clientName",
            issued_on as "issuedOn",
            due_on as "dueOn",
            amount,
            status
     from workshop_invoices
     order by issued_on desc
     limit 100`
  )

  return result.rows.map((row) => ({
    ...row,
    issuedOn: asIsoDay(row.issuedOn),
    dueOn: asIsoDay(row.dueOn),
    amount: Number(row.amount),
  }))
}
