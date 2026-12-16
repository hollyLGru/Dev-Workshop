import { getPool } from '@/utils/db'
import { clients } from '@/constants/sampleData'

const clientSql = `
  select id, name, state, status, subscribers, notes
  from workshop_clients
`

export async function listClients() {
  const pool = await getPool()
  if (!pool) return clients

  const result = await pool.query(`${clientSql} order by name limit 100`)
  return result.rows
}

export async function getClient(id) {
  if (typeof id !== 'string' || !/^[a-z0-9-]{1,64}$/.test(id)) return null

  const pool = await getPool()
  if (!pool) return clients.find((client) => client.id === id) || null

  const result = await pool.query(`${clientSql} where id = $1`, [id])
  return result.rows[0] || null
}
