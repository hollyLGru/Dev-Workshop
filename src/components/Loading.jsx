'use client'

import { ThreeDots } from 'react-loader-spinner'

export default function Loading({
  message = 'Loading...',
  color = '#004ebf',
  compact = false,
}) {
  const body = (
    <>
      <ThreeDots color={color} height={40} width={40} />
      <p className="mt-4 text-gray-600">{message}</p>
    </>
  )

  if (compact) {
    return (
      <div className="flex flex-col items-center justify-center rounded border border-gray-200 py-16 shadow-sm">
        {body}
      </div>
    )
  }

  return (
    <div className="mx-4">
      <div className="mt-8 flex h-screen w-full flex-col">
        <div className="flex h-5/6 flex-col items-center justify-center rounded border border-gray-200 shadow-sm">
          {body}
        </div>
      </div>
    </div>
  )
}
