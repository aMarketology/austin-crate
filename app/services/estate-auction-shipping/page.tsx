import { Metadata } from 'next'
import { generateServiceMetadata } from '@/lib/seo-utils'
import ServiceLandingLayout from '@/app/components/ServiceLandingLayout'

const SLUG = '/services/estate-auction-shipping'

export function generateMetadata(): Metadata {
  return generateServiceMetadata({
    serviceName: 'Estate Sale, Auction & Heirloom Shipping Austin TX',
    description:
      'Custom crating and insured shipping for Austin estate sales, auction house purchases, and inherited family heirlooms. Fine art, antiques, china, and furniture shipped nationwide.',
    keywords: [
      'estate sale shipping Austin TX',
      'auction house shipping Austin',
      'ship inherited furniture Austin',
      'heirloom crating Austin Texas',
      'antique auction freight Austin',
    ],
    serviceUrl: SLUG,
  })
}

export default function EstateAuctionShippingPage() {
  return (
    <ServiceLandingLayout
      slug={SLUG}
      serviceName="Estate Sale, Auction & Heirloom Shipping Austin TX"
      serviceType="Estate & Auction Specialty Shipping"
      schemaDescription="Custom crating and white-glove shipping for estate sales, auction purchases, and inherited heirlooms in Austin, TX."
      parentHref="/services"
      parentLabel="All Services"
      badge="Estates, Auctions & Heirlooms"
      h1="Estate Sale, Auction & Inherited Heirloom Shipping in Austin"
      heroSubtitle="Won an auction piece in Austin or settling a family estate? We coordinate collection, custom-crate fragile antiques and heirlooms, and ship safely to family or buyers anywhere in the U.S."
      heroImage="/IMG_3954_1686069785125.jpg"
      heroImageAlt="Museum-quality packing for estate and antique items in Austin TX"
      introHeading="Stress-Free Crating & Shipping for Auction Buyers & Families"
      introParagraphs={[
        'Auction houses and estate liquidators typically give buyers a tight 48-to-72-hour window to remove won lots—and they do not pack or ship large furniture, framed art, or fragile porcelain. Meanwhile, families dividing inherited heirlooms across multiple states need a trustworthy team that treats sentimental pieces with museum care.',
        'Austin Crate & Freight handles everything from local estate collection and inventory tagging to custom wood crating and insured nationwide delivery—even if you are coordinating remotely from another state.',
      ]}
      features={[
        {
          title: 'Fast Auction-Window Coordination',
          desc: 'Send us your paid auction invoice or estate contact and we coordinate directly to meet tight removal deadlines.',
        },
        {
          title: 'Multi-Destination Family Splits',
          desc: 'Settling an estate with siblings in different cities? We can crate and ship separate lots to multiple destinations from one job.',
        },
        {
          title: 'Museum-Grade Antique Protection',
          desc: 'Acid-free paper, double-wall foam lining, and custom wood crates protect gilded frames, marble tops, and delicate veneers.',
        },
        {
          title: 'Remote-Friendly Updates',
          desc: 'Out of state? We send condition photos before crating, provide tracking, and keep you informed at every step.',
        },
      ]}
      steps={[
        {
          step: 'Step 1',
          title: 'Send Lot List or Estate Details',
          desc: 'Share photos, auction lot numbers, or rough dimensions along with the destination ZIP code(s).',
        },
        {
          step: 'Step 2',
          title: 'Receive a Clear Itemized Quote',
          desc: 'We quote crating, packing, and insured transit upfront—no surprise surcharges.',
        },
        {
          step: 'Step 3',
          title: 'Collection, Tagging & Custom Crating',
          desc: 'We collect from the Austin estate or auction house, photograph condition, and build custom crates at our shop.',
        },
        {
          step: 'Step 4',
          title: 'Insured Nationwide Delivery',
          desc: 'Items ship via white-glove blanket wrap or crated LTL freight directly to your home or gallery.',
        },
      ]}
      idealForHeading="Estate & Auction Items We Handle"
      idealForItems={[
        'Antique armoires, dining tables & credenzas',
        'Fine oil paintings, prints & sculptures',
        'Grandfather clocks & vintage timepieces',
        'Porcelain, crystal & fragile collectibles',
        'Mid-century modern & designer pieces',
        'Pianos, mirrors & heirloom trunks',
      ]}
      faqs={[
        {
          question: 'Can you coordinate with an Austin auction house if I live out of state?',
          answer:
            'Yes. Just authorize Austin Crate & Freight as your release agent with the auction house or estate company and send us the paid invoice.',
        },
        {
          question: 'Can you ship different pieces from one estate to multiple family members?',
          answer:
            'Yes. We regularly tag, crate, and ship items from a single Austin estate to 2–5 different states.',
        },
        {
          question: 'Is transit insurance available for antiques and heirlooms?',
          answer:
            'Yes. We offer full-value transit coverage options based on declared/appraised value or auction purchase price.',
        },
      ]}
      relatedLinks={[
        { label: 'Antique Furniture Shipping', href: '/services/furniture/antique-furniture-shipping' },
        { label: 'Grandfather Clock Shipping', href: '/services/furniture/grandfather-clock-shipping' },
        { label: 'Marketplace Freight Shipping', href: '/services/marketplace-freight-shipping' },
      ]}
    />
  )
}
