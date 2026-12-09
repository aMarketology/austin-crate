import { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'
import SEOWrapper from '@/app/components/SEOWrapper'
import { getEntry } from '@/lib/content-registry'

const SLUG = '/blog/interior-designer-freight-receiving-austin'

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
    keywords: ['interior designer freight receiving Austin'],
  }
}

export default function InteriorDesignerFreightReceivingBlog() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Interior Designer Freight Receiving in Austin: How It Works',
    description:
      'How Austin interior designers use local freight receiving, damage inspection, and white-glove install to eliminate jobsite delivery chaos.',
    image: 'https://austincrate.com/IMG_2984.jpg',
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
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
              Interior Designer Freight Receiving in Austin: How It Works
            </h1>
            <div className="flex flex-wrap gap-4 text-grey-300 text-sm">
              <span>📅 December 10, 2026</span>
              <span>
                ✍️{' '}
                <Link href="/authors/steven-hult" className="text-emerald hover:underline">
                  Steven Hult
                </Link>
              </span>
              <span>🏠 Designer Logistics</span>
              <span>⏱️ 3 min read</span>
            </div>
          </div>
        </section>

        <section className="flex-1 py-16 px-4 bg-white">
          <article className="max-w-3xl mx-auto prose prose-lg">
            <p className="lead text-xl text-grey-700 mb-6">
              Shipping custom trade furniture straight to a client&apos;s driveway leads to missed LTL windows, curbside drops, and denied concealed-damage claims. Using a dedicated{' '}
              <Link href="/services/interior-designer-freight-receiving" className="text-emerald font-semibold hover:underline">
                interior designer freight receiving service in Austin
              </Link>{' '}
              solves all three.
            </p>

            <h2>What Happens When Your Vendor Ships to Us</h2>
            <ul>
              <li><strong>Immediate Inspection:</strong> We open, inspect, and photograph every piece at delivery before signing off, protecting your vendor damage claims.</li>
              <li><strong>Consolidation:</strong> We hold orders from multiple vendors under your project name until your jobsite is ready.</li>
              <li><strong>White-Glove Install Day:</strong> Our crew delivers everything together, places each item per your floor plan, and removes all crating debris.</li>
            </ul>

            <div className="not-prose mt-8 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Set Up Austin Freight Receiving</h3>
              <p className="text-gray-600 text-sm mb-4">
                Use our Austin receiving address for your next residential or commercial design install.
              </p>
              <Link
                href="/services/interior-designer-freight-receiving"
                className="inline-block px-5 py-2.5 bg-emerald text-white font-semibold rounded-lg text-sm hover:bg-emerald/90 transition"
              >
                Get a Designer Receiving Quote →
              </Link>
            </div>
          </article>
        </section>

        <Footer />
      </div>
    </SEOWrapper>
  )
}
