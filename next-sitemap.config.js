/** @type {import('next-sitemap').IConfig} */

module.exports = {
    siteUrl: 'https://nova-it-solutions.vercel.app',
    generateRobotsTxt: false,
    exclude: ['/contact', '/insights/preview*'],
    additionalPaths: async () => [{ loc: '/assessment', changefreq: 'monthly', priority: 0.7 }],
    trailingSlash: false,
    changefreq: 'monthly',
    priority: 0.7,
    sitemapSize: 5000
}
