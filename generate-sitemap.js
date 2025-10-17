import fs from "fs"
import { SitemapStream, streamToPromise } from "sitemap";
import { createWriteStream } from "fs";

const links = [
  // High Priority Pages
  { url: '/', changefreq: 'daily', priority: 1.0 },
  { url: '/about', changefreq: 'monthly', priority: 0.9 },
  { url: '/contact', changefreq: 'monthly', priority: 0.9 },
  
  // Main Service Pages
  { url: '/estates', changefreq: 'weekly', priority: 0.8 },
  { url: '/research', changefreq: 'weekly', priority: 0.8 },
  { url: '/agribusiness', changefreq: 'weekly', priority: 0.8 },
  { url: '/enterprise', changefreq: 'weekly', priority: 0.8 },
  
  // Secondary Pages
  { url: '/consultation', changefreq: 'monthly', priority: 0.7 },
  { url: '/founder', changefreq: 'monthly', priority: 0.7 },
  { url: '/properties', changefreq: 'weekly', priority: 0.7 },
  { url: '/courses', changefreq: 'weekly', priority: 0.7 },
  { url: '/publications', changefreq: 'weekly', priority: 0.7 },
  
  // Authentication Pages
  { url: '/login', changefreq: 'yearly', priority: 0.5 },
  { url: '/register', changefreq: 'yearly', priority: 0.5 },
  { url: '/reset-password', changefreq: 'yearly', priority: 0.3 },
  { url: '/change-password', changefreq: 'yearly', priority: 0.3 },
  
  // User Dashboard (lower priority - requires auth)
  { url: '/dashboard', changefreq: 'weekly', priority: 0.4 },
  
  // Legal Pages
  { url: '/terms-of-service', changefreq: 'yearly', priority: 0.3 },
  { url: '/privacy-policy', changefreq: 'yearly', priority: 0.3 },
  { url: '/impressum', changefreq: 'yearly', priority: 0.3 },
  { url: '/refund-and-cookies-policy', changefreq: 'yearly', priority: 0.3 },
];

const hostname = 'https://www.festarigroup.com';

(async () => {
  const sitemap = new SitemapStream({ hostname });
  const writeStream = createWriteStream('./public/sitemap.xml');

  sitemap.pipe(writeStream);

  links.forEach(link => sitemap.write(link));
  sitemap.end();

  await streamToPromise(sitemap);

  console.log('✅ Sitemap successfully generated at public/sitemap.xml');
})();
