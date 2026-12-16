import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthorized } from '@/lib/admin-auth'

export interface ResendInboundEmail {
  id: string
  from: string
  to: string[]
  subject: string
  created_at: string
  text?: string
  html?: string
}

/**
 * Fetches inbound customer replies from Resend's Receiving API
 * (https://api.resend.com/emails/receiving).
 */
export async function GET(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const resendApiKey = process.env.RESEND_API_KEY
  if (!resendApiKey) {
    return NextResponse.json({
      emails: [],
      receivingEnabled: false,
      note: 'RESEND_API_KEY is not configured.',
    })
  }

  try {
    const res = await fetch('https://api.resend.com/emails/receiving', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
      },
      cache: 'no-store',
    })

    if (!res.ok) {
      return NextResponse.json({
        emails: [],
        receivingEnabled: false,
        note: 'Enable Inbound Receiving on your domain in Resend to see customer replies here.',
      })
    }

    const data = await res.json()
    const emails: ResendInboundEmail[] = Array.isArray(data?.data) ? data.data : []

    return NextResponse.json({
      emails,
      receivingEnabled: true,
      note: null,
    })
  } catch (err) {
    console.error('Resend inbox fetch error:', err)
    return NextResponse.json({
      emails: [],
      receivingEnabled: false,
      note: 'Could not reach Resend Receiving API.',
    })
  }
}
