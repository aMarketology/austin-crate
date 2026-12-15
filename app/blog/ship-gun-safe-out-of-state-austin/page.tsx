import { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'
import SEOWrapper from '@/app/components/SEOWrapper'
import { getEntry } from '@/lib/content-registry'

const SLUG = '/blog/ship-gun-safe-out-of-state-austin'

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
    keywords: ['ship gun safe out of state Austin'],
  }
}

export default function ShipGunSafeOutOfStateBlog() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Crate & Ship a Gun Safe Out of State from Austin',
    description:
      'Why gun safes require reinforced 4x4 skids, discreet enclosed wood crates, and liftgate LTL freight when moving out of state from Austin, TX.',
    image: 'https://austincrate.com/IMG_2980.jpg',
    datePublished: '2027-01-11',
    dateModified: '2027-01-11',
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
              How to Crate &amp; Ship a Gun Safe Out of State from Austin
            </h1>
            <div className="flex flex-wrap gap-4 text-grey-300 text-sm">
              <span>📅 January 11, 2027</span>
              <span>
                ✍️{' '}
                <Link href="/authors/steven-hult" className="text-emerald hover:underline">
                  Steven Hult
                </Link>
              </span>
              <span>🔒 Heavy Rigging</span>
              <span>⏱️ 3 min read</span>
            </div>
          </div>
        </section>

        <section className="flex-1 py-16 px-4 bg-white">
          <article className="max-w-3xl mx-auto prose prose-lg">
            <p className="lead text-xl text-grey-700 mb-6">
              Standard moving companies rarely insure 500 to 2,000 lb gun safes on long-distance hauls, and standard pallets crush under point loads. Our{' '}
              <Link href="/services/heavy-items/safe-vault-moving" className="text-emerald font-semibold hover:underline">
                Austin safe and gun vault crating service
              </Link>{' '}
              builds discreet enclosed crates on 4x4 skids and dispatches insured liftgate freight nationwide.
            </p>

            <h2>Before Shipping Your Safe</h2>
            <ul>
              <li><strong>Empty the Safe Completely:</strong> Carriers require safes to be empty for weight accuracy and safety.</li>
              <li><strong>Discreet Enclosed Crating:</strong> Full plywood walls hide brand logos and safe size in transit.</li>
              <li><strong>Liftgate or Inside Delivery:</strong> We match the truck to your destination driveway and threshold.</li>
            </ul>

            <div className="not-prose mt-8 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Get a Safe Shipping Quote</h3>
              <p className="text-gray-600 text-sm mb-4">
                Share the safe model, approximate weight, and destination ZIP for an exact quote.
              </p>
              <Link
                href="/services/heavy-items/safe-vault-moving"
                className="inline-block px-5 py-2.5 bg-emerald text-white font-semibold rounded-lg text-sm hover:bg-emerald/90 transition"
              >
                Get a Safe &amp; Vault Quote →
              </Link>
            </div>
          </article>
        </section>

        <Footer />
      </div>
    </SEOWrapper>
  )
}
