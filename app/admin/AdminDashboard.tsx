'use client'

import { useState, useCallback } from 'react'
import type { Lead, LeadStatus } from '@/lib/leads-store'

const STATUS_COLORS: Record<LeadStatus, string> = {
  Quoted: 'bg-gray-100 text-gray-700 border border-gray-200',
  Scheduled: 'bg-blue-50 text-blue-700 border border-blue-200',
  Crating: 'bg-amber-50 text-amber-700 border border-amber-200',
  Shipped: 'bg-purple-50 text-purple-700 border border-purple-200',
  Delivered: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'Follow-Up Sent': 'bg-teal-50 text-teal-700 border border-teal-200',
}

const PIPELINE: LeadStatus[] = [
  'Quoted',
  'Scheduled',
  'Crating',
  'Shipped',
  'Delivered',
  'Follow-Up Sent',
]

const EMAIL_TEMPLATES = [
  {
    id: 'delivery',
    label: '📦 Delivery Notification',
    subject: 'Your Austin Crate shipment has arrived — opening instructions',
    body: `Hi [NAME],

Great news — your [ITEM] has been delivered! A quick note on safely opening your crate:

1. Use a screwdriver on the screw-closure lid rather than a pry bar
2. Remove the top foam layer first and set aside
3. Inspect the item before signing any freight paperwork

If anything looks off, call us immediately at (512) 551-9661.

— Steven & the Austin Crate team`,
  },
  {
    id: 'review',
    label: '⭐ Review + Referral Request',
    subject: 'How did we do with your shipment? (30 seconds)',
    body: `Hi [NAME],

We hope [ITEM] is right where it belongs.

If we took good care of you, we would be grateful for a quick Google review — it takes 30 seconds and helps a local Austin shop grow:
https://g.page/r/austincrate/review

Also, your personal referral code is [CODE] — anyone you refer gets $50 off their first crate or shipment, and you get $50 credit toward your next one.

Thanks for trusting us with something valuable.

— Steven Hult, Austin Crate & Freight
(512) 551-9661`,
  },
  {
    id: 'referral',
    label: '🤝 Referral Follow-Up',
    subject: 'Know anyone else who needs a custom crate or freight?',
    body: `Hi [NAME],

Just a quick note — your referral code [CODE] is active.

Anyone you send our way gets $50 off their first shipment, and you receive $50 credit toward your next one.

Interior designers, antique collectors, galleries, or friends relocating to Austin — if they have something heavy, fragile, or oddly shaped that needs shipping properly, we would love to help.

Reply anytime or call (512) 551-9661.

— Austin Crate & Freight`,
  },
]

function fillTemplate(text: string, lead: Lead): string {
  const firstName = lead.customer.trim().split(/\s+/)[0] || 'there'
  return text
    .replace(/\[NAME\]/g, firstName)
    .replace(/\[ITEM\]/g, lead.item || 'shipment')
    .replace(/\[CODE\]/g, lead.referralCode)
}

function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string
  value: string
  sub: string
  accent: string
}) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
      <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${accent}`}>{label}</p>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-sm text-gray-400">{sub}</p>
    </div>
  )
}

export default function AdminDashboard() {
  const [authed, setAuthed] = useState(false)
  const [loginEmail, setLoginEmail] = useState('')
  const [pw, setPw] = useState('')
  const [pwError, setPwError] = useState(false)
  const [loading, setLoading] = useState(false)

  const [leads, setLeads] = useState<Lead[]>([])
  const [sheetConnected, setSheetConnected] = useState<boolean | null>(null)
  const [sheetNote, setSheetNote] = useState<string | null>(null)
  const [selected, setSelected] = useState<Lead | null>(null)
  const [activeTab, setActiveTab] = useState<'pipeline' | 'outreach' | 'templates'>('pipeline')
  const [searchQ, setSearchQ] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('ALL')

  // Email composer state
  const [templateIdx, setTemplateIdx] = useState(0)
  const [emailSubject, setEmailSubject] = useState('')
  const [emailBody, setEmailBody] = useState('')
  const [sendingEmail, setSendingEmail] = useState(false)
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  // Manual lead modal
  const [showAddModal, setShowAddModal] = useState(false)
  const [newLead, setNewLead] = useState({
    customer: '',
    email: '',
    phone: '',
    city: 'Austin, TX',
    item: '',
    dimensions: '',
    weight: '',
    value: '',
    notes: '',
  })

  const showToast = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text })
    setTimeout(() => setToast(null), 4000)
  }

  const fetchLeads = useCallback(async (email: string, passcode: string) => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/leads', {
        headers: {
          'x-admin-email': email,
          'x-admin-passcode': passcode,
        },
      })
      if (res.status === 401) {
        setPwError(true)
        setAuthed(false)
        return
      }
      const data = await res.json()
      setLeads(data.leads || [])
      setSheetConnected(Boolean(data.sheetConnected))
      setSheetNote(data.sheetNote || null)
      setAuthed(true)
      setPwError(false)
    } catch {
      showToast('err', 'Failed to load leads.')
    } finally {
      setLoading(false)
    }
  }, [])

  const openLead = (lead: Lead, initialTemplateIdx = 0) => {
    setSelected(lead)
    setTemplateIdx(initialTemplateIdx)
    const tpl = EMAIL_TEMPLATES[initialTemplateIdx]
    setEmailSubject(fillTemplate(tpl.subject, lead))
    setEmailBody(fillTemplate(tpl.body, lead))
  }

  const selectTemplateForLead = (idx: number, lead: Lead) => {
    setTemplateIdx(idx)
    const tpl = EMAIL_TEMPLATES[idx]
    setEmailSubject(fillTemplate(tpl.subject, lead))
    setEmailBody(fillTemplate(tpl.body, lead))
  }

  const updateLeadField = async (
    id: string,
    patch: Partial<Pick<Lead, 'status' | 'notes' | 'value'>>
  ) => {
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-email': loginEmail,
          'x-admin-passcode': pw,
        },
        body: JSON.stringify({ id, ...patch }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)))
      if (selected?.id === id) setSelected(data.lead)
      showToast('ok', 'Lead updated.')
    } catch {
      showToast('err', 'Could not update lead.')
    }
  }

  const sendResendEmail = async () => {
    if (!selected) return
    setSendingEmail(true)
    try {
      const tpl = EMAIL_TEMPLATES[templateIdx]
      const res = await fetch('/api/admin/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-email': loginEmail,
          'x-admin-passcode': pw,
        },
        body: JSON.stringify({
          leadId: selected.id,
          templateId: tpl.id,
          to: selected.email,
          subject: emailSubject,
          body: emailBody,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to send')
      if (data.lead) {
        setLeads((prev) => prev.map((l) => (l.id === selected.id ? data.lead : l)))
        setSelected(data.lead)
      }
      showToast('ok', `Sent "${tpl.label}" via Resend to ${selected.email}`)
    } catch (err: any) {
      showToast('err', err.message || 'Resend email failed.')
    } finally {
      setSendingEmail(false)
    }
  }

  const createManualLead = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-email': loginEmail,
          'x-admin-passcode': pw,
        },
        body: JSON.stringify(newLead),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setLeads((prev) => [data.lead, ...prev])
      setShowAddModal(false)
      setNewLead({
        customer: '',
        email: '',
        phone: '',
        city: 'Austin, TX',
        item: '',
        dimensions: '',
        weight: '',
        value: '',
        notes: '',
      })
      showToast('ok', `Added ${data.lead.customer}`)
    } catch (err: any) {
      showToast('err', err.message || 'Failed to add lead.')
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl p-10 w-full max-w-sm border border-gray-200 shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold">
              AC
            </div>
            <div>
              <p className="text-gray-900 font-bold text-lg leading-tight">Austin Crate</p>
              <p className="text-gray-400 text-xs">Leads &amp; Outreach Admin</p>
            </div>
          </div>
          <label className="block text-gray-500 text-sm mb-1.5">Email</label>
          <input
            type="email"
            value={loginEmail}
            onChange={(e) => {
              setLoginEmail(e.target.value)
              setPwError(false)
            }}
            className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 text-sm focus:outline-none focus:border-emerald-500 mb-4"
            placeholder="stephenhult90@gmail.com"
            autoFocus
          />
          <label className="block text-gray-500 text-sm mb-1.5">Password</label>
          <input
            type="password"
            value={pw}
            onChange={(e) => {
              setPw(e.target.value)
              setPwError(false)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') fetchLeads(loginEmail, pw)
            }}
            className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 text-sm focus:outline-none focus:border-emerald-500 mb-3"
            placeholder="Enter password"
          />
          {pwError && <p className="text-red-500 text-sm mb-3">Invalid email or password</p>}
          <button
            onClick={() => fetchLeads(loginEmail, pw)}
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </div>
      </div>
    )
  }

  const delivered = leads.filter((l) => l.status === 'Delivered')
  const outreachQueue = leads.filter(
    (l) => (l.status === 'Delivered' || l.status === 'Shipped') && !l.outreachSent
  )
  const followUpsSent = leads.filter((l) => l.outreachSent).length

  const filtered = leads.filter((l) => {
    const matchesSearch = [l.customer, l.city, l.item, l.id, l.email, l.phone].some((f) =>
      f.toLowerCase().includes(searchQ.toLowerCase())
    )
    const matchesStatus = statusFilter === 'ALL' || l.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-semibold text-white ${
            toast.type === 'ok' ? 'bg-emerald-600' : 'bg-red-600'
          }`}
        >
          {toast.text}
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
            AC
          </div>
          <div>
            <span className="font-bold text-gray-900">Austin Crate &amp; Freight</span>
            <span className="ml-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-medium">
              {sheetConnected ? 'Google Sheet Synced · Resend Ready' : 'Leads · Resend Ready'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => fetchLeads(loginEmail, pw)}
            className="px-3.5 py-2 text-xs font-semibold border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            ↻ Refresh
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
          >
            + Add Phone Lead
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-56 bg-white border-r border-gray-200 hidden md:flex flex-col py-6 px-3 gap-1 shrink-0">
          {[
            { key: 'pipeline', label: `📋 Inbound Leads (${leads.length})` },
            { key: 'outreach', label: `📬 Outreach Due (${outreachQueue.length})` },
            { key: 'templates', label: '✉️ Resend Templates' },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key as any)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeTab === t.key
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {t.label}
            </button>
          ))}
          <div className="mt-auto pt-6 px-4">
            <button
              onClick={() => setAuthed(false)}
              className="text-xs text-gray-400 hover:text-gray-600"
            >
              Sign out
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 overflow-auto p-6">
          {activeTab === 'pipeline' && (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Inbound Leads &amp; Pipeline</h1>
                  <p className="text-gray-500 text-sm mt-1">
                    {sheetNote ? sheetNote : 'Synced with Google Sheet + live inbound quotes from /contact and service pages.'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="ALL">All Statuses</option>
                    {PIPELINE.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Search name, email, item, ZIP…"
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm w-64"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard
                  label="Total Leads"
                  value={String(leads.length)}
                  sub="inbound + phone"
                  accent="text-gray-500"
                />
                <StatCard
                  label="Active Jobs"
                  value={String(
                    leads.filter((l) => !['Delivered', 'Follow-Up Sent'].includes(l.status)).length
                  )}
                  sub="quoted to shipped"
                  accent="text-blue-600"
                />
                <StatCard
                  label="Delivered"
                  value={String(delivered.length)}
                  sub="ready for review"
                  accent="text-emerald-600"
                />
                <StatCard
                  label="Resend Outreach"
                  value={String(followUpsSent)}
                  sub="notifications & referrals sent"
                  accent="text-teal-600"
                />
              </div>

              {leads.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                  <p className="text-gray-900 font-semibold text-lg mb-2">No inbound leads yet</p>
                  <p className="text-gray-500 text-sm mb-5">
                    Submit a test quote on /contact or any service page, or add a phone lead manually.
                  </p>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="px-5 py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-lg"
                  >
                    + Add Phone Lead
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto shadow-sm">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                      <tr>
                        {['ID', 'Customer', 'ZIP / City', 'Item / Service', 'Status', 'Outreach', 'Actions'].map(
                          (h) => (
                            <th key={h} className="px-4 py-3 text-left">
                              {h}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filtered.map((l) => (
                        <tr
                          key={l.id}
                          onClick={() => openLead(l)}
                          className="hover:bg-gray-50 cursor-pointer transition-colors"
                        >
                          <td className="px-4 py-3 font-mono text-xs text-gray-400">{l.id}</td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-gray-900">{l.customer}</p>
                            <p className="text-xs text-gray-400">{l.email}</p>
                          </td>
                          <td className="px-4 py-3 text-gray-600">{l.city}</td>
                          <td className="px-4 py-3 text-gray-700 max-w-[220px] truncate">
                            {l.item}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[l.status]}`}>
                              {l.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            {l.outreachSent ? (
                              <span className="text-xs bg-teal-50 text-teal-700 border border-teal-200 px-2 py-0.5 rounded-full">
                                Sent ✓
                              </span>
                            ) : (
                              <span className="text-xs text-gray-400">Pending</span>
                            )}
                          </td>
                          <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => openLead(l, 0)}
                              className="text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg"
                            >
                              Send Email →
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'outreach' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Delivery &amp; Referral Outreach Queue</h1>
              <p className="text-gray-500 text-sm mb-6">
                Shipped or delivered jobs that have not received a delivery notification or referral follow-up yet.
              </p>
              {outreachQueue.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-gray-500 text-sm">
                  All caught up — no pending delivery or referral follow-ups.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {outreachQueue.map((l) => (
                    <div key={l.id} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-bold text-gray-900">{l.customer}</p>
                          <p className="text-xs text-gray-500">
                            {l.email} · {l.phone}
                          </p>
                        </div>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[l.status]}`}>
                          {l.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-4">{l.item}</p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => openLead(l, 0)}
                          className="text-xs font-semibold bg-emerald-600 text-white px-3 py-2 rounded-lg"
                        >
                          📦 Send Delivery Notice
                        </button>
                        <button
                          onClick={() => openLead(l, 1)}
                          className="text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-2 rounded-lg"
                        >
                          ⭐ Ask Review + Referral
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'templates' && (
            <div className="max-w-3xl space-y-5">
              <h1 className="text-2xl font-bold text-gray-900">Resend Email Templates</h1>
              <p className="text-gray-500 text-sm">
                Click any lead in the Inbound Leads table to auto-fill and send these templates via Resend.
              </p>
              {EMAIL_TEMPLATES.map((tpl) => (
                <div key={tpl.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <h2 className="font-bold text-gray-900 mb-1">{tpl.label}</h2>
                  <p className="text-xs text-gray-500 mb-3">Subject: {tpl.subject}</p>
                  <pre className="whitespace-pre-wrap text-xs text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100 font-sans">
                    {tpl.body}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Lead Detail + Resend Composer Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-end" onClick={() => setSelected(null)}>
          <div
            className="w-full max-w-xl bg-white h-full overflow-y-auto p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-xs font-mono text-gray-400">{selected.id}</p>
                <h2 className="text-xl font-bold text-gray-900">{selected.customer}</h2>
                <p className="text-sm text-gray-500">
                  {selected.email} · {selected.phone}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-gray-400 hover:text-gray-700 text-xl font-bold px-2"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200 text-xs mb-5">
              <div>
                <span className="text-gray-400 block">Service / Item</span>
                <span className="font-semibold text-gray-800">{selected.item}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Destination / City</span>
                <span className="font-semibold text-gray-800">{selected.city}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Dimensions / Weight</span>
                <span className="font-semibold text-gray-800">
                  {selected.dimensions} · {selected.weight}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block">Referral Code</span>
                <span className="font-mono font-bold text-emerald-700">{selected.referralCode}</span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Pipeline Status
              </label>
              <div className="flex flex-wrap gap-2">
                {PIPELINE.map((st) => (
                  <button
                    key={st}
                    onClick={() => updateLeadField(selected.id, { status: st })}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition ${
                      selected.status === st
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-gray-600 border-gray-300 hover:border-emerald-500'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Resend Email Composer */}
            <div className="border-t border-gray-200 pt-5">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
                Send Notification / Follow-Up via Resend
              </h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {EMAIL_TEMPLATES.map((tpl, i) => (
                  <button
                    key={tpl.id}
                    onClick={() => selectTemplateForLead(i, selected)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                      templateIdx === i
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-gray-50 text-gray-700 border-gray-200'
                    }`}
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>

              <label className="block text-xs font-semibold text-gray-600 mb-1">Subject</label>
              <input
                type="text"
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm mb-3"
              />

              <label className="block text-xs font-semibold text-gray-600 mb-1">Message</label>
              <textarea
                rows={9}
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm mb-4"
              />

              <button
                onClick={sendResendEmail}
                disabled={sendingEmail}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold rounded-lg text-sm"
              >
                {sendingEmail ? 'Sending via Resend...' : `Send to ${selected.email} via Resend →`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Phone Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form
            onSubmit={createManualLead}
            className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-3"
          >
            <h2 className="text-lg font-bold text-gray-900">Add Phone / Manual Lead</h2>
            <input
              required
              placeholder="Customer Name *"
              value={newLead.customer}
              onChange={(e) => setNewLead({ ...newLead, customer: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
            <input
              required
              type="email"
              placeholder="Email *"
              value={newLead.email}
              onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
            <input
              required
              placeholder="Phone *"
              value={newLead.phone}
              onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
            <input
              placeholder="Item / Service (e.g. Baby grand piano)"
              value={newLead.item}
              onChange={(e) => setNewLead({ ...newLead, item: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                placeholder="Destination City / ZIP"
                value={newLead.city}
                onChange={(e) => setNewLead({ ...newLead, city: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
              <input
                placeholder="Quote Value (e.g. $850)"
                value={newLead.value}
                onChange={(e) => setNewLead({ ...newLead, value: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-semibold"
              >
                Save Lead
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
