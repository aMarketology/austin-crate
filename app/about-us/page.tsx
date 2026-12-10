import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navigation from '../components/Navigation'
import Breadcrumbs from '../components/Breadcrumbs'
import Footer from '../components/Footer'
import SEOWrapper from '@/app/components/SEOWrapper'
import { generateMetadata } from '@/lib/seo-utils'

export const metadata: Metadata = generateMetadata({
  title: 'About Us | Austin Crate a Pak Mail Company',
  description:
    'Learn about Austin Crate, a Pak Mail Company. Visit our specialty crating and freight location at 3112 Windsor Rd in Austin, Texas.',
  keywords: [
    'Austin Crate Pak Mail company',
    'Austin custom crating location',
    '3112 Windsor Road Austin TX',
    'specialty freight Austin',
  ],
  canonicalUrl: '/about-us',
  ogImage: '/IMG_2980.jpg',
})

const storeUrl = 'https://www.pakmail.com/stores/pak-mail-austin'
const locationUrl = 'https://www.bing.com/maps?&mepi=0~~Embedded~Address_Link&ty=18&q=Austin%20Crate%20-%20Crate%20and%20Freight%20Specialty%20Shipping%20Made%20Easy&ss=ypid.YN8CDF79F368556811&ppois=30.296634674072266_-97.76797485351562_Austin%20Crate%20-%20Crate%20and%20Freight%20Specialty%20Shipping%20Made%20Easy_YN8CDF79F368556811~&cp=30.296635~-97.767975&v=2&sV=1&FORM=MPSRPL'

export default function AboutUsPage() {
  return (
    <SEOWrapper slug="/about-us">
      <div className="min-h-screen bg-grey-50">
        <Navigation />
        <Breadcrumbs />

        <main className="pt-12 pb-20">
          <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-8 lg:pt-14">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 bg-white border-2 border-grey-900 rounded-2xl shadow-[5px_5px_0_0_#111827] p-7 md:p-10 lg:p-12">
                <div className="inline-flex items-center gap-3 px-4 py-2 border border-grey-900 bg-white mb-7">
                  <span className="w-2 h-2 bg-emerald" />
                  <span className="text-xs font-semibold text-grey-800 uppercase tracking-[0.2em]">Austin, Texas</span>
                </div>
                <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl font-bold text-grey-900 leading-[0.92] tracking-tight">
                  Austin Crate<br />
                  <span className="text-emerald">a Pak Mail Company</span>
                </h1>
                <div className="h-[2px] w-20 bg-emerald my-7" />
                <p className="text-lg md:text-xl text-grey-700 leading-relaxed max-w-2xl">
                  We combine the hands-on precision of a dedicated Austin crate shop with Pak Mail&apos;s trusted shipping network. Every shipment begins with the right protection and ends with a reliable delivery plan.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <a
                    href="tel:(512) 551-9661"
                    className="inline-flex items-center justify-center px-7 py-3.5 bg-emerald border-2 border-emerald text-white font-semibold shadow-[4px_4px_0_0_#111827] hover:bg-emerald-600 hover:border-emerald-600 hover:shadow-[2px_2px_0_0_#111827] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                  >
                    Call (512) 551-9661
                  </a>
                  <a
                    href={storeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center px-7 py-3.5 bg-white border-2 border-grey-900 text-grey-900 font-semibold hover:bg-grey-900 hover:text-white transition-colors"
                  >
                    Visit Our Location
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[500px] border-2 border-grey-900 rounded-2xl overflow-hidden shadow-[5px_5px_0_0_#111827]">
                <Image
                  src="/IMG_2980.jpg"
                  alt="Austin Crate team building a custom crate in the Austin workshop"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-grey-900 p-5">
                  <p className="text-white text-sm font-semibold uppercase tracking-widest">Custom crating, built in Austin</p>
                </div>
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-20">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-emerald uppercase tracking-[0.2em] mb-3">The Partnership</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-grey-900 leading-tight">Local crating expertise, backed by a nationwide shipping partner.</h2>
              <p className="mt-6 text-lg text-grey-600 leading-relaxed">
                Austin Crate is a Pak Mail company serving people and businesses with shipments that cannot be treated like ordinary parcels. Our team assesses the item, designs protection around its size and fragility, and matches it with the freight or shipping service that fits the job.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-5 mt-10">
              {[
                ['1', 'Assess the shipment', 'Bring us a piece, send photos, or talk through the dimensions, value, destination, and handling needs.'],
                ['2', 'Build the protection', 'We custom-crate and pack fine art, furniture, medical equipment, heavy items, antiques, and other hard-to-ship pieces.'],
                ['3', 'Coordinate the freight', 'We arrange practical shipping options and follow the job through local delivery or nationwide transport.'],
              ].map(([step, title, description]) => (
                <article key={step} className="bg-white border-2 border-grey-900 rounded-xl p-6">
                  <span className="inline-flex items-center justify-center w-10 h-10 bg-emerald text-white font-bold mb-6">{step}</span>
                  <h3 className="font-serif text-2xl font-bold text-grey-900">{title}</h3>
                  <p className="text-grey-600 leading-relaxed mt-3">{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-20">
            <div className="grid lg:grid-cols-12 border-2 border-grey-900 rounded-2xl overflow-hidden shadow-[5px_5px_0_0_#111827] bg-white">
              <div className="lg:col-span-5 bg-emerald p-8 md:p-10 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em]">Visit the shop</p>
                <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight mt-4">Let&apos;s talk about your shipment.</h2>
                <p className="text-white/90 text-lg leading-relaxed mt-5">Bring photos, measurements, or the item itself. We&apos;ll help you choose the right crating and freight plan.</p>
              </div>
              <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between gap-8">
                <div>
                  <p className="text-xs font-semibold text-grey-500 uppercase tracking-[0.2em]">Austin Crate &amp; Freight</p>
                  <address className="not-italic font-serif text-3xl md:text-4xl font-bold text-grey-900 leading-tight mt-3">
                    3112 Windsor Rd,<br />Austin, TX 78703
                  </address>
                  <p className="text-grey-600 mt-4">Our Austin location for custom crating, specialty packing, and freight coordination.</p>
                </div>
                <a
                  href={locationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex self-start items-center justify-center px-7 py-3.5 bg-white border-2 border-grey-900 text-grey-900 font-semibold hover:bg-grey-900 hover:text-white transition-colors"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-20">
            <div className="bg-white border-2 border-grey-900 rounded-2xl p-8 md:p-12 text-center shadow-[5px_5px_0_0_#111827]">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-grey-900">Ready to ship with confidence?</h2>
              <p className="max-w-2xl mx-auto mt-4 text-lg text-grey-600 leading-relaxed">Tell us what you&apos;re shipping and where it needs to go. We&apos;ll recommend the protection and transportation plan that makes sense for your item.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
                <Link href="/contact" className="inline-flex items-center justify-center px-7 py-3.5 bg-emerald border-2 border-emerald text-white font-semibold shadow-[4px_4px_0_0_#111827] hover:bg-emerald-600 hover:border-emerald-600 hover:shadow-[2px_2px_0_0_#111827] hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                  Request a Quote
                </Link>
                <Link href="/services" className="inline-flex items-center justify-center px-7 py-3.5 bg-white border-2 border-grey-900 text-grey-900 font-semibold hover:bg-grey-900 hover:text-white transition-colors">
                  Explore Services
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </SEOWrapper>
  )
}