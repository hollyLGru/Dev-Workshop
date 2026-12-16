'use client'

import { useState } from 'react'
import Button from '@/components/Button'

async function call(path, options) {
  const response = await fetch(path, options)
  const text = await response.text()
  let body = text
  try {
    body = JSON.stringify(JSON.parse(text), null, 2)
  } catch (err) {
    body = text
  }
  return { status: response.status, body }
}

export default function ApiTry() {
  const [output, setOutput] = useState('Choose a request.')
  const [busy, setBusy] = useState(false)

  async function run(label, path, options) {
    setBusy(true)
    setOutput(label)
    try {
      const result = await call(path, options)
      setOutput(`${label}\nHTTP ${result.status}\n\n${result.body}`)
    } catch (err) {
      setOutput(`${label}\nThe request failed.`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button
          type="button"
          color="primary"
          disabled={busy}
          onClick={() => run('GET /api/clients', '/api/clients')}
        >
          GET /api/clients
        </Button>
        <Button
          type="button"
          color="secondary"
          disabled={busy}
          onClick={() => run('GET /api/health', '/api/health')}
        >
          GET /api/health
        </Button>
        <Button
          type="button"
          color="yellow"
          disabled={busy}
          onClick={() =>
            run('POST /api/signups', '/api/signups', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name: '' }),
            })
          }
        >
          POST an empty signup
        </Button>
      </div>
      <pre className="mt-4 overflow-x-auto rounded-md bg-gray-900 p-4 text-xs leading-5 text-gray-100">
        {output}
      </pre>
    </div>
  )
}
