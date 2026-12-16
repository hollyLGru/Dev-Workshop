// Refuse a write from another site. A missing Sec-Fetch-Site header is
// allowed when Origin is present. A missing header with no Origin is refused.
export function crossSiteResponse(request) {
  const site = request.headers.get('sec-fetch-site')

  if (site && site !== 'same-origin' && site !== 'none') {
    return Response.json(
      { error: 'Cross-site request refused.' },
      { status: 403 }
    )
  }

  if (!site) {
    const origin = request.headers.get('origin')
    if (!origin || origin === 'null') {
      return Response.json(
        { error: 'Cross-site request refused.' },
        { status: 403 }
      )
    }
  }

  return null
}
