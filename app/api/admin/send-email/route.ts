import { NextRequest, NextResponse } from 'next/server'
import { updateLead } from '@/lib/leads-store'
import { isAdminAuthorized } from '@/lib/admin-auth'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/**
 * Sends delivery notifications, review requests, and referral follow-ups
 * directly to a customer via Resend from the /admin dashboard.
 */
export async function POST(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { leadId, lead, templateId, to, subject, body } = await req.json()

    if (!to || !subject || !body) {
      return NextResponse.json(
        { error: 'Recipient, subject, and body are required.' },
        { status: 400 }
      )
    }

    const resendApiKey = process.env.RESEND_API_KEY
    if (!resendApiKey) {
      return NextResponse.json(
        { error: 'RESEND_API_KEY is not configured on the server.' },
        { status: 500 }
      )
    }

    const fromEmail =
      process.env.RESEND_FROM_EMAIL || 'Austin Crate & Freight <info@amarketology.com>'
    const bccEmails = (process.env.RESEND_BCC_EMAIL ?? 'max@amarketology.com')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111827; line-height: 1.6;">
        <div style="white-space: pre-wrap; font-size: 15px;">${escapeHtml(String(body))}</div>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
        <p style="font-size: 12px; color: #6b7280;">
          Austin Crate &amp; Freight · 3112 Windsor Rd, Austin, TX 78703 · (512) 551-9661
        </p>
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
        to: [String(to).trim()],
        ...(bccEmails.length > 0 ? { bcc: bccEmails } : {}),
        reply_to: 'hello@austincrate.com',
        subject: String(subject),
        html,
      }),
    })

    if (!resendRes.ok) {
      const errText = await resendRes.text()
      console.error('❌ Resend outreach error:', resendRes.status, errText)
      return NextResponse.json(
        { error: 'Failed to send email via Resend.' },
        { status: 502 }
      )
    }

    let updatedLead = null
    const nextStatus = templateId === 'delivery' ? 'Delivered' : 'Follow-Up Sent'
    if (leadId) {
      updatedLead = updateLead(
        String(leadId),
        {
          outreachSent: true,
          lastTemplateSent: templateId ? String(templateId) : 'custom',
          lastEmailAt: new Date().toISOString(),
          status: nextStatus,
        },
        lead
      )
    }

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL
    if (webhookUrl && to) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'update',
            email: String(to).trim(),
            status: nextStatus,
            outreachSent: true,
          }),
        })
      } catch (err) {
        console.error('⚠️ Google Sheet outreach sync error:', err)
      }
    }

    return NextResponse.json({ success: true, lead: updatedLead })
  } catch (err) {
    console.error('❌ Admin send-email error:', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
