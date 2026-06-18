import { useState, useEffect } from 'react';
import { SiteSettings, Post } from '../types';
import { THEME_PRESETS } from '../data/defaultPosts';
import { Search, Compass, BookOpen, Info, ShieldAlert, X, Menu, Sunset } from 'lucide-react';

interface Props {
  settings: SiteSettings;
  posts: Post[];
  activeTab: 'home' | 'about' | 'admin' | string; // if a post slug is active, it starts with post-
  onNavigate: (tab: 'home' | 'about' | 'admin' | string) => void;
  onSearchSelect: (postSlug: string) => void;
}

export default function Header({ settings, posts, activeTab, onNavigate, onSearchSelect }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeTheme = THEME_PRESETS[settings.themeId] || THEME_PRESETS['sunset-glow'];

  const filteredPosts = searchQuery.trim() === '' 
    ? [] 
    : posts.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      );

  return (
    <>
      <header
        id="travelbee-header"
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          scrolled 
            ? 'bg-white border-b border-[#E5E7EB] shadow-xs' 
            : 'bg-[#FCFAF5] border-b border-[#E5E7EB]/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <button
            id="header-brand-logo-btn"
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className="flex items-center gap-3 relative z-50 group text-left cursor-pointer"
          >
            <div className="w-10 h-10 bg-[#F59E0B] rounded-xs flex items-center justify-center font-black text-white text-xl tracking-tight transition-transform group-hover:scale-105">
              {(settings.siteTitle || 'B')[0].toUpperCase()}
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-[#1F2937] uppercase">
                {settings.siteTitle || 'TRAVEL BEE'}
              </span>
              <div className="text-[9px] text-[#9CA3AF] font-mono block tracking-[0.15em] -mt-0.5">
                COLLECT MOMENTS
              </div>
            </div>
          </button>

          {/* Fully Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-8 font-sans">
            <button
              id="desktop-nav-home"
              onClick={() => onNavigate('home')}
              className={`border-b-2 py-1 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                activeTab === 'home' || activeTab.startsWith('post-')
                  ? 'border-[#F59E0B] text-[#1F2937]'
                  : 'border-transparent text-[#1F2937]/70 hover:text-[#F59E0B] hover:border-[#E5E7EB]'
              }`}
            >
              Explore
            </button>
            <button
              id="desktop-nav-about"
              onClick={() => onNavigate('about')}
              className={`border-b-2 py-1 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                activeTab === 'about'
                  ? 'border-[#F59E0B] text-[#1F2937]'
                  : 'border-transparent text-[#1F2937]/70 hover:text-[#F59E0B] hover:border-[#E5E7EB]'
              }`}
            >
              About & Reach
            </button>
            <button
              id="desktop-nav-admin"
              onClick={() => onNavigate('admin')}
              className={`border-b-2 py-1 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                activeTab === 'admin'
                  ? 'border-[#F59E0B] text-[#1F2937]'
                  : 'border-transparent text-[#1F2937]/70 hover:text-[#F59E0B] hover:border-[#E5E7EB]'
              }`}
            >
              Admin Portal
            </button>
          </nav>

          {/* Search Button and Burger Menu CTA */}
          <div className="flex items-center gap-3">
            <button
              id="header-search-open-btn"
              onClick={() => setSearchOpen(true)}
              className="w-9 h-9 rounded-full border border-[#E5E7EB] flex items-center justify-center cursor-pointer hover:bg-[#FCFAF5] text-[#1F2937] transition-all relative"
              title="Search Travel Stories"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Mobile Burger Menu Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xs hover:bg-[#E5E7EB]/50 text-[#1F2937] transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden absolute top-full left-0 w-full bg-white border-b border-[#E5E7EB] py-4 shadow-none px-6 flex flex-col gap-2">
            <button
              id="mobile-nav-home"
              onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-none text-xs font-black uppercase tracking-widest text-left cursor-pointer ${
                activeTab === 'home' || activeTab.startsWith('post-')
                  ? 'bg-[#FCFAF5] text-[#F59E0B] border-l-4 border-[#F59E0B]'
                  : 'text-[#1F2937] hover:bg-slate-50'
              }`}
            >
              <Compass className="w-4 h-4" />
              Feed & Stories
            </button>
            <button
              id="mobile-nav-about"
              onClick={() => { onNavigate('about'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-none text-xs font-black uppercase tracking-widest text-left cursor-pointer ${
                activeTab === 'about'
                  ? 'bg-[#FCFAF5] text-[#F59E0B] border-l-4 border-[#F59E0B]'
                  : 'text-[#1F2937] hover:bg-slate-50'
              }`}
            >
              <Info className="w-4 h-4" />
              About & Reach
            </button>
            <button
              id="mobile-nav-admin"
              onClick={() => { onNavigate('admin'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-none text-xs font-black uppercase tracking-widest text-left cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-[#1F2937] text-white'
                  : 'text-[#1F2937] hover:bg-slate-50'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-[#F59E0B]" />
              Admin Dashboard
            </button>
          </div>
        )}
      </header>

      {/* Dynamic Overlay Search Panel */}
      {searchOpen && (
        <div id="search-modal-container" className="fixed inset-0 bg-[#1F2937]/85 z-50 flex justify-center items-start pt-16 md:pt-24 px-4">
          <div className="bg-white rounded-none w-full max-w-2xl overflow-hidden shadow-xl border border-[#E5E7EB] animate-in fade-in slide-in-from-top-4 duration-300">
            
            {/* Search Input Box */}
            <div className="p-5 border-b border-[#E5E7EB] flex items-center justify-between gap-3">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                id="search-input-field"
                type="text"
                autoFocus
                placeholder="Where to? Type beach, mountain, food, country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-0 outline-0 focus:ring-0 text-[#1F2937] text-base py-1 uppercase tracking-wider font-semibold"
              />
              <button
                id="search-close-btn"
                onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                className="p-1.5 rounded-none border border-[#E5E7EB] hover:bg-slate-100 text-[#1F2937] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results feed list */}
            <div className="max-h-[400px] overflow-y-auto p-5 bg-[#FCFAF5]">
              {searchQuery.trim() === '' ? (
                <div className="text-center py-8 text-[#1F2937]/70">
                  <BookOpen className="w-10 h-10 mx-auto text-[#F59E0B]/50 mb-3" />
                  <p className="text-xs uppercase tracking-widest font-bold">Discover Articles Instantly</p>
                  <p className="text-xs text-slate-500 mt-1 mb-4 select-none">Feel free to search posts, titles, or tags.</p>
                  <div className="flex flex-wrap gap-2 justify-center mt-3.5">
                    {['Andes', 'Thailand', 'Islands', 'Japan', 'Trekking', 'Street Food'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="px-3.5 py-1.5 bg-white hover:bg-[#F59E0B] hover:text-white text-[#1F2937] text-[10px] border border-[#E5E7EB] rounded-none font-bold uppercase tracking-wider transition-all cursor-pointer"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : filteredPosts.length > 0 ? (
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-bold text-slate-400 tracking-widest uppercase px-2 mb-2">
                    Matching Stories ({filteredPosts.length})
                  </p>
                  {filteredPosts.map((post) => (
                    <button
                      key={post.id}
                      onClick={() => {
                        onSearchSelect(post.slug);
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center gap-4 p-3 border border-[#E5E7EB] bg-white rounded-none hover:bg-[#FCFAF5] hover:border-[#F59E0B] text-left transition-all w-full cursor-pointer group"
                    >
                      <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="w-14 h-14 object-cover rounded-none bg-slate-150 shrink-0 border border-slate-200"
                      />
                      <div className="overflow-hidden">
                        <span className="text-[9px] font-bold text-[#F59E0B] tracking-widest uppercase block select-none">
                          {post.category}
                        </span>
                        <h4 className="text-sm font-black text-[#1F2937] group-hover:text-[#F59E0B] transition-all truncate">
                          {post.title}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-1 truncate uppercase tracking-tighter">
                          {post.excerpt}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-[#1F2937]/75">
                  <Sunset className="w-10 h-10 mx-auto text-slate-300 mb-3" />
                  <p className="text-xs uppercase tracking-widest font-black">No reports found matching "{searchQuery}"</p>
                  <p className="text-xs text-slate-400 mt-1">Try searching another destination or category choice.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
