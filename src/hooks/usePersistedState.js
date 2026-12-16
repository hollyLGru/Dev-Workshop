'use client'

import { useEffect, useState } from 'react'

export default function usePersistedState(key, initial) {
  const [value, setValue] = useState(initial)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key)
      if (stored != null) setValue(JSON.parse(stored))
    } catch (err) {
      console.log(err)
    }
    setReady(true)
  }, [key])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      console.log(err)
    }
  }, [key, ready, value])

  return [value, setValue, ready]
}
