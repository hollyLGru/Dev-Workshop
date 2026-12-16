import { Pool } from 'pg'
import { connection } from 'next/server'
import dbConfig from '@/utils/dbConfig'

let pool

export function dataSource() {
  return process.env.DB_HOST ? 'database' : 'sample'
}

export async function getPool() {
  await connection()
  if (!process.env.DB_HOST) return null
  if (!pool) pool = new Pool(dbConfig())
  return pool
}
