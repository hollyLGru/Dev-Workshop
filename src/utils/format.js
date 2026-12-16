import { DateTime } from 'luxon'

export function formatMoney(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatDay(iso) {
  const day = DateTime.fromISO(iso)
  if (!day.isValid) return ''
  return day.toFormat('MMM d, yyyy')
}

export function formatCount(value) {
  return new Intl.NumberFormat('en-US').format(Number(value) || 0)
}
