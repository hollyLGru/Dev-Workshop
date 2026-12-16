'use client'

import Button from '@/components/Button'

export default function Error({ reset }) {
  return (
    <>
      <p>There was an error fetching data</p>
      <div className="mt-3">
        <Button type="button" color="primary" onClick={() => reset()}>
          Try again
        </Button>
      </div>
    </>
  )
}
