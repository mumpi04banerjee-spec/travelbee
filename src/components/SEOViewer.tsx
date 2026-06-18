import { useState } from 'react';
import { Post, SiteSettings } from '../types';
import { generateRobotsTxt, generateSitemapXml, generateSchemaJson } from '../utils/seo';
import { FileText, Map, Code, Globe, Check, Copy } from 'lucide-react';

interface Props {
  posts: Post[];
  settings: SiteSettings;
  currentPost: Post | null;
}

export default function SEOViewer({ posts, settings, currentPost }: Props) {
  const [activeTab, setActiveTab] = useState<'sitemap' | 'robots' | 'schema' | 'metadata'>('sitemap');
  const [copied, setCopied] = useState(false);

  const fakeAppUrl = typeof window !== 'undefined' ? window.location.origin : 'https://travelbee.blog';
  const robotsTxt = generateRobotsTxt(fakeAppUrl);
  const sitemapXml = generateSitemapXml(posts, fakeAppUrl);
  const schemaJson = currentPost 
    ? generateSchemaJson(currentPost, settings, fakeAppUrl)
    : JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'url': fakeAppUrl,
        'name': settings.siteTitle,
        'description': settings.siteTagline,
      }, null, 2);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getActiveContent = () => {
    switch (activeTab) {
      case 'sitemap':
        return sitemapXml;
      case 'robots':
        return robotsTxt;
      case 'schema':
        return schemaJson;
      case 'metadata':
        return `<!-- SEO Generated Meta Tags injected on ${currentPost ? 'Article View' : 'Homepage'} -->
<head>
  <title>${currentPost ? currentPost.seoTitle || currentPost.title : `${settings.siteTitle} | Travel Blog`}</title>
  <meta name="description" content="${currentPost ? currentPost.seoDescription || currentPost.excerpt : settings.siteTagline}" />
  <meta name="keywords" content="${currentPost ? currentPost.seoKeywords || currentPost.tags.join(', ') : 'travel, stories, bee, explore'}" />

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="${currentPost ? 'article' : 'website'}" />
  <meta property="og:title" content="${currentPost ? currentPost.title : settings.siteTitle}" />
  <meta property="og:description" content="${currentPost ? currentPost.excerpt || currentPost.seoDescription : settings.siteTagline}" />
  <meta property="og:image" content="${currentPost ? currentPost.featuredImage : settings.defaultHeroBanner}" />
  <meta property="og:url" content="${fakeAppUrl}${currentPost ? '/post/' + currentPost.slug : ''}" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${currentPost ? currentPost.title : settings.siteTitle}" />
  <meta name="twitter:description" content="${currentPost ? currentPost.excerpt || currentPost.seoDescription : settings.siteTagline}" />
  <meta name="twitter:image" content="${currentPost ? currentPost.featuredImage : settings.defaultHeroBanner}" />
</head>`;
    }
  };

  return (
    <div id="seo-viewer-panel" className="bg-slate-900 text-slate-150 rounded-2xl border border-slate-800 shadow-2xl p-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5">
        <div>
          <h3 className="text-xl font-bold bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent heading-font">
            Built-in SEO Engine & Marketing Tool
          </h3>
          <p className="text-sm text-slate-400 mt-1 body-font">
            Inspecting live system configurations, dynamic XML structures, and structured engine crawl guidelines.
          </p>
        </div>
        
        {/* Tab List */}
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            id="tab-btn-sitemap"
            onClick={() => setActiveTab('sitemap')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'sitemap' ? 'bg-amber-500 text-slate-950 font-semibold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            Sitemap.xml
          </button>
          
          <button
            id="tab-btn-robots"
            onClick={() => setActiveTab('robots')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'robots' ? 'bg-amber-500 text-slate-950 font-semibold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Robots.txt
          </button>
          
          <button
            id="tab-btn-schema"
            onClick={() => setActiveTab('schema')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'schema' ? 'bg-amber-500 text-slate-950 font-semibold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            Schema / JSON-LD
          </button>
          
          <button
            id="tab-btn-metadata"
            onClick={() => setActiveTab('metadata')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'metadata' ? 'bg-amber-500 text-slate-950 font-semibold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            Meta Head Tags
          </button>
        </div>
      </div>

      {/* Editor & Content display */}
      <div className="relative">
        <button
          id="seo-copy-code-btn"
          onClick={() => handleCopy(getActiveContent() || '')}
          className="absolute right-4 top-4 z-10 p-2 text-slate-400 hover:text-white bg-slate-950/80 rounded-lg border border-slate-800 transition-all cursor-pointer"
          title="Copy to Clipboard"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>

        <div className="bg-slate-950 rounded-xl p-5 overflow-x-auto max-h-[350px] border border-slate-800/80">
          <pre className="text-xs font-mono text-amber-100/95 leading-relaxed text-left">
            <code>{getActiveContent()}</code>
          </pre>
        </div>
      </div>

      <div className="mt-4 flex flex-col md:flex-row items-start md:items-center justify-between text-xs text-slate-500 gap-2">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Google Structured Data Validator Ready</span>
        </div>
        <div className="body-font">
          Active view context for schema rendering: <strong className="text-slate-400 font-medium">{currentPost ? `"${currentPost.title}"` : 'Home Feed'}</strong>
        </div>
      </div>
    </div>
  );
}
