import { Metadata } from 'next'
import { generateServiceMetadata } from '@/lib/seo-utils'
import ServiceLandingLayout from '@/app/components/ServiceLandingLayout'

const SLUG = '/services/heavy-items/safe-vault-moving'

export function generateMetadata(): Metadata {
  return generateServiceMetadata({
    serviceName: 'Safe & Gun Vault Moving & Crating Austin TX',
    description:
      'Heavy safe, gun vault, and commercial vault crating and freight shipping in Austin, TX. Reinforced palletizing, stair rigging, and insured transport for 300 to 3,000+ lb safes.',
    keywords: [
      'safe moving Austin TX',
      'gun safe shipping Austin',
      'vault moving Austin Texas',
      'heavy safe crating Austin',
      'ship gun safe out of state Austin',
    ],
    serviceUrl: SLUG,
  })
}

export default function SafeVaultMovingPage() {
  return (
    <ServiceLandingLayout
      slug={SLUG}
      serviceName="Safe & Gun Vault Moving & Crating Austin TX"
      serviceType="Heavy Safe & Vault Freight"
      schemaDescription="Heavy safe and gun vault rigging, reinforced palletizing, custom crating, and insured freight shipping in Austin, TX."
      parentHref="/services/heavy-items"
      parentLabel="Heavy Item Shipping"
      badge="Heavy Rigging · Austin, TX"
      h1="Safe & Gun Vault Moving & Crating in Austin, TX"
      heroSubtitle="Safes and gun vaults weigh 300 to 3,000+ lbs and destroy standard pallets and floors when handled improperly. We engineer heavy-duty skids, crate them discreetly, and ship them anywhere."
      heroImage="/IMG_2980.jpg"
      heroImageAlt="Heavy-duty custom wood crate construction in Austin TX"
      introHeading="Heavy-Duty Rigging & Discreet Freight for Safes & Vaults"
      introParagraphs={[
        'Moving a Liberty, Browning, Fort Knox, or commercial TL-30 vault across Texas or out of state is not a job for standard parcel or household movers. Most residential carriers cap liftgate weight or refuse high-weight single pieces without engineered palletization.',
        'Austin Crate & Freight builds double-decked 4x4 skid bases, discreet solid-wall crates (so nobody sees what is inside during transit), and coordinates liftgate or flatbed freight with full insurance.',
      ]}
      features={[
        {
          title: 'Engineered 4x4 & 2x6 Skid Bases',
          desc: 'Built for 4-way forklift and pallet-jack entry with lag-bolted steel strapping so 1,500+ lb safes cannot shift in transit.',
        },
        {
          title: 'Discreet Enclosed Crating',
          desc: 'Full plywood enclosure hides brand names and safe dimensions during LTL or dedicated linehaul transport.',
        },
        {
          title: 'Floor & Threshold Protection',
          desc: 'Masonite runners, heavy-duty steel toe jacks, and stair-climbing rigging protect hardwood, tile, and stone entryways.',
        },
        {
          title: 'Nationwide LTL & Dedicated Freight',
          desc: 'We ship safes across Central Texas or coast-to-coast with liftgate delivery and optional inside placement.',
        },
      ]}
      steps={[
        {
          step: 'Step 1',
          title: 'Verify Weight, Model & Access',
          desc: 'Send us the safe dimensions, approximate weight, and any stairs, tight turns, or threshold steps at origin and destination.',
        },
        {
          step: 'Step 2',
          title: 'Custom Skid & Crate Engineering',
          desc: 'We build a reinforced heavy-load skid and discreet crate rated for the safe’s exact footprint and center of gravity.',
        },
        {
          step: 'Step 3',
          title: 'Rigging, Strapping & Protection',
          desc: 'Our crew rigs the safe safely, protects handles/keypads, and bolts or straps it onto the reinforced base.',
        },
        {
          step: 'Step 4',
          title: 'Insured Freight Delivery',
          desc: 'Dispatched via vetted heavy-freight carriers with tracking and scheduled liftgate or inside delivery.',
        },
      ]}
      idealForHeading="Safes & Vaults We Crate & Ship"
      idealForItems={[
        'Gun safes & fireproof home safes (300–2,000+ lbs)',
        'Commercial TL-15 & TL-30 burglary-rated safes',
        'Jewelry & watch collector safes',
        'Bank & pharmacy depository vaults',
        'Antique cast-iron safes',
        'Modular vault doors & panels',
      ]}
      faqs={[
        {
          question: 'Do I need to empty my safe before shipping?',
          answer:
            'Yes. For safety, weight accuracy, and insurance compliance, safes must be completely empty and unlocked/secured per carrier guidelines before transport.',
        },
        {
          question: 'Can you crate a safe discreetly so it is not visible in transit?',
          answer:
            'Yes. We build full-enclosure plywood crates so the exterior looks like standard commercial freight rather than a branded gun safe.',
        },
        {
          question: 'What is the maximum safe weight you can handle?',
          answer:
            'We regularly crate and ship safes from 300 lbs up to 3,000+ lbs using reinforced skids and specialized rigging.',
        },
      ]}
      relatedLinks={[
        { label: 'Safe & Vault Moving Guide (Blog)', href: '/blog/safe-vault-moving-austin' },
        { label: 'Heavy Equipment Shipping', href: '/services/heavy-items/heavy-equipment-austin' },
        { label: 'Buy a Custom Crate', href: '/buy-a-crate' },
      ]}
    />
  )
}
