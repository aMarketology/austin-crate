import { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'
import SEOWrapper from '@/app/components/SEOWrapper'
import { getEntry } from '@/lib/content-registry'

const SLUG = '/blog/austin-estate-auction-shipping-antiques'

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
    keywords: ['Austin estate auction shipping antiques'],
  }
}

export default function AustinEstateAuctionBlog() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Austin Estate Auction? How to Crate & Ship Antiques Out of State',
    description:
      'Won an Austin estate auction or settling a family estate? Here is how to get antiques crated and shipped out of state within tight pickup windows.',
    image: 'https://austincrate.com/IMG_3954_1686069785125.jpg',
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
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
              Austin Estate Auction? How to Crate &amp; Ship Antiques Out of State
            </h1>
            <div className="flex flex-wrap gap-4 text-grey-300 text-sm">
              <span>📅 December 22, 2026</span>
              <span>
                ✍️{' '}
                <Link href="/authors/steven-hult" className="text-emerald hover:underline">
                  Steven Hult
                </Link>
              </span>
              <span>🏛️ Estate &amp; Auction Shipping</span>
              <span>⏱️ 3 min read</span>
            </div>
          </div>
        </section>

        <section className="flex-1 py-16 px-4 bg-white">
          <article className="max-w-3xl mx-auto prose prose-lg">
            <p className="lead text-xl text-grey-700 mb-6">
              Auction houses and Austin estate liquidators give buyers 48 to 72 hours to clear won lots—and they do not pack or ship antiques. Our{' '}
              <Link href="/services/estate-auction-shipping" className="text-emerald font-semibold hover:underline">
                Austin estate &amp; auction shipping service
              </Link>{' '}
              handles release coordination, museum-grade crating, and insured out-of-state delivery.
            </p>

            <h2>How Out-of-State Buyers Ship Won Lots</h2>
            <ol>
              <li><strong>Send Your Invoice &amp; Lot Numbers:</strong> Share the auction house contact, dimensions, and destination ZIP code.</li>
              <li><strong>Authorize Release:</strong> Name Austin Crate &amp; Freight as your release agent so our crew can collect on your behalf.</li>
              <li><strong>Custom Crate &amp; Insured Freight:</strong> We photograph condition, custom-crate fragile antiques at our shop, and ship nationwide (or split lots to multiple family addresses).</li>
            </ol>

            <div className="not-prose mt-8 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Need Fast Auction or Estate Shipping?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Call (512) 551-9661 or request an itemized crating and freight quote online.
              </p>
              <Link
                href="/services/estate-auction-shipping"
                className="inline-block px-5 py-2.5 bg-emerald text-white font-semibold rounded-lg text-sm hover:bg-emerald/90 transition"
              >
                Get an Estate Shipping Quote →
              </Link>
            </div>
          </article>
        </section>

        <Footer />
      </div>
    </SEOWrapper>
  )
}
