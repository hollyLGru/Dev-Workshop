export function statusBadge(status) {
  if (status === 'active' || status === 'paid') return 'success'
  if (status === 'construction' || status === 'submitted') return 'warning'
  if (status === 'approved') return 'info'
  if (status === 'design' || status === 'draft') return 'disabled'
  return 'disabled'
}

export function statusLabel(status) {
  if (typeof status !== 'string' || !status) return 'Unknown'
  return status.charAt(0).toUpperCase() + status.slice(1)
}
