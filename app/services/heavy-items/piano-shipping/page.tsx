import { Metadata } from 'next'
import { generateServiceMetadata } from '@/lib/seo-utils'
import ServiceLandingLayout from '@/app/components/ServiceLandingLayout'

const SLUG = '/services/heavy-items/piano-shipping'

export function generateMetadata(): Metadata {
  return generateServiceMetadata({
    serviceName: 'Piano Shipping & Crating Austin TX',
    description:
      'Custom piano crating and white-glove piano shipping in Austin, TX. Uprights, baby grands, and concert grands protected with skid boards, climate-safe packing, and insured freight.',
    keywords: [
      'piano shipping Austin TX',
      'piano crating Austin Texas',
      'ship baby grand piano Austin',
      'upright piano movers Austin',
      'long distance piano shipping Austin',
    ],
    serviceUrl: SLUG,
  })
}

export default function PianoShippingPage() {
  return (
    <ServiceLandingLayout
      slug={SLUG}
      serviceName="Piano Shipping & Crating Austin TX"
      serviceType="Specialty Piano Shipping"
      schemaDescription="Custom piano crating, skid-board rigging, and long-distance white-glove piano shipping in Austin, TX."
      parentHref="/services/heavy-items"
      parentLabel="Heavy Item Shipping"
      badge="Specialty Freight · Austin, TX"
      h1="Piano Shipping & Custom Crating in Austin, TX"
      heroSubtitle="Upright pianos, baby grands, and concert grands require custom skid-board crating, climate-aware wrapping, and zero-tilt rigging. We crate and ship pianos safely across Texas and nationwide."
      heroImage="/IMG_3037.jpg"
      heroImageAlt="Custom wood crating for heavy specialty items in Austin TX"
      introHeading="Why Pianos Require Custom Crating for Long-Distance Freight"
      introParagraphs={[
        'A piano combines 400 to 1,200+ lbs of cast-iron plate tension with delicate soundboards, ivory or synthetic keys, and high-gloss lacquer finishes. Standard freight carriers refuse uncrated pianos, and general movers rarely build climate-buffered wood crates for interstate transit.',
        'At Austin Crate & Freight, we build custom-fitted plywood crates and heavy-duty skid boards engineered around your exact piano model—whether you need full-service shipping from Austin or a custom crate built for your carrier.',
      ]}
      features={[
        {
          title: 'Custom Skid Boards & Leg Removal',
          desc: 'Grand piano legs, lyre, and music desk are removed, padded, and secured inside dedicated compartments while the body rests on a padded skid.',
        },
        {
          title: 'Lacquer & Finish Protection',
          desc: 'Non-abrasive micro-foam, acid-free tissue, and quilted blankets prevent rub marks or heat-imprint damage on ebony and walnut finishes.',
        },
        {
          title: 'Shock-Isolated Internal Blocking',
          desc: 'High-density Ethafoam and wood blocking keep the piano immobilized inside the crate through liftgate transfers and linehaul freight.',
        },
        {
          title: 'Crate-Only or Door-to-Door Freight',
          desc: 'Choose full white-glove transport across the U.S. or have our Austin workshop build an ISPM-15 export or domestic crate for your carrier.',
        },
      ]}
      steps={[
        {
          step: 'Step 1',
          title: 'Share Piano Type & Destination',
          desc: 'Tell us whether it is a spinet, upright, baby grand, or concert grand, along with stairs/access details and destination ZIP.',
        },
        {
          step: 'Step 2',
          title: 'Engineering & Custom Crate Build',
          desc: 'We measure and build a reinforced skid-base crate at our Windsor Rd shop with internal foam suspension and hardware storage.',
        },
        {
          step: 'Step 3',
          title: 'Disassembly, Wrapping & Loading',
          desc: 'Trained handlers pad the lid, keyboard, and rim, detach legs/pedals where needed, and secure the instrument inside the crate.',
        },
        {
          step: 'Step 4',
          title: 'Insured Transit & Delivery',
          desc: 'Your piano travels on air-ride, climate-protected freight with full tracking and optional inside placement at destination.',
        },
      ]}
      idealForHeading="Piano Types We Crate & Ship"
      idealForItems={[
        'Spinet & console upright pianos',
        'Studio & full-size upright pianos',
        'Baby grand & parlor grand pianos',
        'Concert grand pianos (up to 9 ft)',
        'Digital & hybrid stage pianos',
        'Harpsichords & antique keyboard instruments',
      ]}
      faqs={[
        {
          question: 'How much does it cost to ship a piano from Austin?',
          answer:
            'Upright piano crating and domestic freight typically starts around $650–$1,200+ depending on distance and stairs, while baby grand crating and long-distance shipping ranges from $1,200–$2,800+. Request a quote for an exact price.',
        },
        {
          question: 'Can you build just the shipping crate for my piano?',
          answer:
            'Yes. If you already have a freight carrier or international forwarder booked, we can build a custom domestic or ISPM-15 export crate for your piano.',
        },
        {
          question: 'Will my piano need tuning after shipping?',
          answer:
            'Yes, any piano moved across climates or long distances should sit for 2–3 weeks to acclimate before a local technician tunes it.',
        },
      ]}
      relatedLinks={[
        { label: 'Piano Shipping Cost Guide (Blog)', href: '/blog/piano-shipping-austin' },
        { label: 'Heavy Item Shipping Hub', href: '/services/heavy-items' },
        { label: 'ISPM-15 Export Crating', href: '/services/ispm-15-export-crating' },
      ]}
    />
  )
}
