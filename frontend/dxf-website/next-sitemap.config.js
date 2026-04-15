/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://dxf.io',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
    ],
    additionalSitemaps: [],
  },
  // Exclude internal/placeholder pages
  exclude: ['/404', '/500'],
  // Priority overrides
  changefreq: 'weekly',
  priority: 0.7,
  transform: async (config, path) => {
    /** @type {Record<string, number>} */
    const priorityMap = {
      '/':             1.0,
      '/services':     0.9,
      '/why-dxf':      0.9,
      '/contact':      0.9,
      '/pricing':      0.8,
      '/case-studies': 0.8,
      '/blog':         0.8,
    };
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priorityMap[path] ?? 0.6,
      lastmod: new Date().toISOString(),
    };
  },
};
