// Renders every route to full HTML after `vite build`, then writes sitemap.xml, robots.txt and llms.txt.
// Pages are written as dist/<route>.html so /menu is served without a trailing slash on common static hosts.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = root + 'dist/'
const { render, pageFor, menu, business: b } = await import(pathToFileURL(root + 'dist-ssr/entry-server.js').href)
const template = await readFile(dist + 'index.html', 'utf8')

const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: b.name,
  url: b.siteUrl + '/',
  image: b.siteUrl + '/og-image.jpg',
  logo: b.siteUrl + '/apple-touch-icon.png',
  telephone: '+1-917-832-7108',
  servesCuisine: ['Korean', 'Seafood'],
  priceRange: '$$$',
  menu: b.siteUrl + '/menu',
  acceptsReservations: b.resy,
  address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: b.city, addressRegion: b.region, postalCode: b.postalCode, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: b.latitude, longitude: b.longitude },
  hasMap: b.maps,
  sameAs: [b.instagram, b.yelp],
  potentialAction: { '@type': 'OrderAction', target: b.orderOnline },
  openingHoursSpecification: b.hours.map(({ days, opens, closes }) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes })),
}

function head(page) {
  const url = page.path ? b.siteUrl + page.path : null
  return [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}">`,
    b.noindex && '<meta name="robots" content="noindex">',
    url && `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${escape(b.name)}">`,
    `<meta property="og:title" content="${escape(page.title)}">`,
    `<meta property="og:description" content="${escape(page.description)}">`,
    url && `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${b.siteUrl}/og-image.jpg">`,
    `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n')
}

// The splash plays only on the home page, so other pages ship without its markup.
const withoutSplash = (html) => html.replace(/<!--splash(-body)?-->[\s\S]*?<!--\/splash(-body)?-->/g, '')

function page(url) {
  const html = template.replace('<!--head-->', head(pageFor(url))).replace('<!--app-->', render(url))
  return url === '/' ? html : withoutSplash(html)
}

for (const { path } of b.pages) {
  await writeFile(dist + (path === '/' ? 'index' : path.slice(1)) + '.html', page(path))
}
await writeFile(dist + '404.html', page('/404'))

await writeFile(dist + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${b.pages.map(({ path }) => `  <url><loc>${b.siteUrl}${path}</loc></url>`).join('\n')}
</urlset>
`)

// Crawling stays allowed while noindex is on, so search engines can read the noindex tag.
await writeFile(dist + 'robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${b.siteUrl}/sitemap.xml\n`)

await writeFile(dist + 'llms.txt', `# ${b.name}

> Korean restaurant in ${b.city}, ${b.region}, specializing in soy-marinated raw seafood (ganjang gejang), seafood platters and Korean soups.

- Address: ${b.address}
- Phone: ${b.phone}
- Hours: ${b.hours.map(({ label, time }) => `${label} ${time}`).join('; ')}
- Reservations: ${b.resy} (walk-ins welcome, first come first served)
- Pickup and delivery: ${b.orderOnline}
- Instagram: ${b.instagram}

## Menu (online ordering prices)
${menu.map((section) => `### ${section.title}\n${section.items.map(({ name, price, description }) => `- ${name} (${price}): ${description}`).join('\n')}`).join('\n\n')}

## Pages
${b.pages.map(({ path, title, description }) => `- [${title}](${b.siteUrl}${path}): ${description}`).join('\n')}
`)

await rm(root + 'dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${b.pages.length} pages and 404.html`)
