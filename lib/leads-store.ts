import fs from 'fs'
import path from 'path'

export type LeadStatus =
  | 'Not Contacted'
  | 'Quoted'
  | 'Scheduled'
  | 'Crating'
  | 'Shipped'
  | 'Delivered'
  | 'Follow-Up Sent'

export interface Lead {
  id: string
  createdAt: string
  customer: string
  email: string
  phone: string
  city: string
  serviceType: string
  item: string
  dimensions: string
  weight: string
  value: string
  status: LeadStatus
  referralCode: string
  referredBy?: string
  referralsMade?: number
  creditOwed?: number
  outreachSent: boolean
  lastTemplateSent: string | null
  lastEmailAt: string | null
  sourceUrl: string
  notes: string
}

const DATA_PATH = path.join(process.cwd(), 'data', 'leads.json')
const TMP_PATH = '/tmp/austin-crate-leads.json'

function getWritablePath(): string {
  try {
    const dir = path.dirname(DATA_PATH)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
    fs.accessSync(dir, fs.constants.W_OK)
    return DATA_PATH
  } catch {
    return TMP_PATH
  }
}

export function readLeads(): Lead[] {
  const filePath = fs.existsSync(DATA_PATH)
    ? DATA_PATH
    : fs.existsSync(TMP_PATH)
      ? TMP_PATH
      : null

  if (!filePath) return []

  try {
    const raw = fs.readFileSync(filePath, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeLeads(leads: Lead[]): void {
  const target = getWritablePath()
  fs.writeFileSync(target, JSON.stringify(leads, null, 2), 'utf8')
}

function makeReferralCode(name: string, idSuffix: string): string {
  const clean = name
    .trim()
    .split(/\s+/)[0]
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 8)
  return `${clean || 'AUSTIN'}-${idSuffix}`
}

export function addLead(input: {
  customer: string
  email: string
  phone: string
  city?: string
  serviceType?: string
  item?: string
  dimensions?: string
  weight?: string
  value?: string
  sourceUrl?: string
  notes?: string
}): Lead {
  const leads = readLeads()
  const seq = String(leads.length + 1).padStart(3, '0')
  const year = new Date().getFullYear()
  const id = `ACF-${year}-${seq}`

  const newLead: Lead = {
    id,
    createdAt: new Date().toISOString(),
    customer: input.customer,
    email: input.email,
    phone: input.phone,
    city: input.city || 'Not provided',
    serviceType: input.serviceType || 'Specialty Shipping',
    item: input.item || input.serviceType || 'Custom Crate / Freight',
    dimensions: input.dimensions || 'Not provided',
    weight: input.weight || 'Not provided',
    value: input.value || 'TBD',
    status: 'Not Contacted',
    referralCode: makeReferralCode(input.customer, seq),
    outreachSent: false,
    lastTemplateSent: null,
    lastEmailAt: null,
    sourceUrl: input.sourceUrl || '',
    notes: input.notes || '',
  }

  leads.unshift(newLead)
  writeLeads(leads)
  return newLead
}

export function updateLead(
  id: string,
  patch: Partial<
    Pick<
      Lead,
      | 'status'
      | 'notes'
      | 'value'
      | 'outreachSent'
      | 'lastTemplateSent'
      | 'lastEmailAt'
      | 'city'
      | 'item'
      | 'referredBy'
      | 'referralsMade'
      | 'creditOwed'
    >
  >,
  fallbackLead?: Partial<Lead>
): Lead | null {
  const leads = readLeads()
  let idx = leads.findIndex((l) => l.id === id)
  if (idx === -1 && fallbackLead?.email) {
    idx = leads.findIndex((l) => l.email.toLowerCase() === fallbackLead.email!.toLowerCase())
  }
  if (idx === -1) {
    if (!fallbackLead) return null
    const created: Lead = {
      id,
      createdAt: fallbackLead.createdAt || new Date().toISOString(),
      customer: fallbackLead.customer || 'Customer',
      email: fallbackLead.email || '',
      phone: fallbackLead.phone || '',
      city: fallbackLead.city || 'Not provided',
      serviceType: fallbackLead.serviceType || 'Specialty Shipping',
      item: fallbackLead.item || fallbackLead.serviceType || 'Custom Crate / Freight',
      dimensions: fallbackLead.dimensions || 'Not provided',
      weight: fallbackLead.weight || 'Not provided',
      value: fallbackLead.value || 'TBD',
      status: fallbackLead.status || 'Not Contacted',
      referralCode: fallbackLead.referralCode || makeReferralCode(fallbackLead.customer || 'AUSTIN', '001'),
      outreachSent: Boolean(fallbackLead.outreachSent),
      lastTemplateSent: fallbackLead.lastTemplateSent || null,
      lastEmailAt: fallbackLead.lastEmailAt || null,
      sourceUrl: fallbackLead.sourceUrl || '',
      notes: fallbackLead.notes || '',
      ...patch,
    }
    leads.unshift(created)
    writeLeads(leads)
    return created
  }

  leads[idx] = { ...leads[idx], ...patch }
  writeLeads(leads)
  return leads[idx]
}
