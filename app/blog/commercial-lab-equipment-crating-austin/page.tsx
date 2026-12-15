import { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'
import SEOWrapper from '@/app/components/SEOWrapper'
import { getEntry } from '@/lib/content-registry'

const SLUG = '/blog/commercial-lab-equipment-crating-austin'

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
    keywords: ['commercial and lab equipment crating Austin'],
  }
}

export default function CommercialLabCratingBlog() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Commercial & Lab Equipment Crating in Austin, TX',
    description:
      'What standard office movers will not insure: ESD-safe, shock-isolated crating for Austin servers, lab analyzers, and clinic equipment.',
    image: 'https://austincrate.com/IMG_2983.jpg',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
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
              Commercial &amp; Lab Equipment Crating in Austin, TX
            </h1>
            <div className="flex flex-wrap gap-4 text-grey-300 text-sm">
              <span>📅 December 30, 2026</span>
              <span>
                ✍️{' '}
                <Link href="/authors/steven-hult" className="text-emerald hover:underline">
                  Steven Hult
                </Link>
              </span>
              <span>🔬 Commercial Logistics</span>
              <span>⏱️ 3 min read</span>
            </div>
          </div>
        </section>

        <section className="flex-1 py-16 px-4 bg-white">
          <article className="max-w-3xl mx-auto prose prose-lg">
            <p className="lead text-xl text-grey-700 mb-6">
              Standard office movers exclude high-value servers, calibrated lab instruments, and imaging hardware from transit coverage. Our{' '}
              <Link href="/services/commercial-equipment-crating" className="text-emerald font-semibold hover:underline">
                commercial and lab equipment crating in Austin
              </Link>{' '}
              protects business-critical assets with anti-static foam, floating skids, and COI-ready scheduling.
            </p>

            <h2>Built for Labs, Clinics &amp; IT Teams</h2>
            <ul>
              <li><strong>ESD &amp; Shock Isolation:</strong> Anti-static wrapping and multi-density Ethafoam prevent vibration and static damage.</li>
              <li><strong>Building COI Ready:</strong> Certificates of Insurance provided for Austin Class-A offices and medical campuses.</li>
              <li><strong>Reusable Fleet Crates:</strong> Latched or ramp-equipped crates available for multi-site rollouts and trade shows.</li>
            </ul>

            <div className="not-prose mt-8 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Planning a Commercial or Lab Move?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Send your equipment list and dock requirements for a custom crating and freight quote.
              </p>
              <Link
                href="/services/commercial-equipment-crating"
                className="inline-block px-5 py-2.5 bg-emerald text-white font-semibold rounded-lg text-sm hover:bg-emerald/90 transition"
              >
                Request a Commercial Quote →
              </Link>
            </div>
          </article>
        </section>

        <Footer />
      </div>
    </SEOWrapper>
  )
}
