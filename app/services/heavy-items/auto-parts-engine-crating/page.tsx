import { Metadata } from 'next'
import { generateServiceMetadata } from '@/lib/seo-utils'
import ServiceLandingLayout from '@/app/components/ServiceLandingLayout'

const SLUG = '/services/heavy-items/auto-parts-engine-crating'

export function generateMetadata(): Metadata {
  return generateServiceMetadata({
    serviceName: 'Engine, Transmission & Auto Parts Crating Austin TX',
    description:
      'Custom wood crating and freight shipping for engines, transmissions, classic car parts, and body panels in Austin, TX. Oil-safe containment, bolted skids, and LTL freight.',
    keywords: [
      'engine crating Austin TX',
      'ship car engine Austin',
      'transmission shipping Austin Texas',
      'classic car parts crating Austin',
      'auto parts freight Austin',
    ],
    serviceUrl: SLUG,
  })
}

export default function AutoPartsEngineCratingPage() {
  return (
    <ServiceLandingLayout
      slug={SLUG}
      serviceName="Engine, Transmission & Auto Parts Crating Austin TX"
      serviceType="Automotive & Engine Freight Crating"
      schemaDescription="Custom bolted skid crating and LTL freight shipping for engines, transmissions, and classic car parts in Austin, TX."
      parentHref="/services/heavy-items"
      parentLabel="Heavy Item Shipping"
      badge="Automotive Freight · Austin, TX"
      h1="Engine, Transmission & Auto Parts Crating in Austin, TX"
      heroSubtitle="Carriers reject leaking or loosely strapped engines. We build oil-contained, bolted wood crates for crate engines, transmissions, fenders, and classic car restorations."
      heroImage="/IMG_3092.jpg"
      heroImageAlt="Custom heavy-duty wood crate assembly in Austin TX"
      introHeading="Built for Gearheads, Restoration Shops & Performance Builders"
      introParagraphs={[
        'Whether you are shipping a rebuilt LS V8 to a buyer out of state, sending a classic Porsche transmission for specialist work, or crating OEM fenders and carbon-fiber hoods, standard pallets and cardboard will not survive LTL freight.',
        'Austin Crate & Freight builds custom-bolted engine cradles, poly-lined containment skids, and upright panel crates that meet strict freight carrier requirements—and we can handle the freight booking too.',
      ]}
      features={[
        {
          title: 'Bolted Engine & Transmission Cradles',
          desc: 'We bolt or heavy-strap blocks to reinforced 4x4 skids so heavy iron and aluminum assemblies cannot tip or punch through crate walls.',
        },
        {
          title: 'Fluid & Spill Containment',
          desc: 'Heavy-mil poly liners and absorbent pads prevent residual oil or coolant from staining dock floors and triggering carrier hazmat holds.',
        },
        {
          title: 'Body Panels, Hoods & Windshields',
          desc: 'Custom flat or vertical slot crates protect fiberglass, carbon-fiber, and rare sheet-metal parts from forklift forks and crush damage.',
        },
        {
          title: 'LTL Freight & Liftgate Coordination',
          desc: 'Need residential or shop-to-shop freight? We arrange insured LTL shipping with liftgate service anywhere in the U.S.',
        },
      ]}
      steps={[
        {
          step: 'Step 1',
          title: 'Share Part Type & Weight',
          desc: 'Tell us the engine, transmission, or body part dimensions, estimated weight, and destination ZIP code.',
        },
        {
          step: 'Step 2',
          title: 'Drain & Prep Verification',
          desc: 'All fluids (oil, coolant, gear oil) must be drained before crating; we add poly containment and absorbent lining.',
        },
        {
          step: 'Step 3',
          title: 'Custom Cradle & Crate Build',
          desc: 'Our shop builds a forklift-ready skid and enclosed plywood crate tailored to your part’s mounting points.',
        },
        {
          step: 'Step 4',
          title: 'Ship Nationwide or Crate-Only',
          desc: 'Pick up your crated part for your own carrier or let us dispatch insured LTL freight directly to the buyer or shop.',
        },
      ]}
      idealForHeading="Automotive Parts We Crate & Ship"
      idealForItems={[
        'Crate engines & long-block assemblies',
        'Manual & automatic transmissions & transfer cases',
        'Classic car hoods, doors & quarter panels',
        'Windshields, hardtops & T-tops',
        'EV battery packs (non-damaged / compliant) & drivetrains',
        'Custom wheels, axles & suspension kits',
      ]}
      faqs={[
        {
          question: 'Do fluids need to be drained before shipping an engine or transmission?',
          answer:
            'Yes. Freight carriers require all oil, coolant, and transmission fluid to be drained prior to shipping. We also line the crate base with heavy poly sheeting and absorbent pads.',
        },
        {
          question: 'Can you ship an engine to a residential address?',
          answer:
            'Yes, using an LTL freight carrier with liftgate delivery, or to a local freight terminal / commercial auto shop to save on residential liftgate fees.',
        },
        {
          question: 'Do you offer crate-only service if I have my own freight account?',
          answer:
            'Yes! Bring the part to our 3112 Windsor Rd shop (or ask about local collection) and we will build the custom crate ready for your carrier.',
        },
      ]}
      relatedLinks={[
        { label: 'Motorcycle Crating', href: '/services/heavy-items/motorcycle-crating' },
        { label: 'Heavy Equipment Shipping', href: '/services/heavy-items/heavy-equipment-austin' },
        { label: 'Buy a Custom Crate', href: '/buy-a-crate' },
      ]}
    />
  )
}
