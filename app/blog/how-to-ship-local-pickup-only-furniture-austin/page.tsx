import { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'
import SEOWrapper from '@/app/components/SEOWrapper'
import { getEntry } from '@/lib/content-registry'

const SLUG = '/blog/how-to-ship-local-pickup-only-furniture-austin'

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
    keywords: ['ship 1stDibs and Marketplace furniture Austin'],
  }
}

export default function ShipLocalOnlyMarketplaceBlog() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Ship 1stDibs & Marketplace Furniture from Austin',
    description:
      'Bought a local-only piece in Austin on 1stDibs, Chairish, eBay, or Facebook Marketplace? Here is how to get it crated and shipped nationwide.',
    image: 'https://austincrate.com/IMG_3114.jpg',
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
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
              How to Ship 1stDibs &amp; Marketplace Furniture from Austin
            </h1>
            <div className="flex flex-wrap gap-4 text-grey-300 text-sm">
              <span>📅 December 14, 2026</span>
              <span>
                ✍️{' '}
                <Link href="/authors/steven-hult" className="text-emerald hover:underline">
                  Steven Hult
                </Link>
              </span>
              <span>📦 Marketplace Freight</span>
              <span>⏱️ 3 min read</span>
            </div>
          </div>
        </section>

        <section className="flex-1 py-16 px-4 bg-white">
          <article className="max-w-3xl mx-auto prose prose-lg">
            <p className="lead text-xl text-grey-700 mb-6">
              Private sellers on 1stDibs, Chairish, eBay, and Facebook Marketplace rarely have pallets, crates, or freight accounts. Our{' '}
              <Link href="/services/marketplace-freight-shipping" className="text-emerald font-semibold hover:underline">
                Austin marketplace freight shipping service
              </Link>{' '}
              handles the entire handoff for out-of-state buyers.
            </p>

            <h2>How It Works in 3 Steps</h2>
            <ol>
              <li><strong>Send the Listing &amp; ZIP:</strong> Share dimensions and your delivery ZIP for an upfront crating and freight quote.</li>
              <li><strong>We Collect &amp; Photograph:</strong> We coordinate with the Austin seller, document condition with photos, and bring the item to our shop.</li>
              <li><strong>Custom Crate &amp; Ship:</strong> We build a custom wood crate or blanket-wrap pack and ship insured to your door.</li>
            </ol>

            <div className="not-prose mt-8 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Shipping a Local-Only Austin Find?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Get a fast quote from a listing link, dimensions, and destination ZIP.
              </p>
              <Link
                href="/services/marketplace-freight-shipping"
                className="inline-block px-5 py-2.5 bg-emerald text-white font-semibold rounded-lg text-sm hover:bg-emerald/90 transition"
              >
                Request Marketplace Freight Quote →
              </Link>
            </div>
          </article>
        </section>

        <Footer />
      </div>
    </SEOWrapper>
  )
}
