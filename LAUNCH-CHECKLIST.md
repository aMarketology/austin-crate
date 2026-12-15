# ✅ Production Launch Checklist
## Austin Crate & Freight

Use this checklist to ensure everything is ready before going live.

---

## 🚀 Growth & Conversion Roadmap (Next Steps — Reverse-Order Execution)

1. **Phase 1 — Paid Ads & Conversion Upgrades**
   - [x] Verify GA4 `generate_lead`, Google Ads conversion (`AW-17672216220/jQfaCPH1vI8cEJy94upB`), `tel:` click tracking (`phone_call_click`), and `/thank-you` flow
   - [x] Align `PAID-ADS-PLAN.md` copy (remove `"pickup"` wording, add new landing pages)
   - [x] Build reusable `ServiceQuoteForm` component for inline lead capture on service landing pages
2. **Phase 2 — High-Ticket Item Pages (`heavy-items` & `fine-art`)**
   - [x] `/services/heavy-items/piano-shipping`
   - [x] `/services/heavy-items/safe-vault-moving`
   - [x] `/services/fine-art/chandelier-mirror-crating`
   - [x] `/services/heavy-items/auto-parts-engine-crating`
3. **Phase 3 — Customer-Journey Service Pages (High Intent + Repeat B2B)**
   - [x] `/services/interior-designer-freight-receiving`
   - [x] `/services/estate-auction-shipping`
   - [x] `/services/marketplace-freight-shipping`
   - [x] `/services/ispm-15-export-crating`
   - [x] `/services/commercial-equipment-crating`
4. **Phase 4 — Technical & Performance Hardening (Completed Dec 2026)**
   - [x] Updated company phone number to `(512) 551-9661` site-wide
   - [x] Migrated quote forms (`/contact` + inline `ServiceQuoteForm`) 100% to **Resend** (`/api/contact`)
   - [x] Fixed `Navigation.tsx` visibility on inner pages and expanded Services dropdown
   - [x] Added lazy loading + blur placeholders + real shop photo strips across service pages
   - [x] Fixed missing `/og-image.jpg`, `/og-default.jpg`, and placeholder verification tags in `app/layout.tsx`
   - [x] Added `<ServiceQuoteForm />` to `/services/medical-equipment` and `/services/oversized-shipping`
   - [x] Published 6 succinct single-keyword blog posts linking directly to new service pages

---

## 🎯 2027 Plan — Becoming #1 in Austin (Authenticity, Oddball Heavy Items, Fine Art & Medical)

1. **Real Job Case Studies (Authenticity & EEAT)**
   - [ ] Add 4–6 real Austin job breakdowns with actual weights, dimensions, crate specs, origin neighborhoods, and before/after shop photos on `/`, `/services/heavy-items`, `/services/fine-art`, and `/services/medical-equipment`.
2. **Real Team & Workshop Proof**
   - [ ] Replace initial avatars (`SH`, `M`) on `/about` and `/authors/steven-hult` with real shop/team photos at 3112 Windsor Rd.
3. **"Weirdly Shaped Items" Search Dominance**
   - [ ] Add dedicated sections/landing pages for high-margin oddball items: arcade/pinball machines, taxidermy, commercial espresso machines, CNC routers, bronze sculptures, and imaging coils.
4. **Off-Site Map Pack & Google Ads Scale**
   - [ ] Upload real shop photos weekly to Google Business Profile and text/email the Google Review link after every completed job.
   - [ ] Verify `RESEND_API_KEY` in Vercel, submit `sitemap.xml` in Google Search Console, and launch lean Google Ads (`PAID-ADS-PLAN.md`).

---

## 🔧 Pre-Launch Setup

### Environment Variables

- [ ] Created `.env.local` file
- [ ] Added `NEXT_PUBLIC_GA_ID` (Google Analytics 4 Measurement ID)
- [ ] Added `MAILJET_API_KEY` (Mailjet API key)
- [ ] Added `MAILJET_SECRET_KEY` (Mailjet secret key)
- [ ] Added `NOTIFICATION_EMAIL_1` (hello@austincrate.com)
- [ ] Added `NOTIFICATION_EMAIL_2` (info@amarketology.com)
- [ ] Added `NEXT_PUBLIC_SITE_URL` (https://austincrate.com)

### Google Services

- [ ] Created Google Analytics 4 property
- [ ] Copied GA4 Measurement ID to `.env.local`
- [ ] Verified Google Search Console ownership
- [ ] Replaced verification code in `app/layout.tsx` (line 126)
- [ ] Created Google Business Profile (optional but recommended)

### Email Setup

- [ ] Created Mailjet account
- [ ] Generated API key and secret key
- [ ] Verified sender email (info@amarketology.com)
- [ ] Added SPF and DKIM records to domain
- [ ] Tested contact form submission

### Content & Images

- [ ] Created OG image (`public/og-image.jpg`, 1200x630px)
- [ ] Added hero image (`public/hero-image.jpg`)
- [ ] Added service images (`public/services/`)
- [ ] Added gallery images (`public/gallery/`)
- [ ] Added location images (`public/locations/`)
- [ ] All images have descriptive file names
- [ ] All images are optimized (WebP recommended)

### Code Review

- [ ] Replaced all placeholder verification codes
- [ ] Updated company phone number: (512) 551-9661
- [ ] Updated company address: 3112 Windsor Rd, Austin, TX 78703
- [ ] Updated company email: info@austincrate.com
- [ ] Verified all internal links work
- [ ] Checked for broken images
- [ ] Removed any test/placeholder content

---

## 🧪 Testing

### Functionality Tests

- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Mobile menu opens/closes
- [ ] Contact form submits successfully
- [ ] Form validation works (required fields)
- [ ] Thank you page displays after submission
- [ ] Sticky quote button appears and works
- [ ] Phone links work (tel: links)
- [ ] Email links work (mailto: links)
- [ ] All service pages load
- [ ] All location pages load
- [ ] Gallery displays correctly
- [ ] Footer links all work

### Responsive Design

- [ ] Mobile (320px-767px) - Test on real device
- [ ] Tablet (768px-1023px) - Test landscape/portrait
- [ ] Desktop (1024px+) - Test multiple sizes
- [ ] Large desktop (1920px+) - Check max-width
- [ ] Navigation menu responsive
- [ ] Images scale properly
- [ ] Text is readable on all devices
- [ ] Buttons are tappable (min 44x44px)

### Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Performance Tests

- [ ] Run PageSpeed Insights
  - Performance: 90+ ✅
  - Accessibility: 95+ ✅
  - Best Practices: 95+ ✅
  - SEO: 100 ✅
- [ ] Test on 3G connection (throttled)
- [ ] Check Core Web Vitals
  - LCP (Largest Contentful Paint): < 2.5s ✅
  - FID (First Input Delay): < 100ms ✅
  - CLS (Cumulative Layout Shift): < 0.1 ✅

### SEO Validation

- [ ] Rich Results Test - All pages pass
  - Homepage: Organization + FAQ ✅
  - Services: Service + FAQ ✅
  - Locations: LocalBusiness ✅
  - Contact: ContactPage ✅
- [ ] Schema Validator - No errors
- [ ] Mobile-Friendly Test - Passes
- [ ] Structured Data - All required properties filled
- [ ] Meta descriptions - All under 155 chars
- [ ] Page titles - All under 60 chars
- [ ] All images have alt text
- [ ] Heading hierarchy correct (H1 > H2 > H3)
- [ ] Canonical URLs set correctly

---

## 🚀 Deployment

### Build & Deploy

- [ ] Run `npm run build` locally - No errors
- [ ] Test production build: `npm start`
- [ ] Deploy to production hosting
- [ ] Verify deployment successful
- [ ] Domain pointing to correct server
- [ ] SSL certificate installed and active (HTTPS)
- [ ] www and non-www both work
- [ ] Redirects configured (www → non-www or vice versa)

### Post-Deployment Verification

- [ ] Visit https://austincrate.com - Loads correctly
- [ ] Check all pages again in production
- [ ] Verify contact form works in production
- [ ] Check that environment variables are set in hosting
- [ ] Verify GA4 tracking is working (Real-Time report)
- [ ] Check browser console - No errors
- [ ] View source - Structured data present
- [ ] Check robots.txt: https://austincrate.com/robots.txt
- [ ] Check sitemap: https://austincrate.com/sitemap.xml

---

## 📊 SEO Setup

### Google Search Console

- [ ] Property verified
- [ ] Sitemap submitted: https://austincrate.com/sitemap.xml
- [ ] URL inspection - Homepage indexed
- [ ] Coverage report - No errors
- [ ] Mobile usability - No issues
- [ ] Core Web Vitals - Good URLs

### Google Analytics 4

- [ ] Property configured
- [ ] Data stream created
- [ ] Real-time tracking verified
- [ ] Conversions configured:
  - [ ] Contact form submission
  - [ ] Phone click
  - [ ] Quote request
- [ ] Goals set up (optional)
- [ ] Audience defined (optional)

### Bing Webmaster Tools (Optional)

- [ ] Site added
- [ ] Sitemap submitted
- [ ] Ownership verified

### Local SEO

- [ ] Google Business Profile created
- [ ] NAP (Name, Address, Phone) consistent
- [ ] Business hours added
- [ ] Service areas defined
- [ ] Photos uploaded
- [ ] Initial posts created

---

## 📢 Marketing Setup

### Social Media

- [ ] Facebook page created/updated
- [ ] Instagram profile created/updated
- [ ] LinkedIn company page created/updated
- [ ] Social links added to footer
- [ ] Social OG images displaying correctly

### Directories & Citations

- [ ] Yelp listing
- [ ] Angie's List
- [ ] Better Business Bureau
- [ ] Chamber of Commerce (Austin)
- [ ] Industry-specific directories
- [ ] Local business directories

---

## 📝 Documentation

### Internal Documentation

- [ ] README.md updated
- [ ] DEPLOYMENT-GUIDE.md reviewed
- [ ] SEO-DOCUMENTATION.md bookmarked
- [ ] SEO-QUICK-REFERENCE.md bookmarked
- [ ] Environment variables documented
- [ ] Passwords stored securely (1Password, LastPass)
- [ ] Login credentials documented
- [ ] Access permissions set

### External Documentation

- [ ] Google Analytics access shared (if needed)
- [ ] Search Console access shared (if needed)
- [ ] Hosting dashboard access documented
- [ ] Domain registrar access documented
- [ ] Mailjet access documented

---

## 🔐 Security

### Credentials

- [ ] All API keys secured (not in code)
- [ ] Environment variables not committed to git
- [ ] `.env.local` in `.gitignore`
- [ ] Mailjet API credentials secured
- [ ] Google Analytics not publicly accessible
- [ ] Admin passwords strong (16+ chars)

### Website Security

- [ ] HTTPS enabled (SSL certificate)
- [ ] Security headers configured
- [ ] CORS policy set
- [ ] Rate limiting on API routes (optional)
- [ ] Contact form has spam protection (optional: reCAPTCHA)

---

## 📈 Monitoring

### Day 1

- [ ] Check GA4 real-time: Visitors appearing
- [ ] Test contact form: Emails arriving
- [ ] Monitor error logs: No critical errors
- [ ] Check uptime: Site accessible

### Week 1

- [ ] Search Console: Pages being indexed
- [ ] Analytics: Traffic coming in
- [ ] Forms: Submissions being received
- [ ] Errors: No crawl errors in Search Console
- [ ] Speed: PageSpeed scores maintained

### Month 1

- [ ] Review analytics data
- [ ] Check keyword rankings (Google Search Console)
- [ ] Monitor conversions (quote requests)
- [ ] Review backlinks (Search Console)
- [ ] Check for technical issues

---

## 🎯 Goals & KPIs

### Technical Goals

- [ ] 90+ PageSpeed score (Performance)
- [ ] 95+ Accessibility score
- [ ] 100 SEO score
- [ ] All pages indexed (16+ pages)
- [ ] No crawl errors

### Traffic Goals

**Month 1**:
- [ ] 50+ organic visitors
- [ ] 3-5 keywords ranking (page 2-3)
- [ ] 5+ form submissions

**Month 3**:
- [ ] 200+ organic visitors
- [ ] 10+ keywords ranking (page 1-2)
- [ ] 20+ form submissions

**Month 6**:
- [ ] 500+ organic visitors
- [ ] 20+ keywords ranking (page 1)
- [ ] Top 3 for "specialty shipping Austin"
- [ ] 50+ form submissions

---

## 🆘 Emergency Contacts

### Technical Issues

- **Hosting Support**: [Provider support contact]
- **Domain Registrar**: [Domain support contact]
- **Developer**: [Your contact info]

### Service Issues

- **Mailjet Support**: https://www.mailjet.com/support/
- **Google Analytics**: https://support.google.com/analytics
- **Vercel/Netlify**: [Hosting support]

---

## ✅ Final Sign-Off

### Pre-Launch Review

- [ ] All checklist items completed
- [ ] Site tested thoroughly
- [ ] Analytics working
- [ ] Forms working
- [ ] SEO optimized
- [ ] Documentation complete

### Launch Approval

- [ ] Technical review: PASSED
- [ ] Content review: PASSED
- [ ] SEO review: PASSED
- [ ] Performance review: PASSED
- [ ] Security review: PASSED

### Launch Date

**Planned Launch**: ___________________  
**Actual Launch**: ___________________  
**Launched By**: ___________________  

---

## 🎉 Post-Launch

### Immediate (First Hour)

- [ ] Announce launch on social media
- [ ] Send announcement email (if applicable)
- [ ] Monitor real-time analytics
- [ ] Test site once more
- [ ] Celebrate! 🎉

### First Week

- [ ] Monitor analytics daily
- [ ] Check Search Console every 2-3 days
- [ ] Respond to any form submissions promptly
- [ ] Fix any issues that arise
- [ ] Gather initial feedback

### Ongoing

- [ ] Weekly Search Console check
- [ ] Monthly analytics review
- [ ] Quarterly SEO audit
- [ ] Regular content updates
- [ ] Respond to form submissions within 24 hours

---

**Status**: 🚀 Ready to Launch!

**Checklist Last Updated**: January 2026  
**Version**: 1.0 - Production Launch
