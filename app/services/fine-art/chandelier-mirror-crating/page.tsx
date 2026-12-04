import { Metadata } from 'next'
import { generateServiceMetadata } from '@/lib/seo-utils'
import ServiceLandingLayout from '@/app/components/ServiceLandingLayout'

const SLUG = '/services/fine-art/chandelier-mirror-crating'

export function generateMetadata(): Metadata {
  return generateServiceMetadata({
    serviceName: 'Chandelier & Oversized Mirror Crating Austin TX',
    description:
      'Custom crating and white-glove shipping for crystal chandeliers, Murano glass fixtures, and oversized antique mirrors in Austin, TX. Suspension-rigged crates and insured freight.',
    keywords: [
      'chandelier shipping Austin TX',
      'chandelier crating Austin',
      'oversized mirror shipping Austin',
      'antique mirror crating Austin Texas',
      'crystal chandelier freight Austin',
    ],
    serviceUrl: SLUG,
  })
}

export default function ChandelierMirrorCratingPage() {
  return (
    <ServiceLandingLayout
      slug={SLUG}
      serviceName="Chandelier & Oversized Mirror Crating Austin TX"
      serviceType="Fragile Lighting & Mirror Crating"
      schemaDescription="Custom suspension crating and white-glove shipping for chandeliers and oversized mirrors in Austin, TX."
      parentHref="/services/fine-art"
      parentLabel="Fine Art & Fragile Shipping"
      badge="Fragile Specialty · Austin, TX"
      h1="Chandelier & Oversized Mirror Crating in Austin, TX"
      heroSubtitle="Crystal chandeliers and oversized mirrors shatter in standard boxes. We build custom suspension-rigged wood crates and vertical A-frame mirror crates for zero-breakage shipping."
      heroImage="/IMG_2982.jpg"
      heroImageAlt="Fine art and fragile glass crating in Austin TX"
      introHeading="Engineered Protection for Zero-Tolerance Fragile Pieces"
      introParagraphs={[
        'Once a chandelier is uninstalled or a 7-foot antique mirror is sold, standard parcel carriers will not cover glass breakage—and cardboard boxes collapse under the slightest lateral pressure.',
        'We build internal suspension rigs for chandeliers (so crystals and arms never bear weight against crate walls) and upright, foam-lined slot crates for oversized mirrors so glass stays vertical and stress-free throughout transit.',
      ]}
      features={[
        {
          title: 'Internal Chandelier Suspension Rigs',
          desc: 'Frames hang from an overhead cross-beam inside the crate while individual crystal strands and globes are wrapped and boxed separately.',
        },
        {
          title: 'Vertical Upright Mirror Crates',
          desc: 'Mirrors and glass panels ship strictly upright on edge—never flat—with corner-guard foam and glass-masking protection.',
        },
        {
          title: 'TiltWatch & ShockWatch Indicators',
          desc: 'Optional impact and tip-monitoring labels alert every freight handler to keep the crate upright and shock-free.',
        },
        {
          title: 'Designer, Estate & Auction Friendly',
          desc: 'Ideal for Austin interior designers, lighting showrooms, antique dealers, and homeowners relocating heirloom fixtures.',
        },
      ]}
      steps={[
        {
          step: 'Step 1',
          title: 'Send Dimensions & Photos',
          desc: 'Share overall height, width, depth, and whether the chandelier has detachable crystal drops or glass shades.',
        },
        {
          step: 'Step 2',
          title: 'Custom Crate & Suspension Design',
          desc: 'We build a custom upright mirror crate or suspended chandelier frame crate lined with multi-density foam.',
        },
        {
          step: 'Step 3',
          title: 'Detailed Wrapping & Tagging',
          desc: 'Loose crystals, bobeches, and shades are individually wrapped, labeled, and cushioned in separate compartments.',
        },
        {
          step: 'Step 4',
          title: 'White-Glove or Insured Freight',
          desc: 'Delivered safely across Austin, Texas, or nationwide with full-value transit protection.',
        },
      ]}
      idealForHeading="Fixtures & Mirrors We Crate"
      idealForItems={[
        'Crystal & Murano glass chandeliers',
        'Large brass, wrought-iron & designer light fixtures',
        'Oversized gilt & antique French mirrors',
        'Floor-to-ceiling leaning mirrors',
        'Custom beveled glass & stained-glass panels',
        'Sconces & gallery lighting installations',
      ]}
      faqs={[
        {
          question: 'Do you uninstall chandeliers from the ceiling?',
          answer:
            'For electrical safety, a licensed electrician should disconnect and lower the fixture first. Once it is down, we handle all wrapping, crystal packing, custom crating, and shipping.',
        },
        {
          question: 'Why must oversized mirrors ship upright?',
          answer:
            'Large glass panes flex and crack under their own weight when laid flat over road bumps. Upright vertical crating distributes stress along the edge and prevents shattering.',
        },
        {
          question: 'Can you crate a chandelier for an out-of-state buyer?',
          answer:
            'Yes. We regularly crate and ship chandeliers and mirrors for Austin designers, antique sellers, and 1stDibs/Chairish transactions.',
        },
      ]}
      relatedLinks={[
        { label: 'Glass Art Shipping', href: '/services/fine-art/glass-art-shipping' },
        { label: 'Interior Designer Receiving', href: '/services/interior-designer-freight-receiving' },
        { label: 'Antique Shipping Guide', href: '/blog/antique-shipping-guide' },
      ]}
    />
  )
}
