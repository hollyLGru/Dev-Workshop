// Server and client need an absolute origin for Auth0. builds hardcodes its
// production domain when VERCEL_ENV is production. This course reads
// APP_BASE_URL instead, and falls back to localhost for `yarn dev`.

let baseUrl

if (typeof window !== 'undefined') {
  baseUrl = window.location.origin
} else if (process.env.APP_BASE_URL) {
  baseUrl = process.env.APP_BASE_URL
} else if (
  process.env.VERCEL_ENV === 'preview' &&
  process.env.VERCEL_BRANCH_URL
) {
  baseUrl = `https://${process.env.VERCEL_BRANCH_URL}`
} else {
  baseUrl = 'http://localhost:3000'
}

export default baseUrl
