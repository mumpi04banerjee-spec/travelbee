import { Post, SiteSettings } from '../types';

/**
 * Generate robots.txt contents dynamically based on settings
 */
export function generateRobotsTxt(appUrl: string): string {
  const url = appUrl || 'https://travelbee.blog';
  return `# Robots.txt for Travel Bee Blog - Crafted with Love
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/*

# XML Sitemap link location
Sitemap: ${url.replace(/\/$/, '')}/sitemap.xml
`;
}

/**
 * Generate Sitemap XML string based on current posts and active URL
 */
export function generateSitemapXml(posts: Post[], appUrl: string): string {
  const baseUrl = (appUrl || 'https://travelbee.blog').replace(/\/$/, '');
  const currentDate = new Date().toISOString().split('T')[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Root Home Directory Page -->
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <!-- Static About and Contact Page -->
  <url>
    <loc>${baseUrl}/about</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
`;

  // Dynamic Blog posts lists
  posts.forEach((post) => {
    const postDate = post.createdAt.split('T')[0];
    xml += `  <url>
    <loc>${baseUrl}/post/${post.slug}</loc>
    <lastmod>${postDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>\n`;
  });

  xml += `</urlset>`;
  return xml;
}

/**
 * Generate Schema.org structured data JSON for Google Search Rich Results (Article Snippet)
 */
export function generateSchemaJson(post: Post, siteSettings: SiteSettings, appUrl: string): string {
  const baseUrl = (appUrl || 'https://travelbee.blog').replace(/\/$/, '');
  
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': `${baseUrl}/post/${post.slug}`,
    },
    'headline': post.title,
    'description': post.excerpt || post.seoDescription,
    'image': post.featuredImage,
    'datePublished': post.createdAt,
    'dateModified': post.createdAt,
    'author': {
      '@type': 'Person',
      'name': post.author.name,
      'jobTitle': post.author.role,
    },
    'publisher': {
      '@type': 'Organization',
      'name': siteSettings.siteTitle,
      'logo': {
        '@type': 'ImageObject',
        'url': siteSettings.logoUrl.startsWith('http') ? siteSettings.logoUrl : 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=150&h=150&q=80',
      },
    },
    'keywords': post.seoKeywords || post.tags.join(', '),
  };

  return JSON.stringify(schema, null, 2);
}

/**
 * Safely inject meta tags at runtime into the browser's DOM for real SEO behavior.
 * This is perfect for single-page applications so they behave like full SSR apps in preview.
 */
export function injectMetaTags(post: Post | null, settings: SiteSettings, appUrl: string) {
  if (typeof document === 'undefined') return;

  const baseUrl = (appUrl || window.location.origin).replace(/\/$/, '');
  
  // 1. Basic Title Tag
  const title = post ? post.seoTitle || post.title : `${settings.siteTitle} | ${settings.siteTagline.slice(0, 50)}...`;
  document.title = title;

  // 2. Helper to set/create meta element
  const setMeta = (name: string, content: string, isProperty = false) => {
    const attr = isProperty ? 'property' : 'name';
    let el = document.querySelector(`meta[${attr}="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  // 3. Inject core meta tags
  const description = post ? post.seoDescription || post.excerpt : settings.siteTagline;
  const image = post ? post.featuredImage : settings.defaultHeroBanner;
  const url = post ? `${baseUrl}/post/${post.slug}` : baseUrl;

  setMeta('description', description);
  setMeta('keywords', post ? post.seoKeywords || post.tags.join(', ') : 'travel blog, sustainable travel, wanders, cheap guide, bee theme');

  // Open Graph (Facebook / LinkedIn)
  setMeta('og:title', title, true);
  setMeta('og:description', description, true);
  setMeta('og:image', image, true);
  setMeta('og:url', url, true);
  setMeta('og:type', post ? 'article' : 'website', true);
  setMeta('og:site_name', settings.siteTitle, true);

  // Twitter Cards
  setMeta('twitter:card', 'summary_large_image');
  setMeta('twitter:title', title);
  setMeta('twitter:description', description);
  setMeta('twitter:image', image);

  // 4. Schema.org JSON-LD structured script tag injection
  let schemaScript = document.getElementById('seo-schema-jsonld') as HTMLScriptElement | null;
  if (!schemaScript) {
    schemaScript = document.createElement('script');
    schemaScript.id = 'seo-schema-jsonld';
    schemaScript.type = 'application/ld+json';
    document.head.appendChild(schemaScript);
  }

  if (post) {
    schemaScript.textContent = generateSchemaJson(post, settings, baseUrl);
  } else {
    // Basic WebSite Schema
    schemaScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      'url': baseUrl,
      'name': settings.siteTitle,
      'description': settings.siteTagline,
    }, null, 2);
  }
}
