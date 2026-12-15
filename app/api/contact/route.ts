import { NextRequest, NextResponse } from 'next/server'
import { addLead } from '@/lib/leads-store'

interface ContactPayload {
  name?: string
  email?: string
  phone?: string
  serviceType?: string
  dimensions?: string
  weight?: string
  zipcode?: string
  message?: string
  sourceUrl?: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Receives lead data from ContactClient and ServiceQuoteForm,
 * sends the notification email via Resend, and forwards to Google Sheets if configured.
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload

    const name = (body.name || '').trim()
    const email = (body.email || '').trim()
    const phone = (body.phone || '').trim()

    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and phone are required.' },
        { status: 400 }
      )
    }

    const serviceType = body.serviceType || 'Specialty Shipping Quote'
    const dimensions = body.dimensions || 'Not provided'
    const weight = body.weight || 'Not provided'
    const zipcode = body.zipcode || 'Not provided'
    const message = body.message || 'No additional details provided.'
    const sourceUrl = body.sourceUrl || 'Unknown'

    const resendApiKey = process.env.RESEND_API_KEY
    if (!resendApiKey) {
      console.error('❌ RESEND_API_KEY is not configured')
      return NextResponse.json(
        { success: false, error: 'Email service is not configured.' },
        { status: 500 }
      )
    }

    const fromEmail =
      process.env.RESEND_FROM_EMAIL || 'Austin Crate & Freight <info@amarketology.com>'
    const toEmailsRaw =
      process.env.RESEND_TO_EMAIL || 'stephenhult90@gmail.com,hello@austincrate.com'
    const toEmails = toEmailsRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const bccEmailsRaw = process.env.RESEND_BCC_EMAIL ?? 'max@amarketology.com'
    const bccEmails = bccEmailsRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111827;">
        <h2 style="color: #059669; margin-bottom: 16px;">New Quote Request — Austin Crate &amp; Freight</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Name</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Email</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Phone</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Service</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(serviceType)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Dimensions</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(dimensions)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Weight</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(weight)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Destination ZIP</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(zipcode)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Source Page</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(sourceUrl)}</td></tr>
        </table>
        <div style="background: #f9fafb; padding: 14px; border-radius: 8px; border: 1px solid #e5e7eb;">
          <strong>Details / Notes:</strong>
          <p style="margin: 8px 0 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
    `

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: toEmails,
        ...(bccEmails.length > 0 ? { bcc: bccEmails } : {}),
        reply_to: email,
        subject: `New Quote Request: ${name} — ${serviceType}`,
        html,
      }),
    })

    if (!resendRes.ok) {
      const errText = await resendRes.text()
      console.error('❌ Resend API error:', resendRes.status, errText)
      return NextResponse.json(
        { success: false, error: 'Failed to send quote email.' },
        { status: 502 }
      )
    }

    // Save lead to local/admin pipeline store
    let savedLeadId: string | null = null
    try {
      const savedLead = addLead({
        customer: name,
        email,
        phone,
        city: zipcode,
        serviceType,
        item: message.slice(0, 120),
        dimensions,
        weight,
        sourceUrl,
        notes: message,
      })
      savedLeadId = savedLead.id
    } catch (leadErr) {
      console.error('⚠️ Failed to save lead to store:', leadErr)
    }

    // Forward to Google Sheets webhook if configured (best-effort, does not fail email delivery)
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL
    let sheetSaved = false
    if (webhookUrl) {
      try {
        const sheetRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            phone,
            serviceType,
            dimensions,
            weight,
            zipcode,
            message,
            sourceUrl,
          }),
        })
        sheetSaved = sheetRes.ok
        if (!sheetRes.ok) {
          console.error('⚠️ Google Sheets webhook returned', sheetRes.status)
        }
      } catch (sheetErr) {
        console.error('⚠️ Google Sheets webhook error:', sheetErr)
      }
    }

    return NextResponse.json({ success: true, emailSent: true, sheetSaved, leadId: savedLeadId })
  } catch (err) {
    console.error('❌ Contact API error:', err)
    return NextResponse.json({ success: false, error: 'Internal error' }, { status: 500 })
  }
}
