import { signups } from '@/constants/sampleData'
import plans from '@/constants/plans'
import requireUser from '@/utils/requireUser'
import { crossSiteResponse } from '@/utils/sameOrigin'
import { validateSignup } from '@/utils/inputValidation'

const planLabels = Object.fromEntries(
  plans.map((plan) => [plan.value, plan.label])
)

export async function GET() {
  const { response } = await requireUser()
  if (response) return response

  return Response.json({ data: signups, source: 'sample' })
}

export async function POST(request) {
  const refused = crossSiteResponse(request)
  if (refused) return refused

  const { response } = await requireUser()
  if (response) return response

  const length = Number(request.headers.get('content-length') || 0)
  if (length > 20_000) {
    return Response.json(
      { error: 'That submission is too large.' },
      { status: 413 }
    )
  }

  let body
  try {
    body = await request.json()
  } catch (err) {
    return Response.json({ error: 'Send JSON.' }, { status: 400 })
  }

  const { errors, value } = validateSignup(body)
  if (Object.keys(errors).length) {
    return Response.json(
      { error: 'Check the highlighted fields.', errors },
      { status: 400 }
    )
  }

  return Response.json({
    data: {
      ...value,
      plan: planLabels[value.plan] || value.plan,
      receivedAt: new Date().toISOString(),
    },
  })
}
