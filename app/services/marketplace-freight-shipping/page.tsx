import { Metadata } from 'next'
import { generateServiceMetadata } from '@/lib/seo-utils'
import ServiceLandingLayout from '@/app/components/ServiceLandingLayout'

const SLUG = '/services/marketplace-freight-shipping'

export function generateMetadata(): Metadata {
  return generateServiceMetadata({
    serviceName: '1stDibs, Chairish, eBay & Marketplace Freight Shipping Austin TX',
    description:
      'Bought or sold an oversized item in Austin on 1stDibs, Chairish, eBay, or Facebook Marketplace? We crate and ship furniture, art, and equipment nationwide. Call (512) 240-9818.',
    keywords: [
      '1stDibs shipping Austin TX',
      'Chairish freight shipping Austin',
      'eBay freight crating Austin',
      'Facebook Marketplace shipping Austin TX',
      'ship local pickup only item Austin',
    ],
    serviceUrl: SLUG,
  })
}

export default function MarketplaceFreightShippingPage() {
  return (
    <ServiceLandingLayout
      slug={SLUG}
      serviceName="Marketplace & Private-Party Freight Shipping Austin TX"
      serviceType="Marketplace & Peer-to-Peer Freight"
      schemaDescription="Custom crating and nationwide freight shipping for 1stDibs, Chairish, eBay, and Facebook Marketplace purchases in Austin, TX."
      parentHref="/services"
      parentLabel="All Services"
      badge="1stDibs · Chairish · eBay · FB Marketplace"
      h1="Marketplace & Private-Party Freight Shipping from Austin, TX"
      heroSubtitle="Found the exact vintage credenza, artwork, or machine in Austin—but the listing says “Local Only”? We collect from the seller, custom crate it, and ship it straight to your door."
      heroImage="/IMG_3114.jpg"
      heroImageAlt="Specialty marketplace item crated for freight in Austin TX"
      introHeading="Turn “Local Only” Listings into Nationwide Purchases"
      introParagraphs={[
        'High-value finds on 1stDibs, Chairish, eBay, Craigslist, and Facebook Marketplace are almost always listed as local-only because private sellers do not have pallets, wood crates, or freight accounts.',
        'Whether you are an out-of-state buyer purchasing from an Austin seller—or an Austin seller who just closed a sale to a buyer in New York or California—Austin Crate & Freight bridges the gap with verified condition photos, custom crating, and insured nationwide freight.',
      ]}
      features={[
        {
          title: 'Condition Photos Before Leaving the Seller',
          desc: 'We inspect and photograph the item at collection so both buyer and seller have documented proof of condition before transit.',
        },
        {
          title: 'Custom Crating or Blanket-Wrap Freight',
          desc: 'We match the protection to the piece—from full wood crates for glass/stone to padded freight for sturdy furniture.',
        },
        {
          title: 'Zero Work for the Seller',
          desc: 'Sellers do not need to box, palletize, or wait around all day for an LTL truck—we handle everything locally.',
        },
        {
          title: 'Fast Quotes from a Listing Link',
          desc: 'Send us the 1stDibs, Chairish, eBay, or Marketplace listing details and destination ZIP for a fast quote.',
        },
      ]}
      steps={[
        {
          step: 'Step 1',
          title: 'Send Listing Details & ZIP',
          desc: 'Share item dimensions, weight (or listing link), seller’s Austin area, and your delivery ZIP code.',
        },
        {
          step: 'Step 2',
          title: 'Approve Quote & Coordinate Handoff',
          desc: 'Once you complete purchase with the seller, put us in touch to schedule a clean collection window.',
        },
        {
          step: 'Step 3',
          title: 'Inspect, Wrap & Custom Crate',
          desc: 'We document condition, bring the item to our Windsor Rd shop, and build a custom crate or palletized pack.',
        },
        {
          step: 'Step 4',
          title: 'Tracked Delivery to Your Door',
          desc: 'Your purchase ships insured via white-glove or liftgate freight straight to your home or business.',
        },
      ]}
      idealForHeading="Popular Marketplace Items We Ship"
      idealForItems={[
        '1stDibs & Chairish vintage furniture & lighting',
        'eBay commercial equipment, audio gear & collectibles',
        'Facebook Marketplace sofas, dining tables & cabinets',
        'Custom motorcycles, engines & heavy tools',
        'Large framed art, sculptures & mirrors',
        'High-end espresso machines & commercial appliances',
      ]}
      faqs={[
        {
          question: 'Do I pay Austin Crate & Freight separately from the seller?',
          answer:
            'Yes. You pay the seller for the item directly, and you pay Austin Crate & Freight for collection, crating, and shipping.',
        },
        {
          question: 'How fast can you quote a Marketplace or eBay item?',
          answer:
            'Usually within a few business hours—just include the approximate dimensions, item type, and destination ZIP code in the form below.',
        },
        {
          question: 'Do you work with Austin-based 1stDibs and Chairish dealers?',
          answer:
            'Yes! Many Austin vintage dealers and galleries use us as their go-to crating and shipping partner for nationwide sales.',
        },
      ]}
      relatedLinks={[
        { label: 'Estate & Auction Shipping', href: '/services/estate-auction-shipping' },
        { label: 'Designer Sofas & Sectionals', href: '/services/furniture/designer-sofas-sectionals' },
        { label: 'Oversized Shipping', href: '/services/oversized-shipping' },
      ]}
    />
  )
}
