import { NextRequest, NextResponse } from 'next/server'
import { addLead, readLeads, updateLead, Lead, LeadStatus } from '@/lib/leads-store'
import { isAdminAuthorized } from '@/lib/admin-auth'

const VALID_STATUSES: LeadStatus[] = [
  'Not Contacted',
  'Quoted',
  'Scheduled',
  'Crating',
  'Shipped',
  'Delivered',
  'Follow-Up Sent',
]

function normalizeSheetRow(row: Record<string, any>, idx: number): Lead {
  const customer = String(row.name || row.Name || row.customer || row.Customer || 'Unknown').trim()
  const email = String(row.email || row.Email || '').trim()
  const phone = String(row.phone || row.Phone || '').trim()
  const city = String(
    row['Dest Zip'] || row.zipcode || row.Zip || row.zip || row.city || row.City || 'Not provided'
  ).trim()
  const serviceType = String(
    row['Request Type'] || row.serviceType || row['Service Type'] || row.service || 'Specialty Shipping'
  ).trim()
  const message = String(row.message || row.Message || row.notes || row.Notes || '').trim()
  const dimensions = String(row.dimensions || row.Dimensions || 'Not provided').trim()
  const weight = String(row.weight || row.Weight || 'Not provided').trim()
  const createdAt = String(row.createdAt || row.timestamp || row.Timestamp || row.date || new Date().toISOString())
  const rawStatus = String(row.status || row.Status || 'Not Contacted') as LeadStatus
  const status: LeadStatus = VALID_STATUSES.includes(rawStatus) ? rawStatus : 'Not Contacted'
  const seq = String(idx + 1).padStart(3, '0')
  const cleanFirst = customer.split(/\s+/)[0].replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 8) || 'AUSTIN'

  const outreachRaw = row.outreach || row.Outreach || row.outreachSent
  const outreachSent =
    typeof outreachRaw === 'boolean'
      ? outreachRaw
      : String(outreachRaw || '').toLowerCase() === 'sent'

  return {
    id: String(row.id || `GS-${seq}`),
    createdAt,
    customer,
    email,
    phone,
    city,
    serviceType,
    item: message ? message.slice(0, 120) : serviceType,
    dimensions,
    weight,
    value: String(row.value || row.Value || 'TBD'),
    status,
    referralCode: String(row.referralCode || `${cleanFirst}-${seq}`),
    outreachSent,
    lastTemplateSent: row.lastTemplateSent ? String(row.lastTemplateSent) : null,
    lastEmailAt: row.lastEmailAt ? String(row.lastEmailAt) : null,
    sourceUrl: String(row.sourceUrl || row['Source URL'] || ''),
    notes: String(row.notes || row.Notes || message),
  }
}

async function fetchGoogleSheetLeads(): Promise<{ leads: Lead[]; connected: boolean; note?: string }> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL
  if (!webhookUrl) {
    return { leads: [], connected: false, note: 'GOOGLE_SHEETS_WEBHOOK_URL not set' }
  }

  try {
    const res = await fetch(webhookUrl, { method: 'GET', cache: 'no-store' })
    const text = await res.text()
    try {
      const parsed = JSON.parse(text)
      const rows = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed.leads)
          ? parsed.leads
          : Array.isArray(parsed.data)
            ? parsed.data
            : Array.isArray(parsed.rows)
              ? parsed.rows
              : []
      const mapped = rows
        .filter((r: any) => r && (r.email || r.Email || r.name || r.Name || r.customer || r.Customer))
        .map((r: any, idx: number) => normalizeSheetRow(r, idx))
        .sort((a: Lead, b: Lead) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      return { leads: mapped, connected: true }
    } catch {
      return {
        leads: [],
        connected: false,
        note: 'Google Sheet webhook is write-only (add a doGet JSON handler in Apps Script to pull historical rows).',
      }
    }
  } catch (err) {
    console.error('Google Sheet fetch error:', err)
    return { leads: [], connected: false, note: 'Could not reach Google Sheet webhook' }
  }
}

export async function GET(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const localLeads = readLeads()
  const sheet = await fetchGoogleSheetLeads()

  // Merge Google Sheet leads + local leads (dedupe by email + item/createdAt, local status wins)
  const seen = new Set(localLeads.map((l) => `${l.email.toLowerCase()}::${l.item.slice(0, 40)}`))
  const merged = [...localLeads]
  for (const sl of sheet.leads) {
    const key = `${sl.email.toLowerCase()}::${sl.item.slice(0, 40)}`
    if (!seen.has(key)) {
      seen.add(key)
      merged.push(sl)
    }
  }

  return NextResponse.json({
    leads: merged,
    sheetConnected: sheet.connected,
    sheetNote: sheet.note || null,
  })
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const body = await req.json()
    if (!body.customer || !body.email || !body.phone) {
      return NextResponse.json(
        { error: 'Customer name, email, and phone are required.' },
        { status: 400 }
      )
    }
    const lead = addLead({
      customer: String(body.customer),
      email: String(body.email),
      phone: String(body.phone),
      city: body.city ? String(body.city) : 'Austin, TX',
      serviceType: body.serviceType ? String(body.serviceType) : 'Phone / Manual Quote',
      item: body.item ? String(body.item) : '',
      dimensions: body.dimensions ? String(body.dimensions) : '',
      weight: body.weight ? String(body.weight) : '',
      value: body.value ? String(body.value) : 'TBD',
      notes: body.notes ? String(body.notes) : '',
      sourceUrl: '/admin',
    })
    return NextResponse.json({ lead })
  } catch (err) {
    console.error('Admin POST lead error:', err)
    return NextResponse.json({ error: 'Failed to create lead' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const body = await req.json()
    if (!body.id) {
      return NextResponse.json({ error: 'Lead id is required.' }, { status: 400 })
    }
    const updated = updateLead(
      String(body.id),
      {
        ...(body.status ? { status: body.status as LeadStatus } : {}),
        ...(body.notes !== undefined ? { notes: String(body.notes) } : {}),
        ...(body.value !== undefined ? { value: String(body.value) } : {}),
        ...(body.city !== undefined ? { city: String(body.city) } : {}),
        ...(body.item !== undefined ? { item: String(body.item) } : {}),
        ...(body.referredBy !== undefined ? { referredBy: String(body.referredBy) } : {}),
        ...(body.referralsMade !== undefined ? { referralsMade: Number(body.referralsMade) } : {}),
        ...(body.creditOwed !== undefined ? { creditOwed: Number(body.creditOwed) } : {}),
      },
      body.lead
    )
    if (!updated) {
      return NextResponse.json({ error: 'Lead not found.' }, { status: 404 })
    }

    // Push status/value/notes update back to Google Sheet
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL
    if (webhookUrl && updated.email) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'update',
            email: updated.email,
            status: updated.status,
            value: updated.value,
            notes: updated.notes,
          }),
        })
      } catch (err) {
        console.error('⚠️ Google Sheet update error:', err)
      }
    }

    return NextResponse.json({ lead: updated })
  } catch (err) {
    console.error('Admin PATCH lead error:', err)
    return NextResponse.json({ error: 'Failed to update lead' }, { status: 500 })
  }
}
