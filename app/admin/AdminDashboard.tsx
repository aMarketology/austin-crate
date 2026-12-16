'use client'

import { useState, useCallback, useEffect } from 'react'
import type { Lead, LeadStatus } from '@/lib/leads-store'
import type { ResendInboundEmail } from '@/app/api/admin/inbox/route'

const STATUS_COLORS: Record<LeadStatus, string> = {
  'Not Contacted': 'bg-rose-50 text-rose-700 border border-rose-200',
  Quoted: 'bg-gray-100 text-gray-700 border border-gray-200',
  Scheduled: 'bg-blue-50 text-blue-700 border border-blue-200',
  Crating: 'bg-amber-50 text-amber-700 border border-amber-200',
  Shipped: 'bg-purple-50 text-purple-700 border border-purple-200',
  Delivered: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'Follow-Up Sent': 'bg-teal-50 text-teal-700 border border-teal-200',
}

const PIPELINE: LeadStatus[] = [
  'Not Contacted',
  'Quoted',
  'Scheduled',
  'Crating',
  'Shipped',
  'Delivered',
  'Follow-Up Sent',
]

interface EmailTemplate {
  id: string
  status: LeadStatus
  label: string
  subject: string
  body: string
}

const DEFAULT_TEMPLATES: EmailTemplate[] = [
  {
    id: 'not-contacted',
    status: 'Not Contacted',
    label: '👋 Not Contacted — Initial Outreach',
    subject: 'Your Austin Crate & Freight quote request',
    body: `Hi [NAME],

Thanks for reaching out to Austin Crate & Freight! We received your request for [ITEM] and would love to help get it crated and shipped safely.

If you have approximate dimensions, weight, or a couple of quick photos, just reply to this email so we can put together an exact quote. You can also call us directly at (512) 551-9661.

— Steven Hult & the Austin Crate team
3112 Windsor Rd, Austin, TX 78703`,
  },
  {
    id: 'quoted',
    status: 'Quoted',
    label: '💬 Quoted — Quote Follow-Up',
    subject: 'Following up on your Austin Crate & Freight quote',
    body: `Hi [NAME],

Just checking in on the quote we sent over for [ITEM]. Let us know if you have any questions about custom crating, transit insurance, or scheduling — we can hold shop build time for you this week.

Reply here or call (512) 551-9661 whenever you're ready to get started.

— Steven Hult, Austin Crate & Freight`,
  },
  {
    id: 'scheduled',
    status: 'Scheduled',
    label: '📅 Scheduled — Collection / Drop-Off Confirmed',
    subject: 'Confirmed: Your Austin Crate & Freight schedule',
    body: `Hi [NAME],

You are officially on our schedule for [ITEM]! A couple of quick prep notes:

• Please make sure the path/doorways are clear if our crew is collecting on-site
• Let us know if there are any stairs, gate codes, or building COI requirements

Questions before we arrive? Call (512) 551-9661.

— Austin Crate & Freight`,
  },
  {
    id: 'crating',
    status: 'Crating',
    label: '🪵 Crating — Workshop Build Update',
    subject: 'Update: Custom crating in progress at our Austin workshop',
    body: `Hi [NAME],

Quick update from our shop at 3112 Windsor Rd — your [ITEM] is currently being custom-crated with high-density foam and reinforced wood framing.

We will send tracking and dispatch details as soon as it is ready to roll.

— Steven & the Austin Crate team
(512) 551-9661`,
  },
  {
    id: 'shipped',
    status: 'Shipped',
    label: '🚚 Shipped — In Transit Notice',
    subject: 'On the way: Your Austin Crate shipment has dispatched',
    body: `Hi [NAME],

Great news — your [ITEM] has left our Austin facility and is in transit!

When it arrives, please inspect the outside of the crate before signing the freight paperwork. Call us immediately at (512) 551-9661 if you have any questions during delivery.

— Austin Crate & Freight`,
  },
  {
    id: 'delivery',
    status: 'Delivered',
    label: '📦 Delivered — Crate Opening Instructions',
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
    status: 'Follow-Up Sent',
    label: '⭐ Follow-Up — Review + $50 Referral',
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
]

function fillTemplate(text: string, lead: Lead): string {
  const firstName = lead.customer.trim().split(/\s+/)[0] || 'there'
  return text
    .replace(/\[NAME\]/g, firstName)
    .replace(/\[ITEM\]/g, lead.item || 'shipment')
    .replace(/\[CODE\]/g, lead.referralCode)
}

type SortKey = 'createdAt' | 'customer' | 'email' | 'serviceType' | 'city' | 'status'

function formatTimestamp(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso || '—'
  return d.toLocaleString('en-US', {
    month: 'numeric',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function getLeadSourceLabel(sourceUrl: string): string {
  if (!sourceUrl) return 'Website'
  if (sourceUrl === '/admin') return 'Phone / Manual'
  if (sourceUrl.includes('gclid') || sourceUrl.includes('utm_source=google')) return 'Google Ads'
  if (sourceUrl.includes('/services/')) return 'Service Page'
  if (sourceUrl.includes('/blog/')) return 'Blog SEO'
  return 'Contact Page'
}

function parseDollarValue(val: string): number {
  const num = Number(String(val || '').replace(/[^0-9.]/g, ''))
  return Number.isFinite(num) ? num : 0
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
  const [inboxEmails, setInboxEmails] = useState<ResendInboundEmail[]>([])
  const [inboxNote, setInboxNote] = useState<string | null>(null)
  const [sheetConnected, setSheetConnected] = useState<boolean | null>(null)
  const [sheetNote, setSheetNote] = useState<string | null>(null)
  const [selected, setSelected] = useState<Lead | null>(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeTab, setActiveTab] = useState<'pipeline' | 'inbox' | 'templates' | 'referrals'>('pipeline')
  const [searchQ, setSearchQ] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('ALL')
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL')
  const [sortKey, setSortKey] = useState<SortKey>('createdAt')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [editValue, setEditValue] = useState('')
  const [editNotes, setEditNotes] = useState('')

  // Email composer & editable status-based templates
  const [templates, setTemplates] = useState<EmailTemplate[]>(DEFAULT_TEMPLATES)
  const [templateIdx, setTemplateIdx] = useState(0)
  const [emailSubject, setEmailSubject] = useState('')
  const [emailBody, setEmailBody] = useState('')
  const [sendingEmail, setSendingEmail] = useState(false)
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('acf_resend_templates_v1')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length === DEFAULT_TEMPLATES.length) {
          setTemplates(parsed)
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  const saveTemplates = (next: EmailTemplate[]) => {
    setTemplates(next)
    try {
      localStorage.setItem('acf_resend_templates_v1', JSON.stringify(next))
    } catch {
      // ignore
    }
  }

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

      // Fetch real Resend inbound replies
      try {
        const inboxRes = await fetch('/api/admin/inbox', {
          headers: {
            'x-admin-email': email,
            'x-admin-passcode': passcode,
          },
        })
        if (inboxRes.ok) {
          const inboxData = await inboxRes.json()
          setInboxEmails(inboxData.emails || [])
          setInboxNote(inboxData.note || null)
        }
      } catch {
        setInboxEmails([])
      }
    } catch {
      showToast('err', 'Failed to load leads.')
    } finally {
      setLoading(false)
    }
  }, [])

  const openLead = (lead: Lead, initialTemplateIdx?: number) => {
    setSelected(lead)
    setEditValue(lead.value || '')
    setEditNotes(lead.notes || '')
    const matchedIdx =
      initialTemplateIdx !== undefined
        ? initialTemplateIdx
        : Math.max(0, templates.findIndex((t) => t.status === lead.status))
    setTemplateIdx(matchedIdx)
    const tpl = templates[matchedIdx] || templates[0]
    setEmailSubject(fillTemplate(tpl.subject, lead))
    setEmailBody(fillTemplate(tpl.body, lead))
  }

  const selectTemplateForLead = (idx: number, lead: Lead) => {
    setTemplateIdx(idx)
    const tpl = templates[idx] || templates[0]
    setEmailSubject(fillTemplate(tpl.subject, lead))
    setEmailBody(fillTemplate(tpl.body, lead))
  }

  const updateLeadField = async (
    id: string,
    patch: Partial<
      Pick<
        Lead,
        'status' | 'notes' | 'value' | 'referredBy' | 'referralsMade' | 'creditOwed'
      >
    >,
    leadObj?: Lead
  ) => {
    const targetLead = leadObj || selected
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-email': loginEmail,
          'x-admin-passcode': pw,
        },
        body: JSON.stringify({ id, ...patch, lead: targetLead }),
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
      const tpl = templates[templateIdx] || templates[0]
      const res = await fetch('/api/admin/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-email': loginEmail,
          'x-admin-passcode': pw,
        },
        body: JSON.stringify({
          leadId: selected.id,
          lead: selected,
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
  const followUpsSent = leads.filter((l) => l.outreachSent).length
  const totalPipelineValue = leads.reduce((sum, l) => sum + parseDollarValue(l.value), 0)
  const totalReferrals = leads.reduce((sum, l) => sum + (l.referralsMade || 0), 0)
  const totalCreditsOwed = leads.reduce((sum, l) => sum + (l.creditOwed || 0), 0)

  const categories = Array.from(new Set(leads.map((l) => l.serviceType).filter(Boolean))).sort()

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir(key === 'createdAt' ? 'desc' : 'asc')
    }
  }

  const filtered = leads
    .filter((l) => {
      const matchesSearch = [
        l.customer,
        l.email,
        l.phone,
        l.serviceType,
        l.dimensions,
        l.weight,
        l.city,
        l.item,
        l.id,
      ].some((f) => String(f || '').toLowerCase().includes(searchQ.toLowerCase()))
      const matchesStatus = statusFilter === 'ALL' || l.status === statusFilter
      const matchesCat = categoryFilter === 'ALL' || l.serviceType === categoryFilter
      return matchesSearch && matchesStatus && matchesCat
    })
    .sort((a, b) => {
      let cmp = 0
      if (sortKey === 'createdAt') {
        cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      } else {
        cmp = String(a[sortKey] || '').localeCompare(String(b[sortKey] || ''))
      }
      return sortDir === 'asc' ? cmp : -cmp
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
        {/* Collapsible Sidebar */}
        <aside
          className={`bg-white border-r border-gray-200 hidden md:flex flex-col py-4 px-2.5 gap-1 shrink-0 transition-all duration-200 ${
            sidebarCollapsed ? 'w-16' : 'w-56'
          }`}
        >
          <button
            onClick={() => setSidebarCollapsed((c) => !c)}
            title={sidebarCollapsed ? 'Expand menu' : 'Collapse menu'}
            className="w-full flex items-center justify-center md:justify-end px-2.5 py-2 mb-2 rounded-lg text-xs font-semibold text-gray-500 hover:text-gray-900 hover:bg-gray-100"
          >
            {sidebarCollapsed ? '»' : '« Collapse'}
          </button>
          {[
            { key: 'pipeline', icon: '📋', label: `Inbound Leads (${leads.length})` },
            { key: 'inbox', icon: '📥', label: `Inbox (${inboxEmails.length})` },
            { key: 'templates', icon: '✉️', label: 'Resend Templates' },
            { key: 'referrals', icon: '🤝', label: 'Referrals' },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key as any)}
              title={t.label}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                sidebarCollapsed ? 'justify-center' : 'text-left'
              } ${
                activeTab === t.key
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <span>{t.icon}</span>
              {!sidebarCollapsed && <span className="truncate">{t.label}</span>}
            </button>
          ))}
          <div className="mt-auto pt-6 px-2 text-center">
            <button
              onClick={() => setAuthed(false)}
              title="Sign out"
              className="text-xs text-gray-400 hover:text-gray-600"
            >
              {sidebarCollapsed ? '⎋' : 'Sign out'}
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
                <div className="flex flex-wrap gap-2">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm max-w-[200px]"
                  >
                    <option value="ALL">All Request Types</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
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
                    placeholder="Search name, email, phone, ZIP…"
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
                  label="Pipeline Value"
                  value={`$${totalPipelineValue.toLocaleString()}`}
                  sub="quoted & active revenue"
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
                <div className="bg-white rounded-xl border border-gray-300 overflow-x-auto shadow-sm">
                  <table className="w-full text-xs border-collapse">
                    <thead className="bg-gray-100 text-gray-700 font-semibold border-b border-gray-300 select-none">
                      <tr>
                        {[
                          { label: 'Timestamp', key: 'createdAt' as SortKey },
                          { label: 'Customer', key: 'customer' as SortKey },
                          { label: 'Status', key: 'status' as SortKey },
                          { label: 'Resend', key: null },
                          { label: 'Email', key: 'email' as SortKey },
                          { label: 'Phone', key: null },
                          { label: 'Request Type', key: 'serviceType' as SortKey },
                          { label: 'Dimensions', key: null },
                          { label: 'Weight', key: null },
                          { label: 'Dest Zip', key: 'city' as SortKey },
                        ].map((col) => (
                          <th
                            key={col.label}
                            onClick={col.key ? () => toggleSort(col.key!) : undefined}
                            className={`px-3 py-2.5 text-left whitespace-nowrap border-r border-gray-200 last:border-r-0 ${
                              col.key ? 'cursor-pointer hover:bg-gray-200/70' : ''
                            }`}
                          >
                            <span className="inline-flex items-center gap-1">
                              {col.label}
                              {col.key && sortKey === col.key && (
                                <span className="text-emerald-700">
                                  {sortDir === 'asc' ? '▲' : '▼'}
                                </span>
                              )}
                            </span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filtered.map((l) => (
                        <tr
                          key={`${l.id}-${l.email}`}
                          onClick={() => openLead(l)}
                          className="hover:bg-emerald-50/40 cursor-pointer transition-colors"
                        >
                          <td className="px-3 py-2.5 whitespace-nowrap text-gray-500 border-r border-gray-200">
                            {formatTimestamp(l.createdAt)}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap font-semibold text-gray-900 border-r border-gray-200">
                            {l.customer}
                          </td>
                          <td
                            className="px-2 py-1.5 whitespace-nowrap border-r border-gray-200"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <select
                              value={l.status}
                              onChange={(e) =>
                                updateLeadField(l.id, { status: e.target.value as LeadStatus }, l)
                              }
                              className={`text-xs font-semibold px-2 py-1 rounded-full cursor-pointer ${STATUS_COLORS[l.status]}`}
                            >
                              {PIPELINE.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td
                            className="px-3 py-2 whitespace-nowrap border-r border-gray-200"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={() => openLead(l)}
                              className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                                l.outreachSent
                                  ? 'bg-teal-50 text-teal-700 border border-teal-200'
                                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
                              }`}
                            >
                              {l.outreachSent ? 'Sent ✓' : 'Send Email'}
                            </button>
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap text-gray-700 border-r border-gray-200">
                            {l.email}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap text-gray-700 border-r border-gray-200">
                            {l.phone}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap text-gray-800 border-r border-gray-200 max-w-[160px] truncate">
                            {l.serviceType}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap text-gray-600 border-r border-gray-200">
                            {l.dimensions}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap text-gray-600 border-r border-gray-200">
                            {l.weight}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap font-mono text-gray-700">
                            {l.city}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'inbox' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Inbox — Resend Customer Replies</h1>
              <p className="text-gray-500 text-sm mb-6">
                Replies from customers to your Resend email sequences appear here ({inboxEmails.length} messages).
              </p>
              {inboxEmails.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-gray-500 text-sm space-y-2">
                  <p className="font-semibold text-gray-800">Inbox empty (0 replies)</p>
                  <p>{inboxNote || 'Customer replies to your Resend domain sequences will appear here automatically.'}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {inboxEmails.map((msg) => {
                    const matchedLead = leads.find(
                      (l) => l.email.toLowerCase() === msg.from.toLowerCase()
                    )
                    return (
                      <div key={msg.id} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                        <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                          <div>
                            <p className="font-bold text-gray-900">{msg.subject || '(No Subject)'}</p>
                            <p className="text-xs text-gray-500">
                              From: {msg.from} · {formatTimestamp(msg.created_at)}
                            </p>
                          </div>
                          {matchedLead && (
                            <button
                              onClick={() => openLead(matchedLead)}
                              className="text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-lg"
                            >
                              Reply via Resend →
                            </button>
                          )}
                        </div>
                        <p className="text-sm text-gray-700 whitespace-pre-wrap">
                          {msg.text || 'Open Resend dashboard to view full HTML message.'}
                        </p>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'templates' && (
            <div className="max-w-4xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Status-Based Resend Campaigns</h1>
                  <p className="text-gray-500 text-sm">
                    Each pipeline status has its own Resend email campaign. Edit any template below — changes auto-fill when you click Send Email on a lead.
                  </p>
                </div>
                <button
                  onClick={() => {
                    saveTemplates(DEFAULT_TEMPLATES)
                    showToast('ok', 'Templates reset to defaults.')
                  }}
                  className="px-3.5 py-2 text-xs font-semibold border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  Reset Defaults
                </button>
              </div>
              {templates.map((tpl, idx) => (
                <div key={tpl.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-bold text-gray-900">{tpl.label}</h2>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[tpl.status]}`}>
                      Status: {tpl.status}
                    </span>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Subject</label>
                    <input
                      type="text"
                      value={tpl.subject}
                      onChange={(e) => {
                        const next = templates.map((item, i) =>
                          i === idx ? { ...item, subject: e.target.value } : item
                        )
                        saveTemplates(next)
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">
                      Email Body <span className="font-normal text-gray-400">(supports [NAME], [ITEM], [CODE])</span>
                    </label>
                    <textarea
                      rows={6}
                      value={tpl.body}
                      onChange={(e) => {
                        const next = templates.map((item, i) =>
                          i === idx ? { ...item, body: e.target.value } : item
                        )
                        saveTemplates(next)
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-sans"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'referrals' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Referrals &amp; $50 Customer Credits</h1>
                <p className="text-gray-500 text-sm mt-1">
                  Track referral codes, reward customers who refer new business ($50 credit), and send referral invites via Resend.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatCard
                  label="Active Referral Codes"
                  value={String(leads.length)}
                  sub="unique customer codes"
                  accent="text-gray-500"
                />
                <StatCard
                  label="Referrals Generated"
                  value={String(totalReferrals)}
                  sub="credited customer referrals"
                  accent="text-emerald-600"
                />
                <StatCard
                  label="Credits Rewarded"
                  value={`$${totalCreditsOwed}`}
                  sub="$50 per qualified referral"
                  accent="text-purple-600"
                />
              </div>

              <div className="bg-white rounded-xl border border-gray-300 overflow-x-auto shadow-sm">
                <table className="w-full text-xs border-collapse">
                  <thead className="bg-gray-100 text-gray-700 font-semibold border-b border-gray-300">
                    <tr>
                      {['Customer', 'Referral Code', 'Referred By', 'Referrals', 'Credit Balance', 'Actions'].map((h) => (
                        <th key={h} className="px-3 py-2.5 text-left border-r border-gray-200 last:border-r-0">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {leads.map((l) => (
                      <tr key={`ref-${l.id}-${l.email}`} className="hover:bg-gray-50">
                        <td className="px-3 py-2.5 border-r border-gray-200">
                          <p className="font-semibold text-gray-900">{l.customer}</p>
                          <p className="text-gray-500">{l.email}</p>
                        </td>
                        <td className="px-3 py-2.5 font-mono font-bold text-emerald-700 border-r border-gray-200">
                          {l.referralCode}
                        </td>
                        <td className="px-3 py-2.5 text-gray-600 border-r border-gray-200">
                          {l.referredBy || '—'}
                        </td>
                        <td className="px-3 py-2.5 font-semibold text-gray-900 border-r border-gray-200">
                          {l.referralsMade || 0}
                        </td>
                        <td className="px-3 py-2.5 font-bold text-purple-700 border-r border-gray-200">
                          ${l.creditOwed || 0}
                        </td>
                        <td className="px-3 py-2.5 flex flex-wrap gap-2">
                          <button
                            onClick={() =>
                              updateLeadField(
                                l.id,
                                {
                                  referralsMade: (l.referralsMade || 0) + 1,
                                  creditOwed: (l.creditOwed || 0) + 50,
                                },
                                l
                              )
                            }
                            className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 font-semibold rounded-md"
                          >
                            +1 Referral ($50)
                          </button>
                          <button
                            onClick={() => openLead(l, templates.length - 1)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-md"
                          >
                            Send Referral Invite →
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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

            <div className="mb-6 bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Quote Value</label>
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    placeholder="e.g. $850"
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Source</label>
                  <div className="px-3 py-1.5 text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg">
                    {getLeadSourceLabel(selected.sourceUrl)}
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Job Notes</label>
                <textarea
                  rows={2}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Dimensions, stairs, pickup notes..."
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white"
                />
              </div>
              <button
                onClick={() => updateLeadField(selected.id, { value: editValue, notes: editNotes })}
                className="px-4 py-1.5 bg-gray-900 hover:bg-gray-800 text-white text-xs font-semibold rounded-lg"
              >
                Save Quote &amp; Notes
              </button>
            </div>

            {/* Resend Email Composer */}
            <div className="border-t border-gray-200 pt-5">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
                Send Notification / Follow-Up via Resend
              </h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {templates.map((tpl, i) => (
                  <button
                    key={tpl.id}
                    onClick={() => selectTemplateForLead(i, selected)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                      templateIdx === i
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-gray-50 text-gray-700 border-gray-200'
                    }`}
                  >
                    {tpl.status}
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
