'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import PakMailPartner from './PakMailPartner'

export default function Footer() {
  const furnitureLinks = [
    { name: 'Designer Sofas & Sectionals', href: '/services/furniture/designer-sofas-sectionals' },
    { name: 'Antique Furniture', href: '/services/furniture/antique-furniture-shipping' },
    { name: 'Dining Tables & Sets', href: '/services/furniture/dining-tables-sets' },
    { name: 'Marble & Stone', href: '/services/furniture/marble-stone-furniture' },
    { name: 'Bedroom Furniture', href: '/services/furniture/bedroom-furniture' },
    { name: 'All Furniture', href: '/services/furniture' },
  ]

  const fineArtLinks = [
    { name: 'Painting Shipping', href: '/services/fine-art/painting-shipping' },
    { name: 'Sculpture Shipping', href: '/services/fine-art/sculpture-shipping' },
    { name: 'Glass Art Shipping', href: '/services/fine-art/glass-art-shipping' },
    { name: 'Rare Collectibles', href: '/services/fine-art/rare-collectibles-shipping' },
    { name: 'Gallery & Exhibit', href: '/services/fine-art/gallery-exhibit-shipping' },
    { name: 'All Fine Art', href: '/services/fine-art' },
  ]

  const specialtyLinks = [
    { name: 'Medical Equipment', href: '/services/medical-equipment' },
    { name: 'Heavy Items', href: '/services/heavy-items' },
    { name: 'Pool Table Shipping', href: '/services/heavy-items/pool-table-shipping' },
    { name: 'Motorcycle Crating', href: '/services/heavy-items/motorcycle-crating' },
    { name: 'IT & Server Hardware', href: '/services/shipping-and-crating/servers-it-hardware' },
    { name: 'Buy a Crate', href: '/buy-a-crate' },
  ]

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Our Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ]

  const teamLinks = [
    { name: 'Peter Hall — Owner', href: '/authors/peter-hall' },
    { name: 'Max DeLeonardis — Marketing', href: '/authors/max-deleonardis' },
  ]

  const serviceAreas = [
    'Austin', 'Round Rock', 'Cedar Park', 'Georgetown',
    'Pflugerville', 'Leander', 'Kyle', 'Dripping Springs'
  ]

  return (
    <footer className="bg-grey-50 text-grey-800 border-t-4 border-grey-200">
      <div className="max-w-7xl mx-auto px-4">
        <PakMailPartner />

        {/* Main Footer Content */}
        <div className="pb-16 pt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company Info */}
          <div>
            <motion.div className="mb-6" whileHover={{ scale: 1.02 }}>
              <div className="text-2xl font-bold leading-none mb-0.5 text-grey-900">Austin Crate</div>
              <div className="text-base font-semibold leading-snug text-emerald">
                Crate and Freight Specialty<br />Shipping Made Easy
              </div>
            </motion.div>

            {/* Google Review Badge */}
            <div className="flex items-center gap-2 mb-5 bg-white border border-yellow-200 rounded-xl px-4 py-2.5 w-fit shadow-sm">
              <div className="flex text-yellow-400 text-sm">
                {'★★★★★'}
              </div>
              <div>
                <span className="font-bold text-gray-900 text-sm">5.0</span>
                <span className="text-gray-500 text-xs ml-1">· Google Reviews</span>
              </div>
            </div>

            <div className="space-y-2.5 text-sm text-grey-700">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 text-emerald mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>3112 Windsor Rd<br />Austin, TX 78703</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <a href="tel:5122409818" className="hover:text-emerald transition">(512) 240-9818</a>
              </div>
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 text-emerald mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span>Mon–Fri: 8 AM – 6 PM<br />Sat–Sun: Closed</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-grey-900">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={link.href}
                    className="text-grey-700 font-medium hover:text-emerald transition flex items-center gap-2 group text-sm"
                  >
                    <span className="w-0 h-0.5 bg-emerald group-hover:w-4 transition-all" />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <h3 className="text-lg font-bold mt-8 mb-4 text-grey-900">Meet the Team</h3>
            <ul className="space-y-2">
              {teamLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-grey-600 text-xs hover:text-emerald transition flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-emerald group-hover:w-3 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-grey-900">Our Services</h3>
            <ul className="space-y-3">
              {specialtyLinks.map((service, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={service.href}
                    className="text-grey-700 font-medium hover:text-emerald transition flex items-center gap-2 group text-sm"
                  >
                    <span className="w-0 h-0.5 bg-emerald group-hover:w-4 transition-all" />
                    {service.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-grey-900">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:5122409818"
                  className="text-emerald hover:text-emerald-400 transition font-semibold flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  (512) 240-9818
                </a>
              </li>
              <li className="text-grey-700 font-medium text-sm flex items-start gap-2">
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                3112 Windsor Rd<br />Austin, TX 78703
              </li>
              <li className="text-grey-700 font-medium text-sm flex items-start gap-2">
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                Mon–Fri: 8 AM – 6 PM<br />
                Sat–Sun: Closed
              </li>
              <li>
                <Link href="/contact" className="inline-block mt-2 bg-emerald hover:bg-emerald-700 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition">
                  Get a Free Quote →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Areas Bar */}
        <div className="py-6 border-t-2 border-grey-200">
          <p className="text-center text-grey-700 font-semibold text-sm mb-3">Proudly Serving Central Texas:</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm">
            {serviceAreas.map((area, index) => (
              <span key={index} className="text-grey-600 font-medium">
                {area}{index < serviceAreas.length - 1 ? ' •' : ''}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t-2 border-grey-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-grey-600 font-medium">
          <div className="text-center md:text-left space-y-1">
            <p>&copy; 2026 Austin Crate &amp; Freight. All rights reserved.</p>
            <p>Austin Crate &amp; Freight is owned and operated by Pak Mail Austin. Pak Mail&reg; and the Pak Mail logo are trademarks of their respective owner and are used with permission.</p>
          </div>
          <div className="flex gap-6">
            <Link href="/about-us" className="hover:text-emerald transition">About Us</Link>
            <Link href="/blog" className="hover:text-emerald transition">Blog</Link>
            <Link href="/contact" className="hover:text-emerald transition">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

