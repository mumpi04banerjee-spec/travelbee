import { useState, useEffect } from 'react';
import { getPosts, getSettings, savePosts, saveSettings } from './utils/store';
import { Post, SiteSettings } from './types';
import { THEME_PRESETS } from './data/defaultPosts';
import { injectMetaTags } from './utils/seo';

// Subcomponents
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import FeaturedCarousel from './components/FeaturedCarousel';
import PostGrid from './components/PostGrid';
import ArticleView from './components/ArticleView';
import AboutContact from './components/AboutContact';
import AdminDashboard from './components/AdminDashboard';
import SEOViewer from './components/SEOViewer';
import DynamicFontLoader from './components/DynamicFontLoader';

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  
  // Custom router state: 'home', 'about', 'admin', or 'post-[slug]'
  const [activeTab, setActiveTab] = useState<string>('home');

  // Load from local store on init
  useEffect(() => {
    setPosts(getPosts());
    setSettings(getSettings());
  }, []);

  // Sync general web headers on mount or tab shifts
  useEffect(() => {
    if (!settings) return;
    
    // Default metadata context when not reading a post specifically
    if (!activeTab.startsWith('post-')) {
      const fAppUrl = typeof window !== 'undefined' ? window.location.origin : 'https://travelbee.blog';
      injectMetaTags(null, settings, fAppUrl);
    }
  }, [activeTab, settings]);

  const handleUpdateSettings = (newSettings: SiteSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const handleUpdatePosts = (newPosts: Post[]) => {
    setPosts(newPosts);
    savePosts(newPosts);
  };

  if (!settings) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Loading Travel Bee Swarm...</p>
        </div>
      </div>
    );
  }

  const activeTheme = THEME_PRESETS[settings.themeId] || THEME_PRESETS['sunset-glow'];

  // Router handler to resolve pages
  const renderActiveView = () => {
    if (activeTab === 'home') {
      return (
        <div id="homepage-root" className="animate-in fade-in duration-500 space-y-4">
          <Hero 
            settings={settings} 
            onExplore={() => {
              document.getElementById('cat-btn-All')?.scrollIntoView({ behavior: 'smooth' });
            }} 
          />
          <FeaturedCarousel 
            posts={posts} 
            settings={settings} 
            onPostSelect={(slug) => setActiveTab(`post-${slug}`)} 
          />
          <PostGrid 
            posts={posts} 
            settings={settings} 
            onPostSelect={(slug) => setActiveTab(`post-${slug}`)} 
          />
          
          <div className="pt-12 select-none">
            <SEOViewer posts={posts} settings={settings} currentPost={null} />
          </div>
        </div>
      );
    }

    if (activeTab === 'about') {
      return (
        <div id="about-page-root" className="animate-in fade-in duration-500 space-y-12">
          <AboutContact settings={settings} />
          
          <div className="select-none text-left">
            <SEOViewer posts={posts} settings={settings} currentPost={null} />
          </div>
        </div>
      );
    }

    if (activeTab === 'admin') {
      return (
        <div id="admin-page-root" className="animate-in fade-in duration-500">
          <AdminDashboard 
            settings={settings} 
            onUpdateSettings={handleUpdateSettings} 
            posts={posts} 
            onUpdatePosts={handleUpdatePosts} 
          />
        </div>
      );
    }

    // Check if activeTab is dynamic blog view, e.g. post-[slug]
    if (activeTab.startsWith('post-')) {
      const activeSlug = activeTab.replace('post-', '');
      const activePost = posts.find(p => p.slug === activeSlug);

      if (activePost) {
        return (
          <div id="article-page-root" className="animate-in fade-in duration-500 space-y-12">
            <ArticleView 
              post={activePost} 
              settings={settings} 
              onBack={() => setActiveTab('home')} 
              onPostSelect={(slug) => setActiveTab(`post-${slug}`)}
              allPosts={posts}
            />
            
            <div className="select-none">
              <SEOViewer posts={posts} settings={settings} currentPost={activePost} />
            </div>
          </div>
        );
      }
    }

    // Default Fallback
    return (
      <div id="not-found-fallback" className="text-center py-24 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-xl mx-auto my-12">
        <h2 className="text-2xl font-bold text-slate-800 heading-font mb-4">Wanderer, you are off the map!</h2>
        <p className="text-sm text-slate-500 mb-6 body-font">This coordinates is uncharted in our travel bee ledger.</p>
        <button
          onClick={() => setActiveTab('home')}
          className="px-5 py-3 bg-amber-500 text-amber-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-amber-600 transition-colors"
        >
          Return to Basecamp
        </button>
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${activeTheme.primaryBg} ${activeTheme.primaryText} transition-colors duration-300 flex flex-col justify-between font-sans body-font`}>
      
      {/* Head Dynamic Font Injector */}
      <DynamicFontLoader fontId={settings.fontId} />

      {/* Main sticky navigation */}
      <Header
        settings={settings}
        posts={posts}
        activeTab={activeTab}
        onNavigate={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
        onSearchSelect={(postSlug) => {
          setActiveTab(`post-${postSlug}`);
        }}
      />

      {/* Core Dynamic Screen Layout */}
      <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {renderActiveView()}
      </div>

      {/* Brand dynamic footer */}
      <Footer 
        settings={settings} 
        onNavigate={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'instant' });
        }} 
      />

    </div>
  );
}
