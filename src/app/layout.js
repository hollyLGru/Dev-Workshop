import React from 'react'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'react-hot-toast'
import StandardLayout from '@/components/layouts/Standard'
import Alert from '@/components/Alert'
import Header from '@/components/Nav/Header'
import RouteProgress from '@/components/RouteProgress'
import getAuthenticatedUser from '@/utils/getAuthenticatedUser'
import '../css/styles.css'

export const metadata = {
  title: {
    default: 'Workshop',
    template: '%s · Workshop',
  },
  description:
    'The course for new Conexon developers. Same folders and plugins as builds, PAID, signup, and api, using the App Router only.',
}

export default async function RootLayout({ children }) {
  if (process.env.NEXT_PUBLIC_MAINTENANCE === 'true') {
    return (
      <html lang="en">
        <body>
          <div className="mx-4 mt-12 max-w-xl md:mx-auto">
            <Alert type="important">
              <p className="text-lg font-medium">Maintenance underway</p>
              <p className="mt-2">
                Workshop is briefly offline. Check back soon.
              </p>
            </Alert>
          </div>
        </body>
      </html>
    )
  }

  const user = await getAuthenticatedUser()

  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">
        <RouteProgress />
        <div className="m-2 max-w-7xl sm:mx-auto sm:px-6 lg:px-8">
          <Header user={user} />
          {user ? null : (
            <Alert type="warning">
              Auth0 is configured and there is no session. The course stays open
              so you can keep reading. builds would send you to login here.
            </Alert>
          )}
          <StandardLayout>{children}</StandardLayout>
          <Analytics />
          <Toaster
            position="top-center"
            toastOptions={{
              style: { background: '#F9FAFB' },
            }}
          />
        </div>
      </body>
    </html>
  )
}
