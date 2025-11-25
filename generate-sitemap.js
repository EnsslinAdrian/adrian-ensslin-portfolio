const { SitemapStream, streamToPromise } = require('sitemap');
const { createWriteStream } = require('fs');
const path = require('path');

// Hilfsfunktion für Slugs (falls später dynamisch mehr kommt)
function slugify(str) {
  return str
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9\-]/g, '')
    .toLowerCase();
}

(async () => {
  const smStream = new SitemapStream({
    hostname: 'https://adrianensslin.de/'
  });

  // ---- Statische Seiten aus deinen Angular-Routes ----
  const staticRoutes = [
    '/',
    '/portfolio',
    '/impressum',
    '/datenschutz'
  ];

  staticRoutes.forEach(route => {
    smStream.write({
      url: route,
      changefreq: 'monthly',
      priority: 0.8
    });
  });

  smStream.end();
  const sitemap = await streamToPromise(smStream);

  const distPath = path.join(__dirname, 'dist/new_portfolio_frontend/browser/sitemap.xml');
  createWriteStream(distPath).write(sitemap.toString());

  console.log('Sitemap erfolgreich generiert!');
})();
