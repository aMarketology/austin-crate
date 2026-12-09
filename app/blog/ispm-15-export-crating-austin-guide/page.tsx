import { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'
import SEOWrapper from '@/app/components/SEOWrapper'
import { getEntry } from '@/lib/content-registry'

const SLUG = '/blog/ispm-15-export-crating-austin-guide'

export function generateMetadata(): Metadata {
  const entry = getEntry(SLUG)
  return {
    title: entry?.title,
    description: entry?.description,
    alternates: { canonical: `https://austincrate.com${SLUG}` },
    openGraph: {
      type: 'article',
      title: entry?.title,
      description: entry?.description,
      url: `https://austincrate.com${SLUG}`,
      publishedTime: entry?.publishDate,
      modifiedTime: entry?.modifiedDate,
    },
    keywords: ['ISPM-15 export crating Austin'],
  }
}

export default function Ispm15ExportCratingBlog() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'ISPM-15 Export Crating in Austin: Avoid Port Holds',
    description:
      'What ISPM-15 heat-treated wood packaging rules require for international air and ocean freight, and how certified export crating prevents customs delays.',
    image: 'https://austincrate.com/IMG_2981.jpg',
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
    author: [
      {
        '@type': 'Person',
        name: 'Steven Hult',
        url: 'https://austincrate.com/authors/steven-hult',
        jobTitle: 'Owner & Master Crate Builder',
      },
    ],
    publisher: {
      '@type': 'Organization',
      name: 'Austin Crate & Freight',
      url: 'https://austincrate.com',
    },
    mainEntityOfPage: `https://austincrate.com${SLUG}`,
  }

  return (
    <SEOWrapper slug={SLUG}>
      <div className="min-h-screen bg-grey-50 flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <Navigation />

        <section className="bg-gradient-to-br from-grey-900 to-grey-800 text-white pt-28 md:pt-32 pb-16 px-4">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog" className="text-emerald hover:underline mb-4 inline-block">
              ← Back to Blog
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              ISPM-15 Export Crating in Austin: Avoid Port Holds
            </h1>
            <div className="flex flex-wrap gap-4 text-grey-300 text-sm">
              <span>📅 December 18, 2026</span>
              <span>
                ✍️{' '}
                <Link href="/authors/steven-hult" className="text-emerald hover:underline">
                  Steven Hult
                </Link>
              </span>
              <span>🌎 Export Logistics</span>
              <span>⏱️ 3 min read</span>
            </div>
          </div>
        </section>

        <section className="flex-1 py-16 px-4 bg-white">
          <article className="max-w-3xl mx-auto prose prose-lg">
            <p className="lead text-xl text-grey-700 mb-6">
              International customs rejects any solid wood crate without certified heat-treated lumber and an official IPPC stamp. Our{' '}
              <Link href="/services/ispm-15-export-crating" className="text-emerald font-semibold hover:underline">
                ISPM-15 export crating in Austin
              </Link>{' '}
              keeps air and ocean shipments moving without port quarantine fees.
            </p>

            <h2>ISPM-15 Requirements Checklist</h2>
            <ul>
              <li><strong>Heat-Treated Lumber (HT):</strong> All solid wood runners, framing, and internal blocking must be heat-treated to 56°C+.</li>
              <li><strong>Stamped on Two Opposite Sides:</strong> Legible IPPC stamp with country code and facility number.</li>
              <li><strong>Moisture &amp; VCI Protection:</strong> Optional foil vapor barriers and desiccant packs for ocean freight.</li>
            </ul>

            <div className="not-prose mt-8 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Order Certified ISPM-15 Crates</h3>
              <p className="text-gray-600 text-sm mb-4">
                Built to your exact dimensions in 2–4 business days—empty or full-service packed.
              </p>
              <Link
                href="/services/ispm-15-export-crating"
                className="inline-block px-5 py-2.5 bg-emerald text-white font-semibold rounded-lg text-sm hover:bg-emerald/90 transition"
              >
                Get an ISPM-15 Crate Quote →
              </Link>
            </div>
          </article>
        </section>

        <Footer />
      </div>
    </SEOWrapper>
  )
}
