import { Metadata } from 'next'
import { generateServiceMetadata } from '@/lib/seo-utils'
import ServiceLandingLayout from '@/app/components/ServiceLandingLayout'

const SLUG = '/services/interior-designer-freight-receiving'

export function generateMetadata(): Metadata {
  return generateServiceMetadata({
    serviceName: 'Interior Designer Freight Receiving & White-Glove Delivery Austin TX',
    description:
      'Austin receiving warehouse, freight damage inspection, consolidation, and white-glove client delivery for interior designers and home stagers. Call (512) 551-9661.',
    keywords: [
      'interior designer receiving warehouse Austin TX',
      'designer freight receiving Austin',
      'white glove furniture delivery for designers Austin',
      'home stager freight receiving Austin',
      'custom furniture inspection Austin',
    ],
    serviceUrl: SLUG,
  })
}

export default function InteriorDesignerFreightReceivingPage() {
  return (
    <ServiceLandingLayout
      slug={SLUG}
      serviceName="Interior Designer Freight Receiving & White-Glove Delivery"
      serviceType="Designer Receiving & White-Glove Logistics"
      schemaDescription="Dedicated freight receiving, damage inspection, consolidation, and white-glove installation for Austin interior designers and home stagers."
      parentHref="/services"
      parentLabel="All Services"
      badge="For Interior Designers & Stagers"
      h1="Freight Receiving & White-Glove Delivery for Austin Interior Designers"
      heroSubtitle="Stop coordinating 10 separate LTL deliveries to a client’s driveway. Ship vendor orders to us—we receive, inspect for concealed damage, consolidate, and deliver white-glove on install day."
      heroImage="/IMG_2984.jpg"
      heroImageAlt="White-glove furniture packing and receiving in Austin TX"
      introHeading="Your Austin Receiving Partner from Vendor Dock to Install Day"
      introParagraphs={[
        'When you order custom sofas, stone dining tables, chandeliers, and fine art from trade vendors across the country, freight carriers drop pallets curbside with zero inspection—and leave your client dealing with damaged goods or missed delivery windows.',
        'Austin Crate & Freight acts as your local receiving and white-glove logistics team. We sign for inbound LTL and parcel shipments, unbox and photograph every piece upon arrival, hold items until your project is ready, and deliver everything together in one coordinated install.',
      ]}
      features={[
        {
          title: 'Immediate Freight Inspection & Photo Reports',
          desc: 'We inspect every crate and carton at receiving and document concealed damage immediately so vendor claims are never denied.',
        },
        {
          title: 'Project Consolidation & Short-Term Hold',
          desc: 'Receive pieces from multiple vendors over weeks, then schedule a single clean white-glove delivery once construction wraps up.',
        },
        {
          title: 'White-Glove Placement & Debris Removal',
          desc: 'Our crew brings items inside, uncrates, places furniture per your floor plan, and hauls away all crating and packing material.',
        },
        {
          title: 'Outbound Shipping for Trade & Clients',
          desc: 'Sending custom pieces from Austin artisans to out-of-state projects? We custom crate and ship nationwide.',
        },
      ]}
      steps={[
        {
          step: 'Step 1',
          title: 'Set Us as Your Ship-To Address',
          desc: 'Use our Austin receiving address with your project tag so every vendor PO is logged under your client’s name.',
        },
        {
          step: 'Step 2',
          title: 'Receive, Inspect & Photograph',
          desc: 'We accept liftgate and dock deliveries, check for transit damage, and send you status updates with photos.',
        },
        {
          step: 'Step 3',
          title: 'Consolidate Until Install Day',
          desc: 'Your project pieces stay safe and organized until your site is clean and ready for installation.',
        },
        {
          step: 'Step 4',
          title: 'Coordinated White-Glove Install',
          desc: 'We deliver on your schedule, unwrap, position, and remove all packaging—leaving the home client-ready.',
        },
      ]}
      idealForHeading="Ideal For Austin Design & Trade Professionals"
      idealForItems={[
        'Residential & boutique commercial interior designers',
        'Luxury home stagers & model-home merchandisers',
        'Custom furniture makers & Austin lighting studios',
        'Art advisors & gallery consultants',
        'Hospitality & restaurant build-out teams',
        'Out-of-state designers managing Austin installs',
      ]}
      faqs={[
        {
          question: 'What happens if a vendor shipment arrives damaged?',
          answer:
            'We note the damage on the carrier’s Bill of Lading at delivery, take clear photos right away, and notify you immediately so you can file a claim or reorder without delay.',
        },
        {
          question: 'Can you receive items from multiple vendors for one install?',
          answer:
            'Yes. Consolidation is one of the main reasons Austin designers work with us—you get one clean delivery day instead of 8 separate truck appointments.',
        },
        {
          question: 'Do you also crate and ship custom pieces out of Austin?',
          answer:
            'Yes. If you work with local Austin fabricators or artists and need pieces crated and shipped to clients in other states, we handle the full crating and freight.',
        },
      ]}
      relatedLinks={[
        { label: 'Furniture Shipping Services', href: '/services/furniture' },
        { label: 'Chandelier & Mirror Crating', href: '/services/fine-art/chandelier-mirror-crating' },
        { label: 'Fine Art & Installation Shipping', href: '/services/fine-art/art-installation-shipping' },
      ]}
    />
  )
}
