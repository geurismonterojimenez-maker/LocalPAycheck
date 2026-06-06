# LocalPaycheck.com

An educational, high-performance programmatic SEO platform designed to calculate take-home wages, visualize tax distributions, and deliver helpful payroll insights.

## Project Structure

*   `/src/data/guides.ts` - Houses our comprehensive educational knowledge guides database.
*   `/src/pages/GuidesPage.tsx` - Searchable library dashboard featuring categories filter pills and interactive card decks.
*   `/src/pages/GuideArticlePage.tsx` - Dedicated in-depth content renderer for SEO articles with custom FAQs and internal state links.
*   `/src/utils/sitemapRoutes.ts` - Feed array configuration designed for automated static XML sitemap scrapers.
*   `/public/ads.txt` - Verification configuration for Google AdSense.

## Development & Production Operations

### 1. Safe Installation & Execution Commands

```bash
# Install package dependencies from package.json
npm install

# Boot development environment on Local Host
npm run dev

# Run code style linter to capture TS and module errors
npm run lint

# Build optimized static build assets inside /dist
npm run build
```

### 2. Google AdSense & `ads.txt` Integration
Before deploying the code, update `/public/ads.txt` with your verified Google AdSense Publisher ID:
```text
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```
- **Action Needed:** Locate your Google AdSense Publisher ID (e.g., `pub-7828019482910482`) and swap out `pub-XXXXXXXXXXXXXXXX`.
- **Warning:** Before production, replace `pub-XXXXXXXXXXXXXXXX` with your real Google AdSense Publisher ID. Do not use example IDs.
- **Validation:** Concluding deployment, confirm the file serves correctly at `https://localpaycheck.com/ads.txt`.

### 3. XML Sitemap & Robots Crawling Setup
Our dynamic Single Page Architecture ensures first-rate crawling metrics:
- **`robots.txt`**: Served directly from `/public/robots.txt`. Maps search engine boots and maps them to `/sitemap.xml`.
- **`sitemap.xml`**: Located in `/public/sitemap.xml`. Includes complete references for the Home view, standard paycheck calculator, States indices, all 50 programmatic US state pay calculators, 8 educational articles, and 5 institutional/legal pages.
- **Dynamic SEO Head Injection**: Updates `document.title`, `meta[name="description"]`, `meta[property="og:title"]`, canon links `<link rel="canonical" />`, and injects rich JSON-LD (SoftwareApplication, Article, FAQPage, BreadcrumbList) on the fly during client-side state events.

### 4. Annual Statutory Maintenance & Calculator Adjustments
To sustain optimal calculator results, keep statutory tax coefficients compliant with federal and state modifications:
- **Federal constants and progressive tables** (e.g., standard deductions, Social Security limits, income brackets) are configured by tax year in:
  `/src/data/taxYears.ts`
- **The calculation engine** resides in:
  `/src/utils/taxCalculator.ts`
- **Adjustment Rules:** Do not modify the underlying formulas in the calculation engine unless standard IRS tax math models themselves shift. Instead, update or introduce tax parameters within `taxYears.ts`.

#### Annual Tax Update Checklist:
1. Review IRS tax inflation adjustments for the upcoming tax year.
2. Review IRS Publication 15 / Circular E (Employer's Tax Guide).
3. Review SSA contribution and benefit base adjustments.
4. Update tax constants in `/src/data/taxYears.ts`.
5. Add a new tax year configuration object instead of overwriting historical tax years.
6. Update `CURRENT_TAX_YEAR` inside `/src/data/taxYears.ts`.
7. Execute the `DiagnosticAudit` scenario suite inside the console debug tab.
8. Run `npm run lint` to verify syntax integrity.
9. Run `npm run build` to compile the production build bundle.

### 5. Disclaimer & Legal Safeguards
We explicitly assert across footer disclaimers, tool captions, and legal views that all calculators output simplified estimations. We emphasize that:
- Calculations constitute informational estimates.
- Results are not professional or binding banking, legal, or certified CPA advice.
- Users are advised to review variables against their CPA guidelines prior to committing to high-impact filings or household budgeting.

---

## Production Launch Checklist
Review and complete these essential procedures before presenting LocalPaycheck.com to production crawlers:

* [ ] Replace AdSense Publisher ID in `/public/ads.txt`.
* [ ] Deploy the compiled application to your production environment.
* [ ] Confirm `https://localpaycheck.com/ads.txt` serves correctly.
* [ ] Confirm `https://localpaycheck.com/robots.txt` serves correctly and is not blocking key resources.
* [ ] Confirm `https://localpaycheck.com/sitemap.xml` serves correctly with zero broken or duplicated slugs.
* [ ] Test direct browser page refreshes on subpages (e.g., `/california/paycheck-calculator`) using `_redirects` or `vercel.json` rewrites.
* [ ] Submit `sitemap.xml` directly to Google Search Console to initiate tracking.
* [ ] Verify your domain ownership inside Google Search Console.
* [ ] Connect the domain to your Google AdSense console.
* [ ] Audit mobile responsiveness, touch target bounds (min 44px), and responsive viewport margins.
* [ ] Run a Google Lighthouse report to optimize speed scoring.
* [ ] Check Core Web Vitals (CLS, LCP, INP) metrics to ensure optimal client-side loading speeds.
* [ ] Confirm disclaimers and footer legal statements remain clearly visible.
* [ ] Confirm calculations output conversational "estimate" terminology, never marketing claims of absolute correctness or official binding returns.

---

## Hostinger Deployment Guide

To deploy LocalPaycheck.com to your Hostinger shared or static professional hosting account using Apache:

1. **Build the Production Assets:**
   Run the standard build command in your terminal to compile optimized files:
   ```bash
   npm install
   npm run build
   ```
   This generates a self-contained `/dist` directory in the root of the project containing all static client assets, SEO files (`sitemap.xml`, `robots.txt`), monetization identifiers (`ads.txt`), and the Apache rewrite file (`.htaccess`).

2. **Access Hostinger File Manager:**
   - Log in to your Hostinger hPanel.
   - Navigate to **Files** > **File Manager**.
   - Open your domain's folder and select the **`public_html`** root directory.

3. **Upload the Compiled Content:**
   - Open the `/dist` directory on your local machine.
   - **CRITICAL:** Upload only the *contents* of `/dist` directly into the `public_html` folder. Do not upload the static `/dist` parent folder itself.
   - Do not upload `node_modules`, `src`, or root developer configurations like `package.json` to any public folder levels.

4. **Verify Hostinger Files In `public_html`:**
   Ensure the following file structure is present at the root level of your Hostinger `public_html` folder:
   - `index.html` (The primary entry point)
   - `assets/` (Directory holding bundled, minified JS/CSS styles)
   - `.htaccess` (Your Apache redirection rules. Ensure hidden files are turned on in File Manager settings if you don't see it!)
   - `ads.txt` (AdSense verification)
   - `robots.txt` (Bot exclusions)
   - `sitemap.xml` (Full system index mapping)
   - `_redirects` (Netlify fallback, benign on Apache)
   - `vercel.json` (Vercel fallback, benign on Apache)

5. **Test URLs and Fallbacks:**
   Verify that deep links correctly fallback to the dynamic client-side router without triggering server-side 404s. Open:
   - `https://localpaycheck.com/` (Home page)
   - `https://localpaycheck.com/paycheck-calculator` (General calculator)
   - `https://localpaycheck.com/california/paycheck-calculator` (State-specific deep page)
   - `https://localpaycheck.com/guides/gross-pay-vs-net-pay` (Specific article item)

---

## Hostinger QA Checklist

Perform this rapid checklist following static deployments to guarantee pristine uptime metrics:

* [ ] **Home Page Loading:** Confirm the root loads instantaneously with no asset blockers or broken symbols.
* [ ] **Direct State Reloads:** Navigate directly to `https://localpaycheck.com/california/paycheck-calculator` and refresh—confirm it serves correctly rather than throwing Apache 404s.
* [ ] **Direct Guide Reloads:** Enter `https://localpaycheck.com/guides/gross-pay-vs-net-pay` directly—confirm the layout hydra-boots into the exact article.
* [ ] **ads.txt Plain Text Check:** Open `https://localpaycheck.com/ads.txt` in a separate browser tab—confirm it prints raw text rather than loading React's DOM structure.
* [ ] **robots.txt Plain Text Check:** Navigate to `https://localpaycheck.com/robots.txt`—confirm it renders raw crawling directives correctly.
* [ ] **sitemap.xml XML Format Check:** Access `https://localpaycheck.com/sitemap.xml`—confirm your browser renders valid, structured XML indices.
* [ ] **No Route Redirection Loops:** Verify that clicking states, guides, and legal hyperlinks updates both browser addresses and dynamic document metadata smoothly.
* [ ] **Audit Touch Targets:** Confirm interactive form fields and buttons have touch bounds of at least 44px on mobile viewports.
* [ ] **No Ad-Form Intersection:** Confirm zero standard AdSlots display inside the calculator bounds (between forms inputs, "Calculate", and outputs).
* [ ] **Google Search Console Sync:** Verify sitemap submission inside Google Search Console dashboard.
* [ ] **AdSense Activation:** Substitute `pub-XXXXXXXXXXXXXXXX` with your verified AdSense ID once the site receives authority clearance.

---

## Google AdSense Setup Guide

Before enabling Google AdSense, replace `pub-XXXXXXXXXXXXXXXX` in `/public/ads.txt` with your real Google AdSense Publisher ID. The `ads.txt` file authorizes the domain for ad inventory, while the `AdSlot` component defines where ads appear in the user interface.

### 10-Step Implementation Checklist:
1. **Get Approved:** Submit `https://localpaycheck.com` to Google AdSense for verification.
2. **Setup ads.txt:** Replace `pub-XXXXXXXXXXXXXXXX` inside your production `/public/ads.txt` file with your real Publisher ID.
3. **Inject AdSense Script:** Embed the global AdSense script into the `<head>` block of index.html inside production client containers. Update the Client ID placeholder with your actual client number:
   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
   ```
4. **Acquire Ad Slot IDs:** Create matching responsive header, inline, rect, and bottom banners in the Google AdSense dashboard to obtain actual Slot IDs.
5. **Update adSlot Parameter Props:** Replace the default ad-slot string or properties on individual pages or the global AdSlot component properties.
6. **Compile and Deploy:** Run static compilations (`npm run build`) and upload all `/dist` content directly into Hosted Apache `public_html` folders.
7. **Verify ads.txt Crawler Access:** Access `https://localpaycheck.com/ads.txt` directly through a browser and ensure it prints the raw text string without React single-page re-routing interference.
8. **Verify Form Isolation:** Perform QA audits to ensure no AdSlot elements exist inside high-focus form boundaries (e.g. between calculator input sliders/fields and calculated tax result cards).
9. **Confirm Mobile Responsiveness:** Verify that ad spaces do not introduce vertical/horizontal visual clashing or unexpected page jumps.
10. **Lighthouse CLS Audit:** Build pre-rendered shells with reserved heights to completely isolate Layout Shifting factors (CLS targets below 0.1).

### Ad Placement Mapping Table

| Page Identifier / ID Segment | Page Type / Route | Variant Type | Future Ad Slot ID | Status | Placement / Alignment Context |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ad-home-top-banner` | `HomePage` | `horizontal` | *Pending approval* | Ready | Below header, above states grid |
| `ad-home-mid-banner` | `HomePage` | `inContent` | *Pending approval* | Ready | Below states grid, above manual calculation info |
| `ad-home-sidebar` | `HomePage` | `sidebar` | *Pending approval* | Ready | Desktop-only left/right layout side rail |
| `ad-home-footer-banner` | `HomePage` | `footerBanner` | *Pending approval* | Ready | Centered right above global footer |
| `ad-calculator-result-bottom` | `CalculatorPage` | `horizontal` | *Pending approval* | Ready | Isolated directly underneath calculation result section |
| `ad-calculator-inline-seo` | `CalculatorPage` | `inContent` | *Pending approval* | Ready | Spaced within manual calculation and state guideline texts |
| `ad-calculator-footer` | `CalculatorPage` | `footerBanner` | *Pending approval* | Ready | Centered right above global footer |
| `ad-state-top-banner` | `StatePaycheckPage` / custom State | `horizontal` | *Pending approval* | Ready | High impact under breadcrumbs |
| `ad-state-results-bottom` | `StatePaycheckPage` / custom State | `horizontal` | *Pending approval* | Ready | Under calculations result container |
| `ad-state-mid-banner` | `StatePaycheckPage` / custom State | `horizontal` | *Pending approval* | Ready | Centered above state fact cards |
| `ad-state-seo-content` | `StatePaycheckPage` / custom State | `inContent` | *Pending approval* | Ready | Interleaved inside local state income explanations |
| `ad-state-pre-faq` | `StatePaycheckPage` / custom State | `rectangle` | *Pending approval* | Ready | Block layout right above State FAQs accordion |
| `ad-state-footer-banner` | `StatePaycheckPage` / custom State | `footerBanner` | *Pending approval* | Ready | Clean bottom banner above layout footer |
| `ad-allstates-top` | `AllStatesPage` | `horizontal` | *Pending approval* | Ready | Below general directory title and intro |
| `ad-allstates-middle` | `AllStatesPage` | `inContent` | *Pending approval* | Ready | Inside dynamic searched states lists |
| `ad-allstates-footer-banner` | `AllStatesPage` | `footerBanner` | *Pending approval* | Ready | Discrete space prior to the page bottom |
| `ad-guides-top-banner` | `GuidesPage` | `horizontal` | *Pending approval* | Ready | Under headers, prior to search filtering buttons |
| `ad-guides-grid-inline` | `GuidesPage` | `inContent` | *Pending approval* | Ready | Nested within guides card loops |
| `ad-guides-grid-fallback` | `GuidesPage` | `rectangle` | *Pending approval* | Ready | Grid fallback item for standard search cards |
| `ad-guides-sidebar` | `GuidesPage` | `sidebar` | *Pending approval* | Ready | Desktop-only visual side helper |
| `ad-guides-footer` | `GuidesPage` | `footerBanner` | *Pending approval* | Ready | Spaced spacer beneath dynamic guides grid |
| `ad-article-intro` | `GuideArticlePage` | `inContent` | *Pending approval* | Ready | Located after the article metadata and intro |
| `ad-article-midpoint` | `GuideArticlePage` | `inContent` | *Pending approval* | Ready | Positioned mid-way after the second H2 section |
| `ad-article-pre-faq` | `GuideArticlePage` | `rectangle` | *Pending approval* | Ready | Segmented right before the article dynamic FAQ accordion |
| `ad-article-sidebar` | `GuideArticlePage` | `sidebar` | *Pending approval* | Ready | Float sidebar for detailed reference articles |
| `ad-article-footer` | `GuideArticlePage` | `footerBanner` | *Pending approval* | Ready | Bottom banner, above related posts |
| `ad-legal-sub-nav` | `LegalPages` | `horizontal` | *Pending approval* | Discreet | Top layout banner under tab-navigation menu |
| `ad-legal-discreet-mid` | `LegalPages` | `inContent` | *Pending approval* | Discreet | Center page inside legal document contents |
| `ad-legal-discreet-footer` | `LegalPages` | `footerBanner` | *Pending approval* | Discreet | Under general terms and legal navigation actions |

---

## PDF / Print Reports

The application is equipped with a premium, professional PDF generation and printing engine powered by CSS `@media print` rules.

### Features:
- **Instant Save as PDF:** Paycheck calculations on the general calculator, state calculators, and specific regional pages include a clean, on-screen **"Print / Save PDF"** action button that triggers `window.print()`.
- **Automatic Ad Exclusion:** All AdSense `AdSlot` components are designated with the `.no-print` class and hidden dynamically from printed outputs. No blank boxes or layouts shifts remain inside the PDF file.
- **Single-Page Optimization:** Paycheck estimate reports are sized and structured to fit entirely on a single US-Letter portrait sheet (`8.5in x 11in`).
- **Clean Article and Legal Printing:** Articles and legal disclosures print beautifully in high-contrast layouts without headers, navigation links, sidebar components, or buttons. (These pages may span multiple sheets naturally as appropriate).

### Print QA Checklist:
- [ ] **Interactive Exclusion:** All top banners, mobile menus, action cards, inputs, and button structures are completely omitted.
- [ ] **No Page Jumps:** Sizing boundaries protect progressive report cards so page limits never slice figures or labels into a second sheet.
- [ ] **No Ad Leakage:** Ad slots, advertisements, placeholders, and sponsors are fully suppressed.
- [ ] **Legal Protection:** Disclaimer columns and copyright details printed at the foot remain readable, conveying legal integrity.
- [ ] **Pristine Color Selection:** Text is presented in absolute high-contrast slate-900 (deep charcoal) and white, utilizing professional blue highlights for Net Pay figures.
- [ ] **Table Integrity:** Multi-column figures of federal progressive taxes, state PROGRESSIVE/FLAT withholding estimates, and FICA ceilings stay structured and clear.
