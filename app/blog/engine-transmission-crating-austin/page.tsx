import { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'
import SEOWrapper from '@/app/components/SEOWrapper'
import { getEntry } from '@/lib/content-registry'

const SLUG = '/blog/engine-transmission-crating-austin'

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
    keywords: ['engine and transmission crating Austin'],
  }
}

export default function EngineTransmissionCratingBlog() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Engine & Transmission Crating in Austin: How to Ship Auto Parts',
    description:
      'How to drain, bolt, and crate an engine, transmission, or classic car body panel in Austin so LTL freight carriers accept it without damage.',
    image: 'https://austincrate.com/IMG_3092.jpg',
    datePublished: '2027-01-03',
    dateModified: '2027-01-03',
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
              Engine &amp; Transmission Crating in Austin: How to Ship Auto Parts
            </h1>
            <div className="flex flex-wrap gap-4 text-grey-300 text-sm">
              <span>📅 January 3, 2027</span>
              <span>
                ✍️{' '}
                <Link href="/authors/steven-hult" className="text-emerald hover:underline">
                  Steven Hult
                </Link>
              </span>
              <span>🔧 Automotive Freight</span>
              <span>⏱️ 3 min read</span>
            </div>
          </div>
        </section>

        <section className="flex-1 py-16 px-4 bg-white">
          <article className="max-w-3xl mx-auto prose prose-lg">
            <p className="lead text-xl text-grey-700 mb-6">
              LTL freight carriers reject leaking or loosely strapped engines on sight. Our{' '}
              <Link href="/services/heavy-items/auto-parts-engine-crating" className="text-emerald font-semibold hover:underline">
                engine and auto parts crating service in Austin
              </Link>{' '}
              builds bolted 4x4 skid cradles with poly spill containment so engines, transmissions, and body panels ship safely nationwide.
            </p>

            <h2>3 Rules for Shipping Engines &amp; Transmissions</h2>
            <ul>
              <li><strong>Drain All Fluids:</strong> Oil, coolant, and gear oil must be drained before crating; we line the base with heavy poly sheeting and absorbent pads.</li>
              <li><strong>Bolt to a Reinforced Skid:</strong> Engines and transmissions are bolted or heavy-strapped to prevent shifting during forklift transfers.</li>
              <li><strong>Crate-Only or Full LTL Freight:</strong> Bring your part to 3112 Windsor Rd for a custom crate or let us book liftgate freight door to door.</li>
            </ul>

            <div className="not-prose mt-8 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Shipping an Engine or Classic Car Part?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Call (512) 551-9661 or request an instant crating and freight quote.
              </p>
              <Link
                href="/services/heavy-items/auto-parts-engine-crating"
                className="inline-block px-5 py-2.5 bg-emerald text-white font-semibold rounded-lg text-sm hover:bg-emerald/90 transition"
              >
                Get an Auto Parts Crating Quote →
              </Link>
            </div>
          </article>
        </section>

        <Footer />
      </div>
    </SEOWrapper>
  )
}
