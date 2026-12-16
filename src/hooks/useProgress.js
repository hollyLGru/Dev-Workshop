'use client'

import usePersistedState from '@/hooks/usePersistedState'

export default function useProgress() {
  const [done, setDone, ready] = usePersistedState('workshop-progress', {})

  function mark(slug) {
    setDone((current) => ({
      ...current,
      [slug]: !current[slug],
    }))
  }

  return { done, mark, ready }
}
