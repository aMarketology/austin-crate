'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import emailjs from '@emailjs/browser'

interface ServiceQuoteFormProps {
  serviceName: string
  defaultServiceType?: 'shipping' | 'crate'
  heading?: string
  subheading?: string
}

/**
 * Reusable inline quote form for high-intent service & Google Ads landing pages.
 * Submits to EmailJS + /api/contact, fires GA4 generate_lead & Google Ads conversion,
 * and redirects to /thank-you.
 */
export default function ServiceQuoteForm({
  serviceName,
  defaultServiceType = 'shipping',
  heading = 'Get a Fast Free Quote',
  subheading = 'Tell us what you are crating or shipping and we will reply within 24 business hours.',
}: ServiceQuoteFormProps) {
  const router = useRouter()
  const formLoadTime = useRef(Date.now())

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: defaultServiceType,
    dimensions: '',
    weight: '',
    zipcode: '',
    message: '',
  })
  const [honeyPot, setHoneyPot] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10)
    let formatted = digits
    if (digits.length >= 7) {
      formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
    } else if (digits.length >= 4) {
      formatted = `(${digits.slice(0, 3)}) ${digits.slice(3)}`
    } else if (digits.length >= 1) {
      formatted = `(${digits}`
    }
    setFormData((prev) => ({ ...prev, phone: formatted }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (honeyPot || Date.now() - formLoadTime.current < 3000) {
      router.push('/thank-you')
      return
    }

    setIsSubmitting(true)
    setError('')

    const serviceLabel =
      formData.serviceType === 'shipping'
        ? `${serviceName} — Full-Service Shipping`
        : `${serviceName} — Crate Purchase Only`
    const dimensionsText = formData.dimensions.trim() || 'Unknown, customer will discuss'
    const weightText = formData.weight.trim() ? `${formData.weight.trim()} lbs` : 'Unknown'
    const sourceUrl = typeof window !== 'undefined' ? window.location.href : ''

    try {
      if (
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID &&
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      ) {
        await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            from_phone: formData.phone,
            service_type: serviceLabel,
            dimensions: dimensionsText,
            weight: weightText,
            destination_zip: formData.zipcode || 'Not provided',
            message: formData.message || `Quote request from ${serviceName} page.`,
            source_url: sourceUrl,
            reply_to: formData.email,
          },
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        )
      }

      const sheetResponse = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          serviceType: serviceLabel,
          dimensions: dimensionsText,
          weight: weightText,
          zipcode: formData.zipcode || 'Not provided',
          message: formData.message || `Quote request from ${serviceName} page.`,
          sourceUrl,
        }),
      })

      const sheetResult = await sheetResponse.json()
      if (
        sheetResult.success &&
        typeof window !== 'undefined' &&
        typeof (window as any).gtag === 'function'
      ) {
        ;(window as any).gtag('event', 'generate_lead', {
          currency: 'USD',
          value: 20.0,
          service_type: serviceLabel,
          source_page: window.location.pathname,
        })
        ;(window as any).gtag('event', 'conversion', {
          send_to: 'AW-17672216220/jQfaCPH1vI8cEJy94upB',
          value: 20.0,
          currency: 'USD',
        })
      }

      router.push('/thank-you')
    } catch (err) {
      console.error('ServiceQuoteForm error:', err)
      setError('Something went wrong. Please call us directly at (512) 240-9818.')
      setIsSubmitting(false)
    }
  }

  return (
    <div id="quote-form" className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 md:p-8 text-gray-900">
      <div className="mb-6">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full mb-2">
          {serviceName}
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{heading}</h2>
        <p className="text-sm text-gray-600 mt-1">{subheading}</p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="website"
          value={honeyPot}
          onChange={(e) => setHoneyPot(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sq-name" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Full Name *
            </label>
            <input
              id="sq-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label htmlFor="sq-phone" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Phone *
            </label>
            <input
              id="sq-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handlePhoneChange}
              placeholder="(512) 555-0199"
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sq-email" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Email *
            </label>
            <input
              id="sq-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label htmlFor="sq-zip" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Destination ZIP Code
            </label>
            <input
              id="sq-zip"
              name="zipcode"
              type="text"
              value={formData.zipcode}
              onChange={handleChange}
              placeholder="e.g. 78703 or 10001"
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="sq-serviceType" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Service Needed
            </label>
            <select
              id="sq-serviceType"
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="shipping">Crate + Ship (Full Service)</option>
              <option value="crate">Custom Crate Only</option>
            </select>
          </div>
          <div>
            <label htmlFor="sq-dimensions" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Approx. Size (L×W×H)
            </label>
            <input
              id="sq-dimensions"
              name="dimensions"
              type="text"
              value={formData.dimensions}
              onChange={handleChange}
              placeholder='e.g. 60" x 36" x 40"'
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label htmlFor="sq-weight" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Approx. Weight (lbs)
            </label>
            <input
              id="sq-weight"
              name="weight"
              type="text"
              value={formData.weight}
              onChange={handleChange}
              placeholder="e.g. 350"
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="sq-message" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
            Item &amp; Timeline Details
          </label>
          <textarea
            id="sq-message"
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe what needs to be crated or shipped, any stairs/access notes, and your target date..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:flex-1 py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold rounded-lg transition-colors text-sm"
          >
            {isSubmitting ? 'Sending Request...' : 'Request Free Quote →'}
          </button>
          <a
            href="tel:(512) 240-9818"
            className="w-full sm:w-auto text-center py-3.5 px-5 border border-gray-300 hover:border-emerald-600 text-gray-800 font-semibold rounded-lg transition-colors text-sm"
          >
            Call (512) 240-9818
          </a>
        </div>
      </form>
    </div>
  )
}
