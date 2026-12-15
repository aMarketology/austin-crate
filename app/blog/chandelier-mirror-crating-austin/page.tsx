import { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'
import SEOWrapper from '@/app/components/SEOWrapper'
import { getEntry } from '@/lib/content-registry'

const SLUG = '/blog/chandelier-mirror-crating-austin'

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
    keywords: ['chandelier and mirror crating Austin'],
  }
}

export default function ChandelierMirrorCratingBlog() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Chandelier & Antique Mirror Crating in Austin, TX',
    description:
      'Why crystal chandeliers and oversized mirrors shatter in standard boxes, and how suspension-rigged and vertical slot crates prevent breakage.',
    image: 'https://austincrate.com/IMG_2982.jpg',
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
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
              Chandelier &amp; Antique Mirror Crating in Austin, TX
            </h1>
            <div className="flex flex-wrap gap-4 text-grey-300 text-sm">
              <span>📅 December 26, 2026</span>
              <span>
                ✍️{' '}
                <Link href="/authors/steven-hult" className="text-emerald hover:underline">
                  Steven Hult
                </Link>
              </span>
              <span>✨ Fragile Crating</span>
              <span>⏱️ 3 min read</span>
            </div>
          </div>
        </section>

        <section className="flex-1 py-16 px-4 bg-white">
          <article className="max-w-3xl mx-auto prose prose-lg">
            <p className="lead text-xl text-grey-700 mb-6">
              Standard parcel carriers will not cover glass breakage, and cardboard boxes collapse under lateral freight pressure. Our{' '}
              <Link href="/services/fine-art/chandelier-mirror-crating" className="text-emerald font-semibold hover:underline">
                chandelier and mirror crating service in Austin
              </Link>{' '}
              uses internal suspension rigs and vertical slot crates so fragile glass arrives intact.
            </p>

            <h2>How We Crate Glass Fixtures &amp; Mirrors</h2>
            <ul>
              <li><strong>Suspension-Rigged Chandelier Crates:</strong> The frame hangs from an overhead cross-beam inside the crate while loose crystal strands and globes are wrapped and boxed separately.</li>
              <li><strong>Upright Vertical Mirror Crates:</strong> Oversized mirrors ship strictly on edge—never flat—with foam corner guards and TiltWatch indicators.</li>
            </ul>

            <div className="not-prose mt-8 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Shipping a Chandelier or Oversized Mirror?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Send dimensions and photos for a custom crating and freight quote.
              </p>
              <Link
                href="/services/fine-art/chandelier-mirror-crating"
                className="inline-block px-5 py-2.5 bg-emerald text-white font-semibold rounded-lg text-sm hover:bg-emerald/90 transition"
              >
                Get a Chandelier &amp; Mirror Quote →
              </Link>
            </div>
          </article>
        </section>

        <Footer />
      </div>
    </SEOWrapper>
  )
}
