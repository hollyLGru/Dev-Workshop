import { connection } from 'next/server'
import auth0, { auth0Configured } from '@/utils/auth0'
import classroomUser from '@/constants/classroomUser'

function domainOf(value) {
  if (typeof value !== 'string' || !value.includes('@')) return ''
  return value.split('@')[1]
}

export function normalizeUser(user) {
  if (!user) return null

  const roles = Array.isArray(user['https://conexon.com/roles'])
    ? user['https://conexon.com/roles']
    : Array.isArray(user.roles)
    ? user.roles
    : []

  const clientsClaim = user['https://conexon.com/clients']
  const clients =
    typeof clientsClaim === 'string'
      ? clientsClaim
          .split(',')
          .map((client) => client.trim())
          .filter(Boolean)
      : Array.isArray(user.clients)
      ? user.clients
      : []

  const email = user['https://conexon.com/email'] || user.email || ''
  const name = user.name || ''

  return {
    name,
    email,
    roles,
    clients,
    trainee: user['https://conexon.com/trainee'] ?? user.trainee ?? false,
    lead: user['https://conexon.com/lead'] ?? user.lead ?? false,
    contractor:
      user['https://conexon.com/contractor'] ?? user.contractor ?? null,
    isAdminUser: roles.includes('admin'),
    isConexonEmployee:
      domainOf(name) === 'conexon.us' || domainOf(email) === 'conexon.us',
  }
}

export default async function getAuthenticatedUser() {
  await connection()

  if (!auth0Configured() || !auth0) {
    return normalizeUser(classroomUser)
  }

  try {
    const session = await auth0.getSession()
    return normalizeUser(session ? session.user : null)
  } catch (err) {
    console.log(err)
    return null
  }
}
