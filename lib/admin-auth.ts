import { NextRequest } from 'next/server'

export function isAdminAuthorized(req: NextRequest): boolean {
  const expectedEmail = (process.env.ADMIN_EMAIL || 'stephenhult90@gmail.com').trim().toLowerCase()
  const expectedPass = process.env.ADMIN_PASSCODE || '123456md'

  const providedEmail = (req.headers.get('x-admin-email') || '').trim().toLowerCase()
  const providedPass = req.headers.get('x-admin-passcode') || ''

  return providedEmail === expectedEmail && providedPass === expectedPass
}
