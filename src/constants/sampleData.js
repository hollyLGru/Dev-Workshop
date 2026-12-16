// Fictional cooperatives for the course. These are not production records.
export const clients = [
  {
    id: 'north-valley',
    name: 'North Valley Electric Cooperative',
    state: 'Iowa',
    status: 'active',
    subscribers: 1240,
    notes:
      'Construction is finished on the first three substations. Drops are still open in the north zone.',
  },
  {
    id: 'prairie-ridge',
    name: 'Prairie Ridge Cooperative',
    state: 'Kansas',
    status: 'construction',
    subscribers: 860,
    notes:
      'Mainline is spliced. The crew is working laterals off the county road.',
  },
  {
    id: 'cedar-creek',
    name: 'Cedar Creek Connect',
    state: 'Georgia',
    status: 'design',
    subscribers: 0,
    notes: 'Design only. No subscribers until the first cabinet is placed.',
  },
  {
    id: 'high-plains',
    name: 'High Plains Power',
    state: 'Nebraska',
    status: 'active',
    subscribers: 2015,
    notes: 'Fully active. Invoices for the last mile are in review.',
  },
]

export const invoices = [
  {
    id: 'NV-1042',
    clientId: 'north-valley',
    clientName: 'North Valley Electric Cooperative',
    issuedOn: '2026-02-03',
    dueOn: '2026-03-05',
    amount: 18400,
    status: 'draft',
  },
  {
    id: 'PR-2210',
    clientId: 'prairie-ridge',
    clientName: 'Prairie Ridge Cooperative',
    issuedOn: '2026-01-14',
    dueOn: '2026-02-13',
    amount: 6250,
    status: 'submitted',
  },
  {
    id: 'HP-1188',
    clientId: 'high-plains',
    clientName: 'High Plains Power',
    issuedOn: '2025-12-09',
    dueOn: '2026-01-08',
    amount: 42900,
    status: 'approved',
  },
  {
    id: 'NV-1048',
    clientId: 'north-valley',
    clientName: 'North Valley Electric Cooperative',
    issuedOn: '2025-11-20',
    dueOn: '2025-12-20',
    amount: 3175,
    status: 'paid',
  },
  {
    id: 'CC-014',
    clientId: 'cedar-creek',
    clientName: 'Cedar Creek Connect',
    issuedOn: '2026-03-01',
    dueOn: '2026-03-31',
    amount: 9800,
    status: 'draft',
  },
]

export const signups = [
  {
    id: 'sample-ellis',
    name: 'Maria Ellis',
    email: 'maria.ellis@example.com',
    address: '120 Oak Street',
    state: 'IA',
    plan: '1 Gig',
    notes: 'Prefers a weekday install.',
    attachmentName: '',
  },
  {
    id: 'sample-porter',
    name: 'Sam Porter',
    email: 'sam.porter@example.com',
    address: '88 County Road 4',
    state: 'KS',
    plan: '500 Mbps',
    notes: '',
    attachmentName: 'utility-bill.pdf',
  },
]
