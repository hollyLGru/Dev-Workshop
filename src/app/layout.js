import React from 'react'
import StandardLayout from '@/components/layouts/Standard'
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



  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">

          <StandardLayout>{children}</StandardLayout>
          
      </body>
    </html>
  )
}
