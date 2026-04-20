#!/usr/bin/env node

/**
 * Dynamic Sitemap Generator
 * Generates sitemap.xml based on project routes and configuration
 */

const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://humanworkforce.com';
const OUTPUT_FILE = path.join(__dirname, '../public/sitemap.xml');

// Define all routes with their metadata
const routes = [
  {
    url: '/',
    changefreq: 'weekly',
    priority: 1.0
  },
  {
    url: '/features',
    changefreq: 'weekly',
    priority: 0.9
  },
  {
    url: '/pricing',
    changefreq: 'weekly',
    priority: 0.9
  },
  {
    url: '/contact',
    changefreq: 'monthly',
    priority: 0.8
  },
  {
    url: '/demo',
    changefreq: 'monthly',
    priority: 0.7
  },
  {
    url: '/about',
    changefreq: 'monthly',
    priority: 0.6
  },
  {
    url: '/use-cases',
    changefreq: 'monthly',
    priority: 0.7
  },
  {
    url: '/integrations',
    changefreq: 'monthly',
    priority: 0.7
  },
  {
    url: '/security',
    changefreq: 'monthly',
    priority: 0.7
  },
  {
    url: '/resources',
    changefreq: 'monthly',
    priority: 0.6
  },
  {
    url: '/legal',
    changefreq: 'yearly',
    priority: 0.4
  },
  {
    url: '/testimonials',
    changefreq: 'monthly',
    priority: 0.6
  }
];

// Add language variants for multilingual support
const languages = ['en', 'fr'];

function generateSitemap() {
  const urlEntries = [];

  routes.forEach(route => {
    languages.forEach(lang => {
      const langPath = lang === 'en' ? route.url : '/' + lang + route.url;
      const priority = lang === 'en' ? route.priority : route.priority * 0.9;

      const alternateLink = lang !== 'en'
        ? '        <xhtml:link rel="alternate" hreflang="' + lang + '" href="' + SITE_URL + langPath + '" />'
        : '';

      urlEntries.push(
        '    <url>\n' +
        '        <loc>' + SITE_URL + langPath + '</loc>\n' +
        '        <lastmod>' + new Date().toISOString().split('T')[0] + '</lastmod>\n' +
        '        <changefreq>' + route.changefreq + '</changefreq>\n' +
        '        <priority>' + priority.toFixed(1) + '</priority>\n' +
        alternateLink + '\n' +
        '    </url>'
      );
    });
  });

  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n' +
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urlEntries.join('\n') + '\n' +
    '</urlset>';

  return sitemap;
}

function writeSitemap(sitemap) {
  const dir = path.dirname(OUTPUT_FILE);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_FILE, sitemap, 'utf8');
  console.log(`✅ Sitemap generated at: ${OUTPUT_FILE}`);
}

function main() {
  try {
    console.log('🚀 Generating sitemap...');
    const sitemap = generateSitemap();
    writeSitemap(sitemap);
    console.log(`📊 Total URLs: ${routes.length * languages}`);
  } catch (error) {
    console.error('❌ Error generating sitemap:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { generateSitemap, writeSitemap };
