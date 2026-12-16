'use client'

import useProgress from '@/hooks/useProgress'
import Button from '@/components/Button'

export default function MarkDone({ slug }) {
  const { done, mark, ready } = useProgress()
  const complete = ready && done[slug]

  return (
    <div className="mt-10">
      <Button
        type="button"
        color={complete ? 'secondary' : 'primary'}
        disabled={!ready}
        onClick={() => mark(slug)}
      >
        {complete ? 'Completed. Click to undo.' : 'Mark lesson done'}
      </Button>
    </div>
  )
}
