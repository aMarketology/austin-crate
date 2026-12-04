import { Metadata } from 'next'
import { generateServiceMetadata } from '@/lib/seo-utils'
import ServiceLandingLayout from '@/app/components/ServiceLandingLayout'

const SLUG = '/services/commercial-equipment-crating'

export function generateMetadata(): Metadata {
  return generateServiceMetadata({
    serviceName: 'Commercial, Lab & Office Equipment Crating Austin TX',
    description:
      'Custom crating and insured relocation freight for Austin businesses, data centers, labs, and clinics. Protect servers, lab instruments, and commercial machinery.',
    keywords: [
      'commercial equipment crating Austin TX',
      'lab equipment relocation Austin',
      'server rack crating Austin Texas',
      'office equipment shipping Austin',
      'medical clinic moving crating Austin',
    ],
    serviceUrl: SLUG,
  })
}

export default function CommercialEquipmentCratingPage() {
  return (
    <ServiceLandingLayout
      slug={SLUG}
      serviceName="Commercial, Lab & Office Equipment Crating Austin TX"
      serviceType="Commercial & Lab Equipment Crating"
      schemaDescription="Custom shock-isolated crating and insured transport for commercial, lab, server, and clinic equipment in Austin, TX."
      parentHref="/services/shipping-and-crating"
      parentLabel="Shipping & Crating"
      badge="Commercial · Labs · Data Centers"
      h1="Commercial, Lab & Office Equipment Crating in Austin, TX"
      heroSubtitle="Standard office movers will not insure sensitive servers, lab analyzers, or calibrated machinery. We build anti-static, shock-isolated crates for Austin business relocations and multi-site rollouts."
      heroImage="/IMG_2983.jpg"
      heroImageAlt="Commercial freight secured and crated in Austin TX"
      introHeading="Zero-Downtime Crating for High-Value Business Assets"
      introParagraphs={[
        'When an Austin biotech lab, medical clinic, tech office, or manufacturing facility relocates or ships equipment to another branch, cardboard boxes and generic movers create massive risk. A single dropped server rack or uncalibrated optical analyzer can halt operations for weeks.',
        'Austin Crate & Freight partners with IT managers, lab directors, and facilities teams to custom-crate sensitive commercial hardware with anti-static foam, shock-absorbing skids, and full-value transit protection.',
      ]}
      features={[
        {
          title: 'Anti-Static & Shock-Isolated Interiors',
          desc: 'ESD-safe pink poly, multi-density Ethafoam, and floating-deck skids protect calibrated optics, servers, and diagnostic hardware.',
        },
        {
          title: 'Fleet & Multi-Unit Standardization',
          desc: 'Shipping 10+ identical kiosks, displays, or lab units? We build repeatable, reusable, or stackable crates to keep unit costs down.',
        },
        {
          title: 'After-Hours & Weekend Scheduling',
          desc: 'We coordinate around your clinic, lab, or office downtime windows so business operations are never disrupted.',
        },
        {
          title: 'COI & Commercial Compliance Ready',
          desc: 'Certificates of Insurance (COI) for Austin Class-A office buildings and medical campuses provided upon request.',
        },
      ]}
      steps={[
        {
          step: 'Step 1',
          title: 'Equipment List & Site Requirements',
          desc: 'Send us unit dimensions, weights, building COI/dock rules, and target relocation or shipping dates.',
        },
        {
          step: 'Step 2',
          title: 'Custom Crate & Fleet Quote',
          desc: 'We engineer the right crate spec—single-use, reusable ramp crates, or ISPM-15 export—with clear pricing.',
        },
        {
          step: 'Step 3',
          title: 'On-Site Pack or Shop Crating',
          desc: 'Our crew packs and crates equipment cleanly with ESD/foam protection and TiltWatch/ShockWatch indicators.',
        },
        {
          step: 'Step 4',
          title: 'Dedicated or LTL Commercial Freight',
          desc: 'Dispatched via air-ride freight across Austin, Texas, or nationwide with scheduled dock/inside delivery.',
        },
      ]}
      idealForHeading="Commercial Assets We Crate & Ship"
      idealForItems={[
        'Server racks, UPS units & data center hardware',
        'Biotech, analytical & cleanroom lab instruments',
        'Medical, dental & imaging clinic equipment',
        'Commercial printers, plotters & CNC machines',
        'Trade show booths, kiosks & AV walls',
        'Executive conference tables & architectural pieces',
      ]}
      faqs={[
        {
          question: 'Can you provide a Certificate of Insurance (COI) for our Austin building?',
          answer:
            'Yes. We routinely provide COIs naming property management for downtown Austin high-rises, medical campuses, and commercial business parks.',
        },
        {
          question: 'Do you build reusable crates with ramps for trade shows or demo gear?',
          answer:
            'Yes. We can build latched, hinged, or ramp-equipped reusable crates for equipment that travels between client sites or events.',
        },
        {
          question: 'Can you handle multi-unit commercial rollouts?',
          answer:
            'Yes. Contact us with your unit count and dimensions for volume crate fabrication and scheduled freight.',
        },
      ]}
      relatedLinks={[
        { label: 'Servers & IT Hardware', href: '/services/shipping-and-crating/servers-it-hardware' },
        { label: 'Medical & Lab Equipment', href: '/services/medical-equipment' },
        { label: 'Trade Show Booths & Displays', href: '/services/shipping-and-crating/trade-show-booths-displays' },
      ]}
    />
  )
}
