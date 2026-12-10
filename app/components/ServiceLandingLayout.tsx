import Link from 'next/link'
import Image from 'next/image'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'
import Breadcrumbs from '@/app/components/Breadcrumbs'
import SEOWrapper from '@/app/components/SEOWrapper'
import ServiceQuoteForm from '@/app/components/ServiceQuoteForm'
import { generateServiceSchema, SITE_CONFIG } from '@/lib/seo-utils'

export interface ServiceFeature {
  title: string
  desc: string
}

export interface ServiceStep {
  step: string
  title: string
  desc: string
}

export interface ServiceFaq {
  question: string
  answer: string
}

export interface ServiceLandingProps {
  slug: string
  serviceName: string
  serviceType: string
  schemaDescription: string
  parentHref: string
  parentLabel: string
  badge: string
  h1: string
  heroSubtitle: string
  heroImage: string
  heroImageAlt: string
  introHeading: string
  introParagraphs: string[]
  features: ServiceFeature[]
  processHeading?: string
  steps: ServiceStep[]
  idealForHeading?: string
  idealForItems: string[]
  faqs: ServiceFaq[]
  relatedLinks?: { label: string; href: string }[]
  defaultServiceType?: 'shipping' | 'crate'
}

/**
 * Shared layout for customer-journey and high-ticket item service pages.
 * Renders Service + FAQPage JSON-LD, conversion-focused hero, process steps,
 * inline ServiceQuoteForm, and FAQs.
 */
export default function ServiceLandingLayout({
  slug,
  serviceName,
  serviceType,
  schemaDescription,
  parentHref,
  parentLabel,
  badge,
  h1,
  heroSubtitle,
  heroImage,
  heroImageAlt,
  introHeading,
  introParagraphs,
  features,
  processHeading = 'How the Process Works',
  steps,
  idealForHeading = 'What We Crate & Ship',
  idealForItems,
  faqs,
  relatedLinks = [],
  defaultServiceType = 'shipping',
}: ServiceLandingProps) {
  const serviceSchema = generateServiceSchema({
    serviceName,
    description: schemaDescription,
    serviceType,
  })

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <SEOWrapper slug={slug}>
      <div className="min-h-screen bg-white flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        <Navigation />
        <Breadcrumbs />

        {/* Hero */}
        <section className="bg-gradient-to-br from-grey-900 to-grey-800 text-white pt-28 md:pt-32 pb-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Link href={parentHref} className="text-emerald hover:underline mb-4 inline-block text-sm">
                  ← {parentLabel}
                </Link>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-grey-700 bg-grey-800/50 mb-6 ml-3">
                  <span className="text-xs font-medium text-grey-300 uppercase tracking-widest">
                    {badge}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{h1}</h1>
                <p className="text-lg md:text-xl text-grey-300 mb-8">{heroSubtitle}</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#quote-form"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-emerald rounded-lg font-medium text-white hover:bg-emerald/90 transition-all duration-300"
                  >
                    Get Free Quote →
                  </a>
                  <a
                    href="tel:(512) 551-9661"
                    className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-grey-800/50 border border-grey-700 rounded-lg font-medium text-grey-200 hover:bg-grey-700/50 backdrop-blur-sm transition-all duration-300"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              </div>
              <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden border-2 border-grey-700 shadow-xl">
                <Image
                  src={heroImage}
                  alt={heroImageAlt}
                  fill
                  className="object-cover"
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={70}
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgIBAwQDAAAAAAAAAAAAAQIDBAAFESEGEjFBE1Fx/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEZEQA/ANE6Z1C7e0WvZvStNOxlzI/s+d/Z9+xXURoUQEGoCf/Z"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Intro + Features */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{introHeading}</h2>
            {introParagraphs.map((p, idx) => (
              <p key={idx} className="text-gray-700 text-lg mb-4 leading-relaxed">
                {p}
              </p>
            ))}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {features.map((f, i) => (
                <div key={i} className="p-5 bg-gray-50 border border-gray-200 rounded-xl">
                  <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process + Ideal For */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{processHeading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {steps.map((s) => (
                <div key={s.step} className="bg-white p-6 rounded-xl border border-gray-200">
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full mb-3">
                    {s.step}
                  </span>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{s.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{idealForHeading}</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                {idealForItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Inline Quote Form */}
        <section className="py-16 px-4 bg-gradient-to-br from-grey-900 to-grey-800">
          <div className="max-w-3xl mx-auto">
            <ServiceQuoteForm
              serviceName={serviceName}
              defaultServiceType={defaultServiceType}
            />
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="p-6 bg-gray-50 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>

            {relatedLinks.length > 0 && (
              <div className="mt-10 pt-8 border-t border-gray-200">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
                  Related Services &amp; Guides
                </h3>
                <div className="flex flex-wrap gap-3">
                  {relatedLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3.5 py-2 rounded-lg transition-colors"
                    >
                      {link.label} →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </SEOWrapper>
  )
}
