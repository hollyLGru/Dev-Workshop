export function GET() {
  return Response.json({
    ok: true,
    app: 'workshop',
    router: 'app',
  })
}
