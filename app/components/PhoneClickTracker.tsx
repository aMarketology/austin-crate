'use client'

import { useEffect } from 'react'

/**
 * Global listener for tel: link clicks so every phone call tap/click
 * is tracked in GA4 as a `phone_call_click` event without modifying every link.
 */
export default function PhoneClickTracker() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const anchor = target?.closest('a[href^="tel:"]') as HTMLAnchorElement | null
      if (!anchor) return

      if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
        ;(window as any).gtag('event', 'phone_call_click', {
          event_category: 'Lead Generation',
          event_label: window.location.pathname,
          phone_number: anchor.getAttribute('href') || '',
        })
      }
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return null
}
