const plans = new Set(['100', '500', '1000', '2000'])
const states = new Set([
  'AL',
  'AK',
  'AZ',
  'AR',
  'CA',
  'CO',
  'CT',
  'DE',
  'DC',
  'FL',
  'GA',
  'HI',
  'ID',
  'IL',
  'IN',
  'IA',
  'KS',
  'KY',
  'LA',
  'ME',
  'MD',
  'MA',
  'MI',
  'MN',
  'MS',
  'MO',
  'MT',
  'NE',
  'NV',
  'NH',
  'NJ',
  'NM',
  'NY',
  'NC',
  'ND',
  'OH',
  'OK',
  'OR',
  'PA',
  'RI',
  'SC',
  'SD',
  'TN',
  'TX',
  'UT',
  'VT',
  'VA',
  'WA',
  'WV',
  'WI',
  'WY',
])

function text(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export function validateSignup(input) {
  const errors = {}
  const name = text(input?.name)
  const email = text(input?.email)
  const address = text(input?.address)
  const state = text(input?.state)
  const plan = text(input?.plan)
  const notes = text(input?.notes)
  const attachmentName = text(input?.attachmentName)

  if (!name) errors.name = 'Name is required'
  else if (name.length > 80) errors.name = 'Keep the name under 80 characters'

  if (!email) errors.email = 'Email is required'
  else if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter an email address'
  }

  if (!address) errors.address = 'Service address is required'
  else if (address.length > 160) {
    errors.address = 'Keep the address under 160 characters'
  }

  if (!state || !states.has(state)) errors.state = 'Choose a state'
  if (!plan || !plans.has(plan)) errors.plan = 'Choose a plan'

  if (notes.length > 500) errors.notes = 'Keep notes under 500 characters'

  if (attachmentName.length > 120) {
    errors.attachmentName = 'That file name is too long'
  } else if (/[\\/]/.test(attachmentName)) {
    errors.attachmentName = 'Send the file name, not a path.'
  }

  return {
    errors,
    value: { name, email, address, state, plan, notes, attachmentName },
  }
}
