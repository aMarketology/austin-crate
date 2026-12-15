import { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'
import SEOWrapper from '@/app/components/SEOWrapper'
import { getEntry } from '@/lib/content-registry'

const SLUG = '/blog/how-to-crate-grand-piano-shipping'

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
    keywords: ['how to crate a grand piano for shipping'],
  }
}

export default function HowToCrateGrandPianoBlog() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Crate a Grand Piano for Long-Distance Shipping',
    description:
      'Why baby grands and concert grands require custom skid boards, leg disassembly, and foam-suspended wood crates for interstate freight.',
    image: 'https://austincrate.com/IMG_3037.jpg',
    datePublished: '2027-01-07',
    dateModified: '2027-01-07',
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
              How to Crate a Grand Piano for Long-Distance Shipping
            </h1>
            <div className="flex flex-wrap gap-4 text-grey-300 text-sm">
              <span>📅 January 7, 2027</span>
              <span>
                ✍️{' '}
                <Link href="/authors/steven-hult" className="text-emerald hover:underline">
                  Steven Hult
                </Link>
              </span>
              <span>🎹 Piano Crating</span>
              <span>⏱️ 3 min read</span>
            </div>
          </div>
        </section>

        <section className="flex-1 py-16 px-4 bg-white">
          <article className="max-w-3xl mx-auto prose prose-lg">
            <p className="lead text-xl text-grey-700 mb-6">
              Blanket-wrap alone is not enough when a baby grand or concert grand crosses state lines on freight trucks. Our{' '}
              <Link href="/services/heavy-items/piano-shipping" className="text-emerald font-semibold hover:underline">
                Austin piano crating and shipping service
              </Link>{' '}
              protects lacquer finishes, soundboards, and cast-iron plates inside custom-engineered wood crates.
            </p>

            <h2>Grand Piano Crating Steps</h2>
            <ol>
              <li><strong>Detach Legs, Lyre &amp; Music Desk:</strong> Each component is wrapped in non-abrasive micro-foam and packed in a dedicated compartment.</li>
              <li><strong>Mount on a Padded Skid Board:</strong> The piano body rests on its flat spine on a heavy-duty skid with high-density Ethafoam suspension.</li>
              <li><strong>Enclose &amp; Ship Insured:</strong> Full plywood walls protect against dock impacts through delivery.</li>
            </ol>

            <div className="not-prose mt-8 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Need a Grand Piano Crated or Shipped?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Available as full-service white-glove shipping or crate-only for your carrier.
              </p>
              <Link
                href="/services/heavy-items/piano-shipping"
                className="inline-block px-5 py-2.5 bg-emerald text-white font-semibold rounded-lg text-sm hover:bg-emerald/90 transition"
              >
                Get a Piano Shipping Quote →
              </Link>
            </div>
          </article>
        </section>

        <Footer />
      </div>
    </SEOWrapper>
  )
}
