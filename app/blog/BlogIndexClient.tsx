'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/Footer'

export default function BlogIndexClient() {
  const blogPosts = [
    {
      slug: 'ship-gun-safe-out-of-state-austin',
      title: 'How to Crate & Ship a Gun Safe Out of State from Austin',
      excerpt: 'Reinforced 4x4 skids, discreet enclosed wood crating, and insured liftgate LTL freight for 300–3,000+ lb safes.',
      date: 'January 11, 2027',
      category: 'Heavy Rigging',
      readTime: '3 min read',
      image: '/IMG_2980.jpg',
    },
    {
      slug: 'how-to-crate-grand-piano-shipping',
      title: 'How to Crate a Grand Piano for Long-Distance Shipping',
      excerpt: 'Custom skid boards, leg disassembly, and foam-suspended wood crates for interstate baby grand and concert grand freight.',
      date: 'January 7, 2027',
      category: 'Piano Crating',
      readTime: '3 min read',
      image: '/IMG_3037.jpg',
    },
    {
      slug: 'engine-transmission-crating-austin',
      title: 'Engine & Transmission Crating in Austin: How to Ship Auto Parts',
      excerpt: 'Bolted 4x4 skid cradles with poly spill containment so engines, transmissions, and classic car panels clear LTL freight.',
      date: 'January 3, 2027',
      category: 'Automotive Freight',
      readTime: '3 min read',
      image: '/IMG_3092.jpg',
    },
    {
      slug: 'commercial-lab-equipment-crating-austin',
      title: 'Commercial & Lab Equipment Crating in Austin, TX',
      excerpt: 'ESD-safe, shock-isolated crating for Austin servers, lab analyzers, and clinic gear that office movers will not insure.',
      date: 'December 30, 2026',
      category: 'Commercial Logistics',
      readTime: '3 min read',
      image: '/IMG_2983.jpg',
    },
    {
      slug: 'chandelier-mirror-crating-austin',
      title: 'Chandelier & Antique Mirror Crating in Austin, TX',
      excerpt: 'Suspension-rigged chandelier crates and upright vertical mirror crates built for zero-breakage freight.',
      date: 'December 26, 2026',
      category: 'Fragile Crating',
      readTime: '3 min read',
      image: '/IMG_2982.jpg',
    },
    {
      slug: 'austin-estate-auction-shipping-antiques',
      title: 'Austin Estate Auction? How to Crate & Ship Antiques Out of State',
      excerpt: 'How out-of-state buyers and families clear tight auction windows and ship heirlooms safely nationwide.',
      date: 'December 22, 2026',
      category: 'Estate & Auction Shipping',
      readTime: '3 min read',
      image: '/IMG_3954_1686069785125.jpg',
    },
    {
      slug: 'ispm-15-export-crating-austin-guide',
      title: 'ISPM-15 Export Crating in Austin: Avoid Port Holds',
      excerpt: 'What ISPM-15 heat-treated wood crates require so air and ocean exports clear customs without delay.',
      date: 'December 18, 2026',
      category: 'Export Logistics',
      readTime: '3 min read',
      image: '/IMG_2981.jpg',
    },
    {
      slug: 'how-to-ship-local-pickup-only-furniture-austin',
      title: 'How to Ship 1stDibs & Marketplace Furniture from Austin',
      excerpt: 'Bought a local-only piece in Austin? Here is how we collect, custom crate, and ship it nationwide.',
      date: 'December 14, 2026',
      category: 'Marketplace Freight',
      readTime: '3 min read',
      image: '/IMG_3114.jpg',
    },
    {
      slug: 'interior-designer-freight-receiving-austin',
      title: 'Interior Designer Freight Receiving in Austin: How It Works',
      excerpt: 'How Austin designers use local receiving, damage inspection, and consolidation for seamless install days.',
      date: 'December 10, 2026',
      category: 'Designer Logistics',
      readTime: '3 min read',
      image: '/IMG_2984.jpg',
    },
    {
      slug: 'how-to-choose-specialty-shipping',
      title: 'How to Choose a Specialty Shipping Company in Austin, TX',
      excerpt: '10 questions to ask before you hire — licensing, in-house crating, climate control, claims process, and the red flags that mean walk away.',
      date: 'July 8, 2026',
      category: 'Buyer Guide',
      readTime: '8 min read',
      image: '🔍',
    },
    {
      slug: 'moving-to-austin-ship-valuables',
      title: 'Moving to Austin? Ship Your Valuables First — A Practical Guide',
      excerpt: 'Fine art, antiques, designer furniture, safes, and pianos need a different approach than a standard moving truck. Here\'s how to handle them correctly.',
      date: 'July 8, 2026',
      category: 'Moving Guide',
      readTime: '7 min read',
      image: '📦',
    },
    {
      slug: 'fine-art-shipping-austin',
      title: 'Fine Art Shipping in Austin, TX: The Complete 2026 Guide',
      excerpt: 'Crating methods, climate protection, insurance, carrier selection, and real costs — everything Austin collectors and galleries need to know.',
      date: 'July 1, 2026',
      category: 'Fine Art',
      readTime: '8 min read',
      image: '🖼️',
    },
    {
      slug: 'oversized-furniture-shipping-austin',
      title: 'Oversized Furniture Shipping in Austin, TX: What to Expect & What It Costs',
      excerpt: 'Standard carriers won\'t take it and movers aren\'t the right fit. Here is how oversized furniture shipping actually works in Austin.',
      date: 'July 1, 2026',
      category: 'Furniture Shipping',
      readTime: '7 min read',
      image: '🛋️',
    },
    {
      slug: 'antique-shipping-guide',
      title: 'Antique Shipping Guide: How to Protect Heirlooms in Transit',
      excerpt: 'Insurance, custom crating, carrier selection, and documentation — everything you need to know before an antique leaves your hands.',
      date: 'June 24, 2026',
      category: 'Shipping Guide',
      readTime: '8 min read',
      image: '🪑',
    },
    {
      slug: 'prepare-furniture-for-shipping',
      title: 'How to Prepare Furniture for Shipping: A Step-by-Step Checklist',
      excerpt: 'What to do before we arrive — disassembly, documentation, hardware removal, and what NOT to do — so your furniture ships without a scratch.',
      date: 'June 24, 2026',
      category: 'How-To Guide',
      readTime: '7 min read',
      image: '🛋️',
    },
    {
      slug: 'what-is-white-glove-shipping',
      title: 'What Is White-Glove Shipping? (And Is It Worth It?)',
      excerpt: 'A plain-English explanation of white-glove delivery, what it includes, when to choose it, and whether the cost is worth it for your item.',
      date: 'March 25, 2026',
      category: 'Shipping Guide',
      readTime: '5 min read',
      image: '🤍',
    },
    {
      slug: 'piano-shipping-austin',
      title: 'Piano Shipping in Austin, Texas: Complete Guide & Costs for 2026',
      excerpt: 'From uprights to concert grands, professional piano crating, moving, and transport in Central Texas. Costs, process, and what to ask before booking.',
      date: 'March 22, 2026',
      category: 'Specialist Shipping',
      readTime: '6 min read',
      image: '🎹',
    },
    {
      slug: 'ship-large-furniture-texas',
      title: 'How to Ship Large Furniture Across Texas (Without the Headaches)',
      excerpt: 'Custom crating, costs, and what to expect when moving large furniture pieces across the Lone Star State, antiques, designer sofas, dining tables, and more.',
      date: 'March 18, 2026',
      category: 'Shipping Guide',
      readTime: '7 min read',
      image: '🛋️',
    },
    {
      slug: 'safety-speed-6400-panel-saw',
      title: 'New Equipment Spotlight: Safety Speed 6400 Panel Saw',
      excerpt: 'We just added the Safety Speed 6400 vertical panel saw to our shop. See how this precision machine is raising the bar on every custom crate we build.',
      date: 'March 7, 2026',
      category: 'Equipment & Shop',
      readTime: '5 min read',
      image: '/IMG_8539.jpeg',
    },
    {
      slug: 'cost-to-ship-heavy-items-austin',
      title: 'How Much Does It Cost to Ship Heavy Items in Austin? (2026 Price Guide)',
      excerpt: 'Complete pricing guide for shipping heavy items in Austin, TX. Compare costs for heavy package collection, custom furniture shipping, oversized item transport, and freight solutions.',
      date: 'February 26, 2026',
      category: 'Shipping Guide',
      readTime: '8 min read',
      image: '📦',
    },
    {
      slug: 'austin-marathon-2026',
      title: 'Austin Marathon 2026: Everything You Need to Know',
      excerpt: 'Join 30,000 runners from around the world on February 15, 2026, for the running social event of the year. Complete guide including registration, course details, and race weekend schedule.',
      date: 'February 3, 2026',
      category: 'Events',
      readTime: '6 min read',
      image: '🏃',
    },
    {
      slug: 'apartment-fire-se-austin',
      title: 'Partial Structural Collapse Reported in SE Austin Abandoned Apartment Fire',
      excerpt: 'Emergency crews respond to a major fire at an abandoned apartment complex where a partial structural collapse was reported. Latest updates on the investigation and community impact.',
      date: 'February 3, 2026',
      category: 'News',
      readTime: '4 min read',
      image: '🚒',
    },
    {
      slug: 'exxonmobil-redomicile-texas',
      title: 'ExxonMobil Looks to Move Its Legal Home from New Jersey to Texas',
      excerpt: "ExxonMobil's board unanimously recommends redomiciling from New Jersey to Texas, citing the state's legal environment and the new Texas Business Court.",
      date: 'March 10, 2026',
      category: 'Texas Business',
      readTime: '4 min read',
      image: '🛢️',
    },
    {
      slug: 'austin-kiva-hub-small-business-microloans',
      title: 'City of Austin Launches Kiva Hub to Support Small Business Owners',
      excerpt: 'Austin partners with global nonprofit Kiva to offer crowdfunded microloans from $1,000-$15,000 at 0% interest with no minimum credit score required.',
      date: 'March 24, 2026',
      category: 'Local Business',
      readTime: '3 min read',
      image: '💼',
    },
    {
      slug: 'best-furniture-stores-austin-texas',
      title: 'Best Furniture Stores in Austin, Texas (2026 Guide)',
      excerpt: 'From Four Hands Home to Mockingbird Made, the top-rated furniture stores in Austin for 2026, plus budget-friendly and free furniture resources.',
      date: 'March 25, 2026',
      category: 'Austin Living',
      readTime: '5 min read',
      image: '🛋️',
    },
    {
      slug: 'moveoutatx-austin-resource-recovery-returns-in-partnership-to-ut-office-of-sustainability',
      title: 'MoveOutATX and Free Furniture Market Return for Summer 2026',
      excerpt: 'Austin Resource Recovery and the UT Office of Sustainability bring back MoveOutATX, donation stations and a free furniture market returning to West Campus in late July 2026.',
      date: 'March 25, 2026',
      category: 'Community',
      readTime: '4 min read',
      image: '♻️',
    },
    {
      slug: 'lottery-ticket-round-rock',
      title: '$1 Million Scratch Lottery Ticket Sold at Round Rock Gas Station',
      excerpt: 'A lucky lottery player in Round Rock is $1 million richer after purchasing a winning scratch-off ticket at a local Chevron gas station on I-35.',
      date: 'February 3, 2026',
      category: 'Local News',
      readTime: '3 min read',
      image: '🎰',
    },
  ]

  return (
    <div className="min-h-screen bg-grey-50 flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-grey-900 to-grey-800 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Austin News & Stories
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-grey-300 max-w-3xl mx-auto"
          >
            Stay informed with the latest news, events, and stories from Austin and Central Texas
          </motion.p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="flex-1 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col group">
                    {/* Icon/Image Header */}
                    {post.image.startsWith('/') ? (
                      <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/9' }}>
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          loading="lazy"
                          quality={65}
                          placeholder="blur"
                          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgIBAwQDAAAAAAAAAAAAAQIDBAAFESEGEjFBE1Fx/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEZEQA/ANE6Z1C7e0WvZvStNOxlzI/s+d/Z9+xXURoUQEGoCf/Z"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 p-8 text-center">
                        <span className="text-6xl">{post.image}</span>
                      </div>
                    )}
                    
                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      {/* Category Badge */}
                      <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full mb-3 w-fit">
                        {post.category}
                      </span>
                      
                      {/* Title */}
                      <h2 className="text-xl font-bold text-grey-900 mb-3 group-hover:text-emerald-600 transition-colors">
                        {post.title}
                      </h2>
                      
                      {/* Excerpt */}
                      <p className="text-grey-600 mb-4 flex-1 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      {/* Meta Info */}
                      <div className="flex items-center gap-4 text-sm text-grey-500 pt-4 border-t border-grey-200">
                        <span>📅 {post.date}</span>
                        <span>⏱️ {post.readTime}</span>
                      </div>
                      
                      {/* Read More Link */}
                      <div className="mt-4">
                        <span className="text-emerald-600 font-semibold group-hover:gap-2 flex items-center gap-1 transition-all">
                          Read More 
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-4 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Subscribe to get the latest Austin news and stories delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-grey-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-bold hover:bg-grey-100 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
