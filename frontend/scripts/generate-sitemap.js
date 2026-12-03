// generate-sitemap.js - Generate sitemap.xml and robots.txt during build
// Run with: node scripts/generate-sitemap.js

import fs from 'fs'
import path from 'path'

const BASE_URL = 'https://miservice.iaconsultorpro.workers.dev'
const OUTPUT_DIR = 'dist'
const TODAY = new Date().toISOString().split('T')[0]

const routes = [
  { url: '/', changefreq: 'weekly', priority: 1.0, lastmod: TODAY },
  // Landing page sections (anchors, but we include for completeness)
  { url: '#beneficios', changefreq: 'monthly', priority: 0.8, lastmod: TODAY },
  { url: '#planes', changefreq: 'monthly', priority: 0.9, lastmod: TODAY },
  { url: '#lab', changefreq: 'monthly', priority: 0.7, lastmod: TODAY },
  { url: '#faq', changefreq: 'monthly', priority: 0.6, lastmod: TODAY },
]

function generateSitemap() {
  const urls = routes.map(route => `  <url>
    <loc>${BASE_URL}${route.url}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`
}

function generateRobotsTxt() {
  return `# robots.txt for MiService
User-agent: *
Allow: /

# Sitemaps
Sitemap: ${BASE_URL}/sitemap.xml

# Crawl-delay (optional, be polite)
Crawl-delay: 10

# Disallow admin/api paths (handled by Workers anyway)
Disallow: /api/
Disallow: /admin/
Disallow: /_headers
Disallow: /_redirects
`
}

function main() {
  const outDir = path.resolve(process.cwd(), OUTPUT_DIR)
  
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true })
  }
  
  const sitemap = generateSitemap()
  const robots = generateRobotsTxt()
  
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap)
  fs.writeFileSync(path.join(outDir, 'robots.txt'), robots)
  
  console.log('✅ sitemap.xml generated')
  console.log('✅ robots.txt generated')
  console.log(`📁 Output: ${outDir}`)
}

main()