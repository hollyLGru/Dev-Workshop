import { NextResponse } from 'next/server'

// Next 16 names this file proxy.js. Next 15 apps still call it middleware.js.
// builds and signup-connect export middleware from src/middleware.js.
// PAID and api export proxy from src/proxy.js, and PAID's file also rewrites
// /api/proxy to the shared API. This course only marks the response so a
// lesson can show that the file ran. It does not send the request anywhere.
export function proxy() {
  const response = NextResponse.next()
  response.headers.set('x-workshop-proxy', 'app-router')
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.svg).*)'],
}
