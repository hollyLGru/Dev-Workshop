import { initAuth0 } from '@auth0/nextjs-auth0'
import baseUrl from '@/constants/baseUrl'

export function auth0Configured() {
  return Boolean(
    process.env.AUTH0_ISSUER_BASE_URL &&
      process.env.AUTH0_CLIENT_ID &&
      process.env.AUTH0_CLIENT_SECRET &&
      process.env.SESSION_COOKIE_SECRET
  )
}

// Same init builds keeps in src/utils/auth0.js. Skipped until the four
// secrets exist, so the course can boot with none of them.
const auth0 = auth0Configured()
  ? initAuth0({
      baseURL: baseUrl,
      issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL,
      clientID: process.env.AUTH0_CLIENT_ID,
      clientSecret: process.env.AUTH0_CLIENT_SECRET,
      secret: process.env.SESSION_COOKIE_SECRET,
      authorizationParams: {
        scope: 'openid profile',
      },
      routes: {
        callback: '/api/callback',
        postLogoutRedirect: '/',
      },
      session: {
        rollingDuration: 60 * 60 * 8,
      },
    })
  : null

export default auth0
