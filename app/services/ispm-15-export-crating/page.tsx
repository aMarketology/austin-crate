import { Metadata } from 'next'
import { generateServiceMetadata } from '@/lib/seo-utils'
import ServiceLandingLayout from '@/app/components/ServiceLandingLayout'

const SLUG = '/services/ispm-15-export-crating'

export function generateMetadata(): Metadata {
  return generateServiceMetadata({
    serviceName: 'ISPM-15 Export & International Crating Austin TX',
    description:
      'Certified ISPM-15 heat-treated wood crates for international air and ocean freight in Austin, TX. Compliant stamping for semiconductor, aerospace, and household exports.',
    keywords: [
      'ISPM-15 crating Austin TX',
      'export crating Austin Texas',
      'heat treated wood crates Austin',
      'international shipping crates Austin',
      'ISPM 15 certified crate Austin',
    ],
    serviceUrl: SLUG,
  })
}

export default function Ispm15ExportCratingPage() {
  return (
    <ServiceLandingLayout
      slug={SLUG}
      serviceName="ISPM-15 Export & International Crating Austin TX"
      serviceType="ISPM-15 Certified Export Crating"
      schemaDescription="Certified ISPM-15 heat-treated wood export crating for air and ocean freight in Austin, TX."
      parentHref="/services/shipping-and-crating"
      parentLabel="Shipping & Crating"
      badge="ISPM-15 Certified · Export Ready"
      h1="ISPM-15 Export & International Crating in Austin, TX"
      heroSubtitle="Customs rejects non-compliant wood packaging at the port—costing thousands in demurrage. We build certified ISPM-15 heat-treated crates engineered for international air and ocean freight."
      heroImage="/IMG_2981.jpg"
      heroImageAlt="Certified ISPM-15 heat-treated export crate in Austin TX"
      introHeading="Port-Compliant Heat-Treated Crates Built in Austin"
      introParagraphs={[
        'Every international shipment using solid wood packaging must comply with ISPM-15 phytosanitary standards—meaning heat-treated (HT) lumber with an official IPPC compliance stamp on two opposite exterior sides. Untreated wood crates get quarantined, fumigated at your expense, or turned away at customs.',
        'Austin Crate & Freight builds custom ISPM-15 certified export crates for Central Texas semiconductor fabs, aerospace suppliers, medical manufacturers, galleries, and families relocating overseas.',
      ]}
      features={[
        {
          title: 'Official IPPC / ISPM-15 Stamping',
          desc: 'Every export crate is built with certified heat-treated lumber and stamped clearly on opposite sides for seamless customs clearance.',
        },
        {
          title: 'Moisture Barrier & VCI Protection',
          desc: 'Optional foil vapor barriers, desiccant packs, and VCI corrosion-inhibiting wraps protect metal and electronics during ocean transit.',
        },
        {
          title: 'Air-Freight & Container Optimization',
          desc: 'We engineer external dimensions to fit standard air-cargo pallets (ULD) or 20ft/40ft ocean containers without wasted dimensional weight.',
        },
        {
          title: 'Hinged / Removable Inspection Lids',
          desc: 'Screwed or latch-secured access panels let customs inspectors open and reseal crates without destroying the structure.',
        },
      ]}
      steps={[
        {
          step: 'Step 1',
          title: 'Share Dimensions & Destination Country',
          desc: 'Provide equipment or item dimensions, weight, mode (air vs. ocean), and any forwarder specs.',
        },
        {
          step: 'Step 2',
          title: 'Export Spec & Foam Engineering',
          desc: 'We design an ISPM-15 crate with internal blocking, shock isolation, and moisture protection.',
        },
        {
          step: 'Step 3',
          title: 'Build, Stamp & Pack',
          desc: 'Crates are built and stamped at our Austin facility—either packed by us or delivered empty to your dock.',
        },
        {
          step: 'Step 4',
          title: 'Ready for Your Forwarder or Dispatch',
          desc: 'Hand off directly to your international freight forwarder or let us coordinate drayage and air/ocean booking.',
        },
      ]}
      idealForHeading="Export Shipments We Crate"
      idealForItems={[
        'Semiconductor & cleanroom tooling',
        'Aerospace & defense assemblies',
        'Industrial machinery & CNC components',
        'Medical & laboratory instruments',
        'Fine art & museum international loans',
        'Overseas household & heirloom moves',
      ]}
      faqs={[
        {
          question: 'Do your export crates include the official ISPM-15 stamp?',
          answer:
            'Yes. All our export crates use certified heat-treated (HT) lumber and carry the official IPPC ISPM-15 stamp required by international customs.',
        },
        {
          question: 'Can we order empty ISPM-15 crates for our team to pack?',
          answer:
            'Yes! Many Austin manufacturers and tech companies order custom-sized ISPM-15 crates built to their CAD or dimensional specs so their own team can load them.',
        },
        {
          question: 'How fast can you build an export crate?',
          answer:
            'Standard custom ISPM-15 crates are typically built within 2–4 business days, with expedited turnaround available for urgent AOG or fab shipments.',
        },
      ]}
      defaultServiceType="crate"
      relatedLinks={[
        { label: 'Semiconductor & Precision Tech', href: '/services/shipping-and-crating/semiconductor-precision-tech' },
        { label: 'Aerospace & Specialty Parts', href: '/services/shipping-and-crating/aerospace-specialty-parts' },
        { label: 'Buy a Custom Crate', href: '/buy-a-crate' },
      ]}
    />
  )
}
