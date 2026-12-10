# Austin Crate & Freight — Google Ads Plan
## Paid Traffic to High-Intent Landing Pages

> **Purpose:** Send paid search traffic to each specific service sub-page, matching the searcher's exact request to the exact landing page. Every dollar goes toward bottom-of-funnel buyers — not awareness traffic.
>
> **Phone:** (512) 551-9661 · **Conversion page:** `/thank-you` (via `/contact` and inline service-page quote forms)
> **Last updated:** December 4, 2026

---

## Campaign Architecture Overview

| Campaign | Monthly Budget | Priority | Best For |
|---|---|---|---|
| 1. Heavy Items | $300–$500 | 🔴 Highest | Pool tables, motorcycles, heavy equipment |
| 2. Furniture Shipping | $300–$500 | 🔴 Highest | All furniture sub-pages |
| 3. Fine Art & Fragile | $200–$300 | 🟠 High | Art, sculptures, collectibles, glass |
| 4. Medical Equipment | $150–$250 | 🟠 High | Hospitals, labs, clinics |
| 5. Specialty & Crating | $150–$250 | 🟡 Medium | IT, trade show, aerospace, audio |
| 6. Location-Based | $200–$350 | 🟠 High | Round Rock, Cedar Park, Georgetown |
| 7. Crating / Buy-a-Crate | $100–$150 | 🟡 Medium | Custom wood crates |
| **Total** | **$1,400–$2,300/mo** | | |

> **Start lean:** Launch Campaigns 1, 2, and 6 first ($800–$1,350/mo). Add others once you confirm lead cost from first campaigns.

---

## Bidding & Match Type Strategy

- **Bidding:** Start with **Maximize Clicks** (first 2–3 weeks to gather data), then switch to **Target CPA** once you have 15–20 conversions
- **Match types:** Phrase match as default. Add exact match for your top 3–5 converters. No broad match until you have strong negative keyword lists built.
- **Device:** Bid up 20–30% on mobile (most people search from phones when arranging a shipment)
- **Schedule:** Bid up Mon–Fri 8am–6pm (business hours). Reduce bids 20% on weekends unless you see strong weekend conversion data.

---

## Conversion Tracking Setup (Verified in Codebase)

1. **GA4 + Google Ads tag (`app/components/Analytics.tsx`)** — configured for `G-8G3X2DX8L2` and `AW-17672216220`
2. **Form lead tracking (`ContactClient.tsx` & `ServiceQuoteForm.tsx`)** — fires GA4 `generate_lead` AND Google Ads conversion `AW-17672216220/jQfaCPH1vI8cEJy94upB` on successful `/api/contact` submission
3. **Phone call tracking (`PhoneClickTracker.tsx`)** — fires GA4 `phone_call_click` on every `tel:` link click across the site
4. **Thank-you page (`/thank-you`)** — `noindex` confirmation page reached after every quote submission
5. **Target CPA goal** — aim for $40–$80 cost-per-lead (specialty shipping closes at 40–60%, so $80 lead cost = ~$160–$200 customer acquisition cost on a $300–$600 job)

---

## CAMPAIGN 1: Heavy Items

**Landing pages:** `/services/heavy-items` and its sub-pages (including `/piano-shipping`, `/safe-vault-moving`, `/auto-parts-engine-crating`)
**Goal:** Capture people needing crating, collection, and freight shipping of heavy, oversized, or awkward single items

### Ad Group 1A — General Heavy Item Shipping
**Landing page:** `austincrate.com/services/heavy-items`

| Keyword | Match Type |
|---|---|
| "heavy item shipping Austin TX" | Phrase |
| "heavy item crating Austin" | Phrase |
| "heavy package delivery Austin" | Phrase |
| [heavy item shipping Austin] | Exact |
| [heavy freight shipping Austin TX] | Exact |
| "ship heavy items Austin" | Phrase |
| "large item shipping Austin Texas" | Phrase |

**Ad Headlines (rotate 3):**
- `Heavy Item Shipping · Austin TX` / `Same-Week Service Available` / `Free Quote: (512) 551-9661`
- `Can't Fit It in a Box?` / `We Crate & Ship Heavy Items` / `Serving All of Austin Metro`
- `Heavy Freight Crating Austin` / `Custom Crating Included` / `Get a Fast Free Quote`

**Ad description:**
> Specialty crating & white-glove freight for items over 50 lbs. Furniture, equipment, palletized freight. Insured service. Call or quote online.

---

### Ad Group 1B — Pool Table Shipping
**Landing page:** `austincrate.com/services/heavy-items/pool-table-shipping`

| Keyword | Match Type |
|---|---|
| "pool table shipping Austin" | Phrase |
| "pool table movers Austin TX" | Phrase |
| "move pool table Austin" | Phrase |
| [pool table shipping Austin TX] | Exact |
| "billiards table transport Austin" | Phrase |
| "pool table disassembly Austin" | Phrase |
| "ship pool table Texas" | Phrase |

**Ad Headlines:**
- `Pool Table Shipping Austin TX` / `We Disassemble, Crate & Ship` / `Free Quote Today`
- `Moving Your Pool Table?` / `Insured White-Glove Service` / `Austin's Specialty Shippers`
- `Pool Table Movers Austin` / `Slate Bed & Custom Crating` / `Call (512) 551-9661`

---

### Ad Group 1C — Motorcycle Crating & Shipping
**Landing page:** `austincrate.com/services/heavy-items/motorcycle-crating`

| Keyword | Match Type |
|---|---|
| "motorcycle crating Austin" | Phrase |
| "ship motorcycle Austin TX" | Phrase |
| "motorcycle shipping Austin Texas" | Phrase |
| [Austin motorcycle crating] | Exact |
| "custom crate for motorcycle Austin" | Phrase |
| "motorcycle transport crate" | Phrase |
| "ship bike Austin TX" | Phrase |

**Ad Headlines:**
- `Motorcycle Crating Austin TX` / `Custom Wood Crates Built On-Site` / `Get a Quote Today`
- `Ship Your Motorcycle Safely` / `Insured Custom Crating` / `Austin Crate & Freight`
- `Motorcycle Shipping Austin` / `We Build the Crate — You Ship It` / `(512) 551-9661`

---

### Ad Group 1D — Heavy Equipment Shipping
**Landing page:** `austincrate.com/services/heavy-items/heavy-equipment-austin`

| Keyword | Match Type |
|---|---|
| "heavy equipment shipping Austin" | Phrase |
| "industrial equipment transport Austin TX" | Phrase |
| "machinery shipping Austin Texas" | Phrase |
| [heavy equipment shipping Austin TX] | Exact |
| "equipment crating Austin" | Phrase |
| "freight shipping heavy machinery Austin" | Phrase |

**Ad Headlines:**
- `Heavy Equipment Shipping Austin` / `Industrial Crating & Transport` / `Fast Free Quote`
- `Ship Machinery From Austin TX` / `Palletized & Crated Right` / `Insured & On-Time`
- `Equipment Transport Austin` / `From 100 lbs to 10,000 lbs` / `Call (512) 551-9661`

---

## CAMPAIGN 2: Furniture Shipping

**Landing pages:** `/services/furniture` and all sub-pages
**Goal:** Home movers, interior designers, estate sales, online furniture buyers

### Ad Group 2A — General Furniture Shipping
**Landing page:** `austincrate.com/services/furniture`

| Keyword | Match Type |
|---|---|
| "furniture shipping Austin TX" | Phrase |
| "custom furniture shipping Austin" | Phrase |
| "furniture transport Austin Texas" | Phrase |
| [furniture shipping Austin] | Exact |
| "ship furniture Austin to anywhere" | Phrase |
| "furniture crating Austin" | Phrase |

---

### Ad Group 2B — Antique & Heirloom Furniture
**Landing page:** `austincrate.com/services/furniture/antique-furniture-shipping`

| Keyword | Match Type |
|---|---|
| "antique furniture shipping Austin" | Phrase |
| "ship antique furniture Texas" | Phrase |
| "antique furniture transport Austin TX" | Phrase |
| [antique furniture shipping Texas] | Exact |
| "heirloom furniture shipping Austin" | Phrase |
| "antique moving company Austin" | Phrase |

**Ad Headlines:**
- `Antique Furniture Shipping Austin` / `White-Glove Crating & Transport` / `Free Quote`
- `Protect Your Heirlooms in Transit` / `Custom Wood Crates Built to Fit` / `Insured`
- `Antique Shipping Austin TX` / `No Bubble Wrap Shortcuts` / `(512) 551-9661`

---

### Ad Group 2C — Dining Tables & Large Sets
**Landing page:** `austincrate.com/services/furniture/dining-tables-sets`

| Keyword | Match Type |
|---|---|
| "dining table shipping Austin" | Phrase |
| "ship large dining table Texas" | Phrase |
| "dining set transport Austin TX" | Phrase |
| [dining table shipping Austin TX] | Exact |
| "large table crating Austin" | Phrase |

---

### Ad Group 2D — Sofas & Sectionals
**Landing page:** `austincrate.com/services/furniture/designer-sofas-sectionals`

| Keyword | Match Type |
|---|---|
| "sofa shipping Austin TX" | Phrase |
| "sectional couch shipping Austin" | Phrase |
| "ship large sofa Austin Texas" | Phrase |
| "couch transport Austin TX" | Phrase |
| [sectional shipping Austin] | Exact |

---

### Ad Group 2E — Grandfather Clocks
**Landing page:** `austincrate.com/services/furniture/grandfather-clock-shipping`

| Keyword | Match Type |
|---|---|
| "grandfather clock shipping Austin" | Phrase |
| "ship grandfather clock Texas" | Phrase |
| "grandfather clock movers Austin TX" | Phrase |
| [grandfather clock shipping Austin] | Exact |
| "antique clock transport Austin" | Phrase |

---

### Ad Group 2F — Marble & Stone Furniture
**Landing page:** `austincrate.com/services/furniture/marble-stone-furniture`

| Keyword | Match Type |
|---|---|
| "marble furniture shipping Austin" | Phrase |
| "ship marble table Austin TX" | Phrase |
| "stone furniture transport Texas" | Phrase |
| [marble furniture shipping Austin] | Exact |

---

### Ad Group 2G — Outdoor Patio Furniture
**Landing page:** `austincrate.com/services/furniture/outdoor-patio-furniture`

| Keyword | Match Type |
|---|---|
| "patio furniture shipping Austin" | Phrase |
| "outdoor furniture transport Austin TX" | Phrase |
| "ship patio set Austin Texas" | Phrase |
| [patio furniture shipping Austin] | Exact |

---

### Ad Group 2H — Office Furniture
**Landing page:** `austincrate.com/services/furniture/executive-office-furniture`

| Keyword | Match Type |
|---|---|
| "office furniture shipping Austin" | Phrase |
| "executive desk shipping Austin TX" | Phrase |
| "ship office furniture Texas" | Phrase |
| "commercial furniture transport Austin" | Phrase |

---

### Ad Group 2I — Bedroom Furniture
**Landing page:** `austincrate.com/services/furniture/bedroom-furniture`

| Keyword | Match Type |
|---|---|
| "bedroom furniture shipping Austin" | Phrase |
| "ship bed frame Austin TX" | Phrase |
| "dresser shipping Austin Texas" | Phrase |
| "furniture shipping bedroom set Austin" | Phrase |

---

## CAMPAIGN 3: Fine Art & Fragile

**Landing pages:** `/services/fine-art` and all sub-pages
**Goal:** Artists, collectors, galleries, estate executors

### Ad Group 3A — General Fine Art
**Landing page:** `austincrate.com/services/fine-art`

| Keyword | Match Type |
|---|---|
| "fine art shipping Austin TX" | Phrase |
| "art crating Austin Texas" | Phrase |
| "art shipping company Austin" | Phrase |
| [fine art shipping Austin] | Exact |
| "ship artwork Austin TX" | Phrase |

---

### Ad Group 3B — Painting Shipping
**Landing page:** `austincrate.com/services/fine-art/painting-shipping`

| Keyword | Match Type |
|---|---|
| "painting shipping Austin TX" | Phrase |
| "ship paintings Austin Texas" | Phrase |
| "art painting transport Austin" | Phrase |
| [painting shipping Austin] | Exact |
| "canvas painting crating Austin" | Phrase |

**Ad Headlines:**
- `Painting Shipping Austin TX` / `Climate-Safe Crating & Transport` / `Get a Quote`
- `Ship Your Artwork Safely` / `Gallery-Grade Crating in Austin` / `Insured Fine Art Shipping`
- `Art Shipping Austin` / `We Handle Originals & Prints` / `(512) 551-9661`

---

### Ad Group 3C — Sculpture Shipping
**Landing page:** `austincrate.com/services/fine-art/sculpture-shipping`

| Keyword | Match Type |
|---|---|
| "sculpture shipping Austin TX" | Phrase |
| "ship sculpture Austin Texas" | Phrase |
| "3D art transport Austin" | Phrase |
| [sculpture shipping Austin] | Exact |
| "sculpture crating custom Austin" | Phrase |

---

### Ad Group 3D — Fragile Item Shipping
**Landing page:** `austincrate.com/services/fine-art/fragile-item-shipping`

| Keyword | Match Type |
|---|---|
| "fragile item shipping Austin TX" | Phrase |
| "fragile shipping Austin Texas" | Phrase |
| "ship breakable items Austin" | Phrase |
| [fragile item shipping Austin] | Exact |
| "fragile crating Austin TX" | Phrase |

---

### Ad Group 3E — Rare Collectibles
**Landing page:** `austincrate.com/services/fine-art/rare-collectibles-shipping`

| Keyword | Match Type |
|---|---|
| "collectibles shipping Austin TX" | Phrase |
| "rare item shipping Austin" | Phrase |
| "valuables shipping Austin Texas" | Phrase |
| "collectible transport Austin TX" | Phrase |

---

### Ad Group 3F — Glass Art
**Landing page:** `austincrate.com/services/fine-art/glass-art-shipping`

| Keyword | Match Type |
|---|---|
| "glass art shipping Austin" | Phrase |
| "ship glass sculpture Texas" | Phrase |
| "glass artwork crating Austin TX" | Phrase |

---

### Ad Group 3G — Gallery & Exhibit
**Landing page:** `austincrate.com/services/fine-art/gallery-exhibit-shipping`

| Keyword | Match Type |
|---|---|
| "gallery shipping Austin TX" | Phrase |
| "exhibit transport Austin Texas" | Phrase |
| "art gallery logistics Austin" | Phrase |
| "gallery exhibit crating Austin" | Phrase |

---

## CAMPAIGN 4: Medical Equipment

**Landing pages:** `/services/medical-equipment` and all sub-pages
**Goal:** Hospital administrators, clinic owners, biotech/lab managers

### Ad Group 4A — General Medical Equipment
**Landing page:** `austincrate.com/services/medical-equipment`

| Keyword | Match Type |
|---|---|
| "medical equipment shipping Austin TX" | Phrase |
| "medical equipment transport Austin" | Phrase |
| "ship medical devices Austin Texas" | Phrase |
| [medical equipment transport Austin] | Exact |
| "healthcare equipment logistics Austin" | Phrase |

**Ad Headlines:**
- `Medical Equipment Shipping Austin` / `HIPAA-Aware Transport` / `Insured & On-Time`
- `Ship Medical Devices Safely` / `Custom Crating for Sensitive Equipment` / `Free Quote`
- `Medical Transport Austin TX` / `Hospitals, Clinics & Labs Served` / `(512) 551-9661`

---

### Ad Group 4B — Imaging Equipment (MRI / CT)
**Landing page:** `austincrate.com/services/medical-equipment/imaging-equipment`

| Keyword | Match Type |
|---|---|
| "MRI machine transport Austin" | Phrase |
| "CT scanner shipping Austin TX" | Phrase |
| "imaging equipment relocation Austin" | Phrase |
| "radiology equipment shipping Texas" | Phrase |
| [imaging equipment transport Austin] | Exact |

**Ad Headlines:**
- `MRI & CT Scanner Transport Austin` / `Specialty Crating for Imaging Gear` / `Get a Quote`
- `Medical Imaging Equipment Shipping` / `Insured, On-Time Delivery` / `Serving Austin TX`

---

### Ad Group 4C — Surgical Equipment
**Landing page:** `austincrate.com/services/medical-equipment/surgical-equipment`

| Keyword | Match Type |
|---|---|
| "surgical equipment shipping Austin" | Phrase |
| "OR equipment transport Texas" | Phrase |
| "hospital equipment relocation Austin" | Phrase |

---

### Ad Group 4D — Lab Equipment
**Landing page:** `austincrate.com/services/medical-equipment/lab-equipment`

| Keyword | Match Type |
|---|---|
| "lab equipment shipping Austin TX" | Phrase |
| "laboratory equipment transport Texas" | Phrase |
| "ship lab instruments Austin" | Phrase |
| "biotech equipment shipping Austin" | Phrase |

---

### Ad Group 4E — Sensitive Electronics / Diagnostics
**Landing page:** `austincrate.com/services/medical-equipment/sensitive-electronics`

| Keyword | Match Type |
|---|---|
| "sensitive electronics shipping Austin" | Phrase |
| "diagnostic equipment shipping Texas" | Phrase |
| "ship sensitive equipment Austin TX" | Phrase |

---

## CAMPAIGN 5: Specialty & Crating

**Landing pages:** `/services/shipping-and-crating` and all sub-pages
**Goal:** Businesses — IT departments, trade show teams, manufacturers, studios

### Ad Group 5A — IT / Server Equipment
**Landing page:** `austincrate.com/services/shipping-and-crating/servers-it-hardware`

| Keyword | Match Type |
|---|---|
| "server shipping Austin TX" | Phrase |
| "IT hardware transport Austin" | Phrase |
| "ship server rack Austin Texas" | Phrase |
| [server shipping Austin] | Exact |
| "data center equipment shipping Austin" | Phrase |
| "network equipment transport Austin TX" | Phrase |

**Ad Headlines:**
- `Server & IT Hardware Shipping Austin` / `Crated, Padded, Insured` / `Business Accounts Welcome`
- `Ship Server Racks From Austin` / `IT Equipment Crating Specialists` / `Free Quote`

---

### Ad Group 5B — Trade Show Booths
**Landing page:** `austincrate.com/services/shipping-and-crating/trade-show-booths-displays`

| Keyword | Match Type |
|---|---|
| "trade show booth shipping Austin" | Phrase |
| "exhibit display transport Austin TX" | Phrase |
| "trade show logistics Austin Texas" | Phrase |
| [trade show booth shipping Austin] | Exact |
| "convention booth crating Austin" | Phrase |

**Ad Headlines:**
- `Trade Show Booth Shipping Austin TX` / `Crated & Delivered On Deadline` / `Free Quote`
- `Exhibit Display Transport Austin` / `On-Time for Every Convention` / `Call Us Today`

---

### Ad Group 5C — Audio / Studio Gear
**Landing page:** `austincrate.com/services/shipping-and-crating/audio-equipment-studio-gear`

| Keyword | Match Type |
|---|---|
| "audio equipment shipping Austin TX" | Phrase |
| "studio gear transport Austin" | Phrase |
| "ship sound equipment Austin Texas" | Phrase |
| "musical equipment crating Austin" | Phrase |
| "AV equipment shipping Austin TX" | Phrase |

---

### Ad Group 5D — Industrial Machinery
**Landing page:** `austincrate.com/services/shipping-and-crating/machinery-manufacturing-equipment`

| Keyword | Match Type |
|---|---|
| "manufacturing equipment shipping Austin" | Phrase |
| "industrial machinery transport Texas" | Phrase |
| "ship production equipment Austin TX" | Phrase |
| "machinery crating Austin Texas" | Phrase |

---

### Ad Group 5E — Large TVs & Display Panels
**Landing page:** `austincrate.com/services/shipping-and-crating/large-tvs-display-panels`

| Keyword | Match Type |
|---|---|
| "large TV shipping Austin TX" | Phrase |
| "ship big screen TV Austin" | Phrase |
| "85 inch TV transport Austin Texas" | Phrase |
| "oversized monitor shipping Austin" | Phrase |

---

## CAMPAIGN 6: Location-Based

**Landing pages:** Location pages + service pages with city modifier
**Goal:** Searchers in Austin suburbs who want LOCAL crating and specialty shipping service

### Ad Group 6A — Austin (Broad)
**Landing page:** `austincrate.com/services/heavy-items` or homepage

| Keyword | Match Type |
|---|---|
| "specialty shipping Austin TX" | Phrase |
| "shipping company Austin Texas" | Phrase |
| "custom crating Austin TX" | Phrase |
| [specialty shipping Austin] | Exact |
| "Austin shipping and crating" | Phrase |

---

### Ad Group 6B — Round Rock
**Landing page:** `austincrate.com/locations/round-rock`

| Keyword | Match Type |
|---|---|
| "shipping Round Rock TX" | Phrase |
| "heavy item shipping Round Rock" | Phrase |
| "crating company Round Rock Texas" | Phrase |
| [shipping Round Rock TX] | Exact |
| "furniture shipping Round Rock TX" | Phrase |

---

### Ad Group 6C — Cedar Park
**Landing page:** `austincrate.com/locations/cedar-park`

| Keyword | Match Type |
|---|---|
| "shipping Cedar Park TX" | Phrase |
| "heavy item shipping Cedar Park" | Phrase |
| "furniture shipping Cedar Park Texas" | Phrase |
| [shipping Cedar Park TX] | Exact |

---

### Ad Group 6D — Georgetown
**Landing page:** `austincrate.com/locations/georgetown`

| Keyword | Match Type |
|---|---|
| "shipping Georgetown TX" | Phrase |
| "custom crating Georgetown Texas" | Phrase |
| "freight crating Georgetown TX" | Phrase |
| [shipping Georgetown TX] | Exact |

---

## CAMPAIGN 7: Custom Crating / Buy-a-Crate

**Landing page:** `austincrate.com/buy-a-crate`
**Goal:** People who know they need a crate — bottom of funnel

### Ad Group 7A — Custom Crates
| Keyword | Match Type |
|---|---|
| "custom crate Austin TX" | Phrase |
| "buy wood crate Austin" | Phrase |
| "custom crating Austin Texas" | Phrase |
| [custom crating Austin TX] | Exact |
| "wood shipping crate Austin" | Phrase |
| "order custom crate Austin" | Phrase |

**Ad Headlines:**
- `Custom Wood Crates Austin TX` / `Built to Your Exact Dimensions` / `Order Online Today`
- `Buy a Shipping Crate Austin` / `Any Size, Any Item` / `(512) 551-9661`

---

---

## CAMPAIGN 8: Customer-Journey & High-Ticket Verticals (2026 Expansion)

| Ad Group | Landing Page | Target Audience / Intent |
|---|---|---|
| 8A — Interior Designers | `/services/interior-designer-freight-receiving` | Receiving warehouse, inspection, white-glove install |
| 8B — Estate & Auction | `/services/estate-auction-shipping` | Inherited heirlooms, estate & auction shipping |
| 8C — Online Marketplace | `/services/marketplace-freight-shipping` | 1stDibs, Chairish, eBay, FB Marketplace freight |
| 8D — ISPM-15 Export | `/services/ispm-15-export-crating` | Certified heat-treated export crates |
| 8E — Commercial & Lab | `/services/commercial-equipment-crating` | High-value server, lab & clinic relocations |
| 8F — Piano Shipping | `/services/heavy-items/piano-shipping` | Upright & grand piano crating/transport |
| 8G — Safe & Gun Vault | `/services/heavy-items/safe-vault-moving` | Heavy safe & vault rigging/crating |
| 8H — Chandeliers & Mirrors | `/services/fine-art/chandelier-mirror-crating` | Fragile oversized chandeliers & mirrors |
| 8I — Auto Parts & Engines | `/services/heavy-items/auto-parts-engine-crating` | Engines, transmissions & classic car parts |

---

## Ad Extensions (Apply to All Campaigns)

### Sitelink Extensions
Add these to every campaign:
| Label | URL |
|---|---|
| Get a Free Quote | `/contact` |
| Heavy Item Shipping | `/services/heavy-items` |
| Furniture Shipping | `/services/furniture` |
| Fine Art Crating | `/services/fine-art` |
| Buy a Custom Crate | `/buy-a-crate` |

### Callout Extensions
- `Same-Week Service Available`
- `Fully Insured Shipping`
- `White-Glove Service`
- `Custom Crating On-Site`
- `Serving All Austin Metro`
- `Family-Owned Business`
- `15+ Years Experience`

### Call Extension
- **(512) 551-9661** — enable on all campaigns
- Show during business hours only (Mon–Fri 8am–6pm, Sat 9am–3pm)

### Location Extension
- Link your Google Business Profile to Google Ads
- Shows your address: 3112 Windsor Rd, Austin, TX 78703

### Image Extensions
- Use before/after photos of crating work from your gallery

---

## Master Negative Keyword List

Apply these to ALL campaigns to block irrelevant clicks:

**Competitor / Brand (add as needed):**
- uship, craigslist, uhaul, u-haul, pods, 1-800-pack-rat, penske

**DIY / Free Intent:**
- free, DIY, how to, tutorial, rent, rental, loan, borrow, myself

**Employment:**
- job, jobs, career, hiring, salary, pay, employment, apply

**Unrelated shipping:**
- USPS, UPS, FedEx, DHL, Amazon, eBay, shipping label, tracking number, tracking

**Unrelated services:**
- buy, for sale, purchase, used, secondhand, thrift, auction

**Wrong location (outside service area — adjust as needed):**
- Houston, Dallas, San Antonio, El Paso, New York, Los Angeles, Chicago, Florida, California

---

## Budget Phasing

### Phase 1 — Launch (Month 1): $800–$1,100/mo
Start only campaigns with the highest commercial intent:
- Campaign 1 (Heavy Items): $350
- Campaign 2 (Furniture): $350
- Campaign 6 (Location): $200

**Goal:** Get 10–15 leads, identify cost-per-lead, find winning ad groups

### Phase 2 — Expand (Month 2): $1,200–$1,700/mo
Add fine art and specialty after reviewing Phase 1 data:
- Campaign 3 (Fine Art): $250
- Campaign 5 (Specialty): $200
- Increase budget on winning Phase 1 ad groups

### Phase 3 — Scale (Month 3+): $1,800–$2,500/mo
- Campaign 4 (Medical): $200
- Campaign 7 (Crating): $150
- Shift budget to ad groups with lowest cost-per-lead
- Pause ad groups with 0 conversions after 300 clicks

---

## Weekly Management Routine

| Task | When |
|---|---|
| Review search terms report — add negatives | Every Monday |
| Pause keywords with 100+ clicks, 0 conversions | Weekly |
| Check Quality Score on top keywords — improve landing pages if <5 | Weekly |
| A/B test new headlines for top ad groups | Every 2 weeks |
| Adjust bids up 10–15% on ad groups hitting target CPA | Weekly |
| Add new exact match keywords from phrase match winners | Monthly |

---

## Expected Performance Benchmarks

Based on specialty shipping CPC rates in Austin:

| Metric | Conservative | Target |
|---|---|---|
| Average CPC | $4–$8 | $5–$7 |
| Click-through rate | 3–5% | 5–8% |
| Conversion rate (lead) | 5–8% | 8–12% |
| Cost per lead | $50–$100 | $40–$70 |
| Leads/month at $1,000 budget | 10–20 | 14–25 |
| Close rate | 40–60% | 50% |
| Revenue per closed job | $300–$800 | $450 avg |
| Revenue/month at $1,000 ad spend | $1,800–$7,200 | ~$3,150 |

> **ROAS target:** 3:1 minimum (spend $1,000, generate $3,000+ in revenue). Specialty shipping typically hits 4:1–6:1 with well-structured campaigns because the buyer has an immediate, urgent need.

---

## Integration with Organic SEO

- Every page you're buying traffic for already has **LocalBusiness schema, FAQ schema, and keyword-optimized copy** — Quality Scores will be high
- Use paid ads data to **confirm which pages convert best organically** — if pool table shipping converts at 12% on paid, prioritize it for link building too
- Pages with organic rank #1–3: **reduce paid bids** and reallocate budget to pages not yet ranking
- **Retargeting (optional Month 2+):** Run a Display retargeting campaign showing ads to people who visited the site but didn't convert. $50–$100/mo, very high ROI for specialty services.

---

## Quick-Start Checklist

- [ ] Create Google Ads account (if not already done) at ads.google.com
- [ ] Link Google Ads to GA4 property
- [ ] Link Google Ads to Google Business Profile
- [ ] Set up conversion tracking (form submission → thank-you page + phone clicks)
- [ ] Create Campaign 1 (Heavy Items) — 4 ad groups, 3 RSA headlines each
- [ ] Create Campaign 2 (Furniture) — 9 ad groups
- [ ] Create Campaign 6 (Locations) — 4 ad groups
- [ ] Upload negative keyword list (master list above)
- [ ] Add all extensions (sitelinks, callouts, call, location)
- [ ] Set geographic targeting: Austin TX + 30-mile radius
- [ ] Set device bid adjustments: +25% mobile
- [ ] Set schedule: Mon–Fri 7am–7pm, Sat 8am–4pm
- [ ] Go live — monitor daily for first 2 weeks

---

*Austin Crate & Freight — Paid Ads Plan*
*Created: April 7, 2026*
*Review monthly alongside organic traffic data*
