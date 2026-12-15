'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(!isHomePage)

  useEffect(() => {
    if (!isHomePage) {
      setIsVisible(true)
      return
    }

    const handleScroll = () => {
      // Slide the nav in on the homepage after the user scrolls past the hero
      if (window.scrollY > 100) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
        setMobileMenuOpen(false)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isHomePage])

  const services = [
    { name: 'All Services', href: '/services' },
    { name: 'Fine Art Shipping', href: '/services/fine-art' },
    { name: 'Designer Furniture', href: '/services/furniture' },
    { name: 'Heavy Items (Pianos, Safes, Engines)', href: '/services/heavy-items' },
    { name: 'Medical Equipment', href: '/services/medical-equipment' },
    { name: 'Interior Designer Receiving', href: '/services/interior-designer-freight-receiving' },
    { name: 'Estate & Auction Shipping', href: '/services/estate-auction-shipping' },
    { name: 'Marketplace Freight (1stDibs / eBay)', href: '/services/marketplace-freight-shipping' },
    { name: 'ISPM-15 Export Crating', href: '/services/ispm-15-export-crating' },
    { name: 'Commercial & Lab Crating', href: '/services/commercial-equipment-crating' },
    { name: 'Buy a Crate', href: '/buy-a-crate' }
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-grey-200/80 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/austin-crate-logo.png"
                alt="Austin Crate & Freight"
                width={160}
                height={48}
                className="h-12 w-auto object-contain"
                priority
              />
            </Link>
          </div>

          <div className="hidden md:flex gap-8 items-center">
            <Link href="/" className="font-semibold text-grey-800 hover:text-emerald transition-colors">
              Home
            </Link>

            <Link href="/about-us" className="font-semibold text-grey-800 hover:text-emerald transition-colors">
              About Us
            </Link>

            <div className="relative group" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <Link href="/services" className="font-semibold text-grey-800 hover:text-emerald transition-colors flex items-center gap-1">
                Services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>

              {servicesOpen && (
                <div className="absolute top-full left-0 pt-2 z-[100]">
                  <div className="w-72 bg-white/95 backdrop-blur-md border border-grey-200 rounded-2xl shadow-xl max-h-[80vh] overflow-y-auto">
                    {services.map((service, i) => (
                      <Link key={i} href={service.href} className="block px-4 py-2.5 text-sm text-grey-700 font-medium hover:bg-emerald/10 hover:text-emerald transition-all border-b border-grey-100 last:border-b-0 first:rounded-t-2xl last:rounded-b-2xl">
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/contact" className="font-semibold text-grey-800 hover:text-emerald transition-colors">
              Contact
            </Link>

            <a href="tel:(512) 551-9661" className="px-6 py-2.5 rounded-full bg-emerald text-white font-bold hover:bg-emerald-600 transition-all shadow-md">
              (512) 551-9661
            </a>
          </div>

          <button className="md:hidden flex flex-col gap-1.5" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <div className="w-6 h-0.5 bg-grey-900"></div>
            <div className="w-6 h-0.5 bg-grey-900"></div>
            <div className="w-6 h-0.5 bg-grey-900"></div>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4">
            <div className="py-4 space-y-1 bg-white rounded-lg shadow-xl border-2 border-grey-200">
              <Link href="/" className="block px-4 py-3 text-grey-800 font-semibold hover:bg-emerald/10 hover:text-emerald transition rounded" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>

              <Link href="/about-us" className="block px-4 py-3 text-grey-800 font-semibold hover:bg-emerald/10 hover:text-emerald transition rounded" onClick={() => setMobileMenuOpen(false)}>
                About Us
              </Link>
              
              <div className="px-4 py-2 text-grey-600 text-sm font-bold uppercase">Services</div>
              {services.map((service, i) => (
                <Link key={i} href={service.href} className="block px-8 py-2 text-grey-700 font-medium hover:bg-emerald/10 hover:text-emerald transition rounded" onClick={() => setMobileMenuOpen(false)}>
                  {service.name}
                </Link>
              ))}

              <Link href="/contact" className="block px-4 py-3 text-grey-800 font-semibold hover:bg-emerald/10 hover:text-emerald transition rounded" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>

              <div className="px-4 pt-2">
                <a href="tel:(512) 551-9661" className="block w-full bg-emerald hover:bg-emerald-600 text-white text-center font-bold px-6 py-3 rounded-lg transition shadow-md">
                  (512) 551-9661
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
