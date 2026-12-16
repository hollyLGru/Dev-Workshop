import getAuthenticatedUser from '@/utils/getAuthenticatedUser'

export default async function requireUser() {
  const user = await getAuthenticatedUser()
  if (!user) {
    return {
      user: null,
      response: Response.json(
        { error: 'You need a session.' },
        { status: 401 }
      ),
    }
  }
  return { user, response: null }
}
