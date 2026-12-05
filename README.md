# LUXURY CHARMS — Static Website

Responsive six-page website built with HTML, CSS and vanilla JavaScript. No framework, external font download, analytics script or third-party image request is required.

## Pages
- `index.html` — Home
- `about.html` — About Us
- `services.html` — Services
- `gallery.html` — Project Gallery
- `reviews.html` — Reviews
- `contact.html` — Contact Us

## Demo WhatsApp number
The WhatsApp links currently use `+1 202-555-0100`, a fictional number from the reserved North American 555-0100 to 555-0199 range. It is only a placeholder and is not a working business contact. Replace `2340000000000` in `assets/js/site.js` with the real WhatsApp number in international format (digits only) before launch.

The contact form opens WhatsApp with the visitor's enquiry prefilled; the visitor must press Send. This static demo does not store submissions.

## Data-saving and image quality
- Images are converted to high-quality WebP (quality 87 for master images, 85 for responsive variants).
- Large photographs are capped at 1920px wide; reviewer portraits are capped at 640px.
- Responsive `srcset`/`sizes` lets phones download smaller image versions where suitable.
- Off-screen images use lazy loading and asynchronous decoding; the homepage hero image is prioritized.
- Browser caching is configured in `_headers` for Cloudflare Pages and compatible static hosts.
- Original large JPEG copies are not included in this optimized build.

## Demo disclosure
LUXURY CHARMS is a fictional demonstration brand. Sample projects, images, reviews and reviewer identities are illustrative, not evidence of actual completed client work or genuine testimonials. Keep these disclosures while using the site as a portfolio demo.

## Deploy
Upload the contents of this folder to Cloudflare Pages, Vercel or another static host. No build command is needed.
