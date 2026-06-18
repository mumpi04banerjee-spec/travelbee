import React, { useState, useEffect } from 'react';
import { Post, SiteSettings, ThemePreset, FontPreset, Comment, Subscriber, ContactMessage } from '../types';
import { THEME_PRESETS, FONT_PRESETS } from '../data/defaultPosts';
import { getPosts, savePosts, getSettings, saveSettings, getSubscribers, getMessages } from '../utils/store';
import { BarChart3, Plus, Edit3, Trash2, Sliders, Globe, MessageSquare, List, Users, Check, Trash, Sparkles, RefreshCw, Star, ArrowUpRight, Lock, Unlock, Key, ShieldCheck, LogOut } from 'lucide-react';

interface Props {
  settings: SiteSettings;
  onUpdateSettings: (settings: SiteSettings) => void;
  posts: Post[];
  onUpdatePosts: (posts: Post[]) => void;
}

export default function AdminDashboard({ settings, onUpdateSettings, posts, onUpdatePosts }: Props) {
  const [activeMenu, setActiveMenu] = useState<'analytics' | 'posts' | 'customizer' | 'messages'>('analytics');
  
  // Security Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('travelbee_admin_authenticated') === 'true';
  });
  const [storedPasscode, setStoredPasscode] = useState<string>(() => {
    return localStorage.getItem('travelbee_admin_passcode') || '';
  });
  
  // Setup fields
  const [setupPasscode, setSetupPasscode] = useState('');
  const [setupConfirm, setSetupConfirm] = useState('');
  // Login fields
  const [enteredPasscode, setEnteredPasscode] = useState('');
  const [authFeedback, setAuthFeedback] = useState({ text: '', type: 'error' as 'error' | 'success' });

  const handleSetPasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!setupPasscode || !setupConfirm) {
      setAuthFeedback({ text: 'PLEASE COMPLETE ALL FIELDS.', type: 'error' });
      return;
    }
    if (setupPasscode.length < 4) {
      setAuthFeedback({ text: 'PASSCODE MUST BE AT LEAST 4 CHARACTERS.', type: 'error' });
      return;
    }
    if (setupPasscode !== setupConfirm) {
      setAuthFeedback({ text: 'PASSCODES DO NOT MATCH.', type: 'error' });
      return;
    }
    
    localStorage.setItem('travelbee_admin_passcode', setupPasscode);
    sessionStorage.setItem('travelbee_admin_authenticated', 'true');
    setStoredPasscode(setupPasscode);
    setIsAuthenticated(true);
    setAuthFeedback({ text: 'PASSCODE INITIALIZED! SECURITY PORTAL SECURED.', type: 'success' });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enteredPasscode) {
      setAuthFeedback({ text: 'ENTER YOUR PRIVATE DISPATCH KEY.', type: 'error' });
      return;
    }
    if (enteredPasscode === storedPasscode) {
      sessionStorage.setItem('travelbee_admin_authenticated', 'true');
      setIsAuthenticated(true);
      setAuthFeedback({ text: '', type: 'success' });
    } else {
      setAuthFeedback({ text: 'ACCESS DENIED. INVALID DECRYPTION PASSCODE.', type: 'error' });
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('travelbee_admin_authenticated');
    setIsAuthenticated(false);
    setEnteredPasscode('');
    setAuthFeedback({ text: 'SESSION DECOUPLED safely.', type: 'success' });
  };

  // CRUD states
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form Fields
  const [fTitle, setFTitle] = useState('');
  const [fSlug, setFSlug] = useState('');
  const [fExcerpt, setFExcerpt] = useState('');
  const [fContent, setFContent] = useState('');
  const [fCategory, setFCategory] = useState('Mountains');
  const [fTags, setFTags] = useState('');
  const [fImage, setFImage] = useState('');
  const [fAuthorName, setFAuthorName] = useState('Elena Rostova');
  const [fAuthorAvatar, setFAuthorAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80');
  const [fAuthorBio, setFAuthorBio] = useState('Elena is an alpine explorer and photographer.');
  const [fAuthorRole, setFAuthorRole] = useState('Senior Dispatcher');
  const [fSeoTitle, setFSeoTitle] = useState('');
  const [fSeoDescription, setFSeoDescription] = useState('');
  const [fSeoKeywords, setFSeoKeywords] = useState('');
  const [fFeatured, setFFeatured] = useState(false);
  
  // Setting form fields
  const [sTitle, setSTitle] = useState(settings.siteTitle);
  const [sTagline, setSTagline] = useState(settings.siteTagline);
  const [sCopyright, setSCopyright] = useState(settings.footerCopyright);
  const [sLogo, setSLogo] = useState(settings.logoUrl);
  const [sHero, setSHero] = useState(settings.defaultHeroBanner);
  const [sTheme, setSTheme] = useState(settings.themeId);
  const [sFont, setSFont] = useState(settings.fontId);

  // Messages and subscribers
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    setMessages(getMessages());
    setSubscribers(getSubscribers());
  }, []);

  const activeTheme = THEME_PRESETS[settings.themeId] || THEME_PRESETS['sunset-glow'];

  // Fill forms when editing
  const startEdit = (post: Post) => {
    setEditingPost(post);
    setIsCreating(false);
    setFTitle(post.title);
    setFSlug(post.slug);
    setFExcerpt(post.excerpt);
    setFContent(post.content);
    setFCategory(post.category);
    setFTags(post.tags.join(', '));
    setFImage(post.featuredImage);
    setFFeatured(post.featured || false);
    setFAuthorName(post.author.name);
    setFAuthorAvatar(post.author.avatar);
    setFAuthorBio(post.author.bio);
    setFAuthorRole(post.author.role);
    setFSeoTitle(post.seoTitle);
    setFSeoDescription(post.seoDescription);
    setFSeoKeywords(post.seoKeywords);
    
    // Smooth scroll to editor
    setTimeout(() => {
      document.getElementById('post-editor-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const startNewPost = () => {
    setIsCreating(true);
    setEditingPost(null);
    setFTitle('');
    setFSlug('');
    setFExcerpt('');
    setFContent('');
    setFCategory('Mountains');
    setFTags('');
    setFImage('https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1200&q=80');
    setFFeatured(false);
    setFAuthorName('Elena Rostova');
    setFAuthorAvatar('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80');
    setFAuthorBio('Elena is a photojournalist and nomadic mountain hiker.');
    setFAuthorRole('Lead Dispatcher');
    setFSeoTitle('');
    setFSeoDescription('');
    setFSeoKeywords('');

    setTimeout(() => {
      document.getElementById('post-editor-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fTitle || !fExcerpt || !fContent || !fImage) return;

    // Generate slug from title if left empty
    const finalSlug = fSlug.trim() !== '' 
      ? fSlug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
      : fTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const finalSeoTitle = fSeoTitle.trim() !== '' ? fSeoTitle : `${fTitle} | Travel Bee`;
    const finalSeoDesc = fSeoDescription.trim() !== '' ? fSeoDescription : fExcerpt;

    let updatedPosts: Post[] = [];

    if (editingPost) {
      // Edit post
      updatedPosts = posts.map(p => p.id === editingPost.id ? {
        ...p,
        title: fTitle,
        slug: finalSlug,
        excerpt: fExcerpt,
        content: fContent,
        category: fCategory,
        tags: fTags.split(',').map(t => t.trim()).filter(Boolean),
        featuredImage: fImage,
        featured: fFeatured,
        author: {
          name: fAuthorName,
          avatar: fAuthorAvatar,
          bio: fAuthorBio,
          role: fAuthorRole,
        },
        seoTitle: finalSeoTitle,
        seoDescription: finalSeoDesc,
        seoKeywords: fSeoKeywords,
      } : p);
    } else {
      // Create new
      const newPost: Post = {
        id: `post-${Date.now()}`,
        title: fTitle,
        slug: finalSlug,
        excerpt: fExcerpt,
        content: fContent,
        category: fCategory,
        tags: fTags.split(',').map(t => t.trim()).filter(Boolean),
        featuredImage: fImage,
        featured: fFeatured,
        createdAt: new Date().toISOString(),
        reads: 0,
        views: 0,
        author: {
          name: fAuthorName,
          avatar: fAuthorAvatar,
          bio: fAuthorBio,
          role: fAuthorRole,
        },
        seoTitle: finalSeoTitle,
        seoDescription: finalSeoDesc,
        seoKeywords: fSeoKeywords,
      };
      
      updatedPosts = [newPost, ...posts];
    }

    // Toggle featured unique enforcement
    if (fFeatured) {
      const activeId = editingPost ? editingPost.id : updatedPosts[0].id;
      updatedPosts = updatedPosts.map(p => p.id === activeId ? p : { ...p, featured: false });
    }

    onUpdatePosts(updatedPosts);
    setEditingPost(null);
    setIsCreating(false);
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 3050);
  };

  const handleDeletePost = (id: string) => {
    const updated = posts.filter(p => p.id !== id);
    onUpdatePosts(updated);
    setDeleteConfirmId(null);
  };

  const handleUpdateSiteSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedSettings: SiteSettings = {
      siteTitle: sTitle,
      siteTagline: sTagline,
      footerCopyright: sCopyright,
      logoUrl: sLogo,
      defaultHeroBanner: sHero,
      themeId: sTheme as any,
      fontId: sFont as any,
    };
    onUpdateSettings(updatedSettings);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  // Helper quick images picker
  const presetBannerImages = [
    { name: 'Mountain Peak', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Thai Islands', url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Camp Van', url: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=80' },
  ];

  const totalViews = posts.reduce((acc, p) => acc + p.views, 0);
  const totalReads = posts.reduce((acc, p) => acc + p.reads, 0);

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white border border-[#E5E7EB] rounded-none shadow-none text-left font-sans select-none w-full">
        {storedPasscode === '' ? (
          /* SETUP STATE */
          <form onSubmit={handleSetPasscode} className="space-y-6">
            <div className="flex flex-col items-center text-center gap-3 border-b border-[#E5E7EB] pb-5">
              <div className="w-12 h-12 bg-[#FCFAF5] border border-[#E5E7EB] flex items-center justify-center text-[#F59E0B] shrink-0">
                <ShieldCheck className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h2 className="text-sm font-black text-[#1F2937] uppercase tracking-widest">
                  Initialize Admin Portal
                </h2>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1 leading-relaxed">
                  Setup your private passcode to seal the Basecamp and prevent external access.
                </p>
              </div>
            </div>

            {authFeedback.text && (
              <div className={`p-3 text-[10px] uppercase font-black tracking-wider text-center ${
                authFeedback.type === 'error' ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              }`}>
                {authFeedback.text}
              </div>
            )}

            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  New Private Master Passcode (Minimum 4 digits/chars)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-[#F59E0B]">
                    <Key className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={setupPasscode}
                    onChange={(e) => setSetupPasscode(e.target.value)}
                    className="w-full bg-[#FCFAF5] border border-[#E5E7EB] rounded-none pl-9 pr-3.5 py-2.5 outline-none focus:border-[#F59E0B] text-xs font-bold font-mono tracking-widest"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  Confirm Master Passcode
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-[#F59E0B]">
                    <Lock className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={setupConfirm}
                    onChange={(e) => setSetupConfirm(e.target.value)}
                    className="w-full bg-[#FCFAF5] border border-[#E5E7EB] rounded-none pl-9 pr-3.5 py-2.5 outline-none focus:border-[#F59E0B] text-xs font-bold font-mono tracking-widest"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#1F2937] hover:bg-[#F59E0B] text-white transition-all font-black text-[10px] tracking-widest uppercase cursor-pointer flex items-center justify-center gap-2"
            >
              <Lock className="w-3.5 h-3.5" />
              Seal Swarm Control Portal
            </button>
          </form>
        ) : (
          /* LOGIN STATE */
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="flex flex-col items-center text-center gap-3 border-b border-[#E5E7EB] pb-5">
              <div className="w-12 h-12 bg-[#FCFAF5] border border-[#E5E7EB] flex items-center justify-center text-[#F59E0B] shrink-0">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-sm font-black text-[#1F2937] uppercase tracking-widest">
                  Authentication Required
                </h2>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1 leading-relaxed">
                  Security Lock engaged. Access limited to administrative keepers.
                </p>
              </div>
            </div>

            {authFeedback.text && (
              <div className="p-3 text-[10px] uppercase font-black tracking-wider text-center bg-rose-50 text-rose-700 border border-rose-200">
                {authFeedback.text}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                Administrative Passcode
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-[#F59E0B]">
                  <Key className="w-3.5 h-3.5" />
                </span>
                <input
                  type="password"
                  required
                  autoFocus
                  placeholder="••••••••"
                  value={enteredPasscode}
                  onChange={(e) => setEnteredPasscode(e.target.value)}
                  className="w-full bg-[#FCFAF5] border border-[#E5E7EB] rounded-none pl-9 pr-3.5 py-2.5 outline-none focus:border-[#F59E0B] text-xs font-bold font-mono tracking-widest"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#1F2937] hover:bg-[#F59E0B] text-white transition-all font-black text-[10px] tracking-widest uppercase cursor-pointer flex items-center justify-center gap-2"
            >
              <Unlock className="w-3.5 h-3.5" />
              Unlock Portal Access
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col items-start font-sans">
      
      {/* Header Row */}
      <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-5 border-b border-slate-200 text-left select-none bg-slate-100 rounded-2xl p-6 shadow-sm">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2 heading-font uppercase">
            <span className="text-amber-500 animate-spin transition-all inline-block">⚙</span> Swarm Control Portal
          </h1>
          <p className="text-xs text-slate-500 mt-1 body-font">
            Manage dispatches, dynamic customization themes, custom font imports and incoming traveler reviews.
          </p>
        </div>
        
        {/* Navigation Sidebar switches */}
        <div className="flex flex-wrap gap-1 bg-white/70 backdrop-blur border border-slate-200 p-1.5 rounded-xl text-xs md:text-sm shadow-sm">
          <button
            id="admin-menu-analytics"
            onClick={() => setActiveMenu('analytics')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-bold transition-all ${
              activeMenu === 'analytics' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/50'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Analytics
          </button>
          <button
            id="admin-menu-posts"
            onClick={() => setActiveMenu('posts')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-bold transition-all ${
              activeMenu === 'posts' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/50'
            }`}
          >
            <List className="w-4 h-4" />
            Dispatches ({posts.length})
          </button>
          <button
            id="admin-menu-customizer"
            onClick={() => setActiveMenu('customizer')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-bold transition-all ${
              activeMenu === 'customizer' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/50'
            }`}
          >
            <Sliders className="w-4 h-4" />
            Theme Engine
          </button>
          <button
            id="admin-menu-messages"
            onClick={() => setActiveMenu('messages')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-bold transition-all ${
              activeMenu === 'messages' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-w60 hover:bg-slate-200/50'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Letters ({messages.length})
          </button>
          
          <button
            id="admin-menu-logout"
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg font-bold transition-all text-rose-655 hover:bg-rose-50 hover:text-rose-700 cursor-pointer text-xs"
            title="Lock Portal Session"
          >
            <LogOut className="w-4 h-4" />
            Lock Portal
          </button>
        </div>
      </div>

      {/* Main workspace container */}
      <div className="w-full">
        
        {/* ANALYTICS SECTION */}
        {activeMenu === 'analytics' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Stat Counters box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 select-none">
              
              <div className="bg-white rounded-2xl border border-slate-200/70 p-6 flex flex-col justify-between text-left shadow-sm">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">Total Impressions</span>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight leading-none heading-font">{totalViews}</h3>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-bold mt-2.5">
                    <span>↑ 18.2% vs last week</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/70 p-6 flex flex-col justify-between text-left shadow-sm">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">Post Completions</span>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight leading-none heading-font">{totalReads}</h3>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-bold mt-2.5">
                    <span>↑ 12.4% complete rate</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/70 p-6 flex flex-col justify-between text-left shadow-sm">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">Hive Subscribers</span>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight leading-none heading-font">{subscribers.length + 184}</h3>
                  <div className="flex items-center gap-1 text-[10px] text-amber-600 font-bold mt-2.5">
                    <span>🐝 Dynamic Mail swarm</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/70 p-6 flex flex-col justify-between text-left shadow-sm bg-gradient-to-r from-amber-500 to-amber-600 text-amber-950">
                <span className="text-[10px] font-black uppercase tracking-widest block mb-4 text-amber-900">Health Index</span>
                <div>
                  <h3 className="text-3xl font-black tracking-tight leading-none heading-font">Stable</h3>
                  <div className="flex items-center gap-1 text-[10px] text-amber-900 font-bold mt-2.5">
                    <span>✓ Self-contained status</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Popular categories graphs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
              
              <div className="lg:col-span-8 bg-white border border-slate-200/75 rounded-2xl p-6 shadow-sm">
                <h3 className="font-extrabold text-slate-800 text-lg mb-4 flex items-center gap-1.5"><Star className="w-5 h-5 text-amber-500" /> Dispatch Performance Ledger</h3>
                <div className="space-y-4">
                  {posts.map(post => {
                    const ratio = Math.max(10, Math.min(100, (post.views / (totalViews || 1)) * 100));
                    return (
                      <div key={post.id} className="space-y-1.5 text-xs">
                        <div className="flex justify-between font-bold text-slate-700">
                          <span className="truncate max-w-[280px]">{post.title}</span>
                          <span>{post.views} views ({Math.round(ratio)}%)</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2">
                          <div className="bg-amber-500 rounded-full h-2 transition-all duration-500" style={{ width: `${ratio}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Inbound subscribers overview */}
              <div className="lg:col-span-4 bg-white border border-slate-200/75 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-850 text-base mb-3 flex items-center gap-1.5"><Users className="w-4 h-4 text-amber-500" /> Slid on Subscriber list</h3>
                  <p className="text-xs text-slate-450 leading-relaxed mb-4 font-normal">Explorers registered in our sitemap newsletter files:</p>
                  
                  <div className="space-y-2.5 max-h-[220px] overflow-y-auto">
                    {subscribers.map((sub, i) => (
                      <div key={sub.id || i} className="flex justify-between items-center text-xs p-2.5 rounded-lg bg-slate-50 border border-slate-100 font-mono">
                        <span className="truncate font-semibold text-slate-705">{sub.email}</span>
                        <span className="text-[10px] text-slate-400">{new Date(sub.createdAt).toLocaleDateString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* POSTS LIST & CRUD DISPATCHES */}
        {activeMenu === 'posts' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* Table & controls row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
              <h3 className="text-lg font-black text-slate-800 tracking-tight uppercase heading-font">
                Active Expedition Records ({posts.length})
              </h3>
              
              <button
                id="create-new-dispatch-btn"
                onClick={startNewPost}
                className="px-4.5 py-2.5 bg-amber-500 text-amber-950 font-bold hover:bg-amber-600 rounded-xl transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer text-xs"
              >
                <Plus className="w-4 h-4" />
                DRAFT FRESH DISPATCH
              </button>
            </div>

            {/* Editing/Creating Form Container anchored */}
            <div id="post-editor-anchor" className="h-1" />
            
            {(isCreating || editingPost) && (
              <form onSubmit={handleSavePost} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-lg text-left space-y-5 animate-in slide-in-from-top-4 duration-300">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3.5 flex-wrap gap-2">
                  <div>
                    <h3 className="text-base font-black text-slate-900 heading-font uppercase">
                      {editingPost ? `EDITING DISPATCH: "${editingPost.title.slice(0, 30)}..."` : 'COMPOSE BRAND NEUTRAL DISPATCH'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 body-font">Ensure precise descriptions, high-quality images and clear formatting.</p>
                  </div>
                  <button
                    id="cancel-compose-btn"
                    type="button"
                    onClick={() => { setEditingPost(null); setIsCreating(false); }}
                    className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs rounded-lg transition-all font-semibold cursor-pointer"
                  >
                    Discard Changes
                  </button>
                </div>

                {/* Grid Inputs row */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 text-sm">
                  
                  {/* Left (Col span 7) */}
                  <div className="md:col-span-8 flex flex-col gap-4">
                    
                    <div className="flex flex-col gap-1">
                      <label htmlFor="f_title" className="text-xs font-bold text-slate-500 uppercase tracking-wide">Dispatch Title *</label>
                      <input
                        id="f_title"
                        type="text"
                        required
                        placeholder="e.g. Hiking the Dusty Alleys of Rajasthan"
                        value={fTitle}
                        onChange={(e) => setFTitle(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 text-slate-800 font-semibold"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="flex flex-col gap-1">
                        <label htmlFor="f_slug" className="text-xs font-bold text-slate-500 uppercase tracking-wide">Path Slug (Optional)</label>
                        <input
                          id="f_slug"
                          type="text"
                          placeholder="e.g. hiking-dusty-alleys-rajasthan"
                          value={fSlug}
                          onChange={(e) => setFSlug(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 text-xs font-mono"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label htmlFor="f_category" className="text-xs font-bold text-slate-500 uppercase tracking-wide">Filter Category *</label>
                        <select
                          id="f_category"
                          value={fCategory}
                          onChange={(e) => setFCategory(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 text-xs font-bold uppercase text-slate-700 select-all"
                        >
                          <option value="Mountains">Mountains</option>
                          <option value="Beach">Beach</option>
                          <option value="Food">Food</option>
                          <option value="Budget Travel">Budget Travel</option>
                        </select>
                      </div>

                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="f_image" className="text-xs font-bold text-slate-500 uppercase tracking-wide">Featured Image (Unsplash URL) *</label>
                      <input
                        id="f_image"
                        type="url"
                        required
                        placeholder="https://images.unsplash.com/photo-..."
                        value={fImage}
                        onChange={(e) => setFImage(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 text-xs text-blue-750 font-mono"
                      />
                      <div className="flex flex-wrap gap-1.5 mt-1 text-[10px] items-center">
                        <span className="text-slate-400">Or use Unsplash quick shortcut:</span>
                        {presetBannerImages.map((pB, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setFImage(pB.url)}
                            className="text-[9px] px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-650 rounded border border-slate-150 transition-colors font-medium cursor-pointer"
                          >
                            #{pB.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="f_excerpt" className="text-xs font-bold text-slate-500 uppercase tracking-wide">Dispatch Excerpt (Summary) *</label>
                      <textarea
                        id="f_excerpt"
                        rows={2}
                        required
                        placeholder="A short, catchy summary that fits into feed cards..."
                        value={fExcerpt}
                        onChange={(e) => setFExcerpt(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 text-xs leading-5"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between items-center mb-1">
                        <label htmlFor="f_content" className="text-xs font-bold text-slate-500 uppercase tracking-wide">Dispatch Content (Supports Markdown headers & lists) *</label>
                        <span className="text-[10px] text-slate-400 font-mono">Use '## Heading' for section titles</span>
                      </div>
                      <textarea
                        id="f_content"
                        rows={11}
                        required
                        placeholder="Describe the adventure, ferry routes, guesthouses, and tips here..."
                        value={fContent}
                        onChange={(e) => setFContent(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 font-mono text-xs leading-relaxed"
                      />
                    </div>

                  </div>

                  {/* Right (Col span 4) Author & SEO Metadata */}
                  <div className="md:col-span-4 flex flex-col gap-5 bg-slate-50 p-5 rounded-2xl border border-slate-200/50">
                    
                    {/* Featured Dispatch Switch */}
                    <div className="flex items-center justify-between p-3 bg-white border border-slate-200/90 rounded-xl">
                      <div>
                        <span className="text-xs font-black uppercase text-slate-700 block select-none">Feature dispatch?</span>
                        <span className="text-[10px] text-slate-400 leading-tight block">Highlights post on home slider</span>
                      </div>
                      <input
                        id="f_featured"
                        type="checkbox"
                        checked={fFeatured}
                        onChange={(e) => setFFeatured(e.target.checked)}
                        className="w-4.5 h-4.5 text-amber-500 border-slate-300 rounded focus:ring-amber-400"
                      />
                    </div>

                    {/* Author sub card */}
                    <div className="space-y-3.5">
                      <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider border-b border-slate-200 pb-1 flex items-center gap-1">
                        ✍ Author Ledger
                      </h4>
                      
                      <div className="flex flex-col gap-1">
                        <label htmlFor="f_auth_name" className="text-[10px] font-bold text-slate-400 uppercase">Author Name</label>
                        <input
                          id="f_auth_name"
                          type="text"
                          required
                          value={fAuthorName}
                          onChange={(e) => setFAuthorName(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label htmlFor="f_auth_role" className="text-[10px] font-bold text-slate-400 uppercase">Author Role</label>
                        <input
                          id="f_auth_role"
                          type="text"
                          required
                          value={fAuthorRole}
                          onChange={(e) => setFAuthorRole(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label htmlFor="f_auth_avatar" className="text-[10px] font-bold text-slate-400 uppercase">Avatar URL</label>
                        <input
                          id="f_auth_avatar"
                          type="url"
                          required
                          value={fAuthorAvatar}
                          onChange={(e) => setFAuthorAvatar(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 font-mono text-[10px] text-slate-500 outline-none"
                        />
                      </div>
                    </div>

                    {/* SEO Metadata cards */}
                    <div className="space-y-3.5 pr-1">
                      <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider border-b border-slate-200 pb-1 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-amber-500" /> Search Engine Optimizing (SEO)
                      </h4>

                      <div className="flex flex-col gap-1">
                        <label htmlFor="f_tags" className="text-[10px] font-bold text-slate-400 uppercase">Tags (Comma-divided)</label>
                        <input
                          id="f_tags"
                          type="text"
                          placeholder="Andes, Hiking, Cusco"
                          value={fTags}
                          onChange={(e) => setFTags(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none font-bold"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label htmlFor="f_seo_title" className="text-[10px] font-bold text-slate-400 uppercase">Custom Google Title</label>
                        <input
                          id="f_seo_title"
                          type="text"
                          placeholder="Hiking Ausangate Cusco Trail Guide | Travel Bee"
                          value={fSeoTitle}
                          onChange={(e) => setFSeoTitle(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label htmlFor="f_seo_desc" className="text-[10px] font-bold text-slate-400 uppercase">Google Snippet Description</label>
                        <textarea
                          id="f_seo_desc"
                          rows={2}
                          placeholder="Acclimatize in Cusco first, get packing lists, and experience glacier lakes..."
                          value={fSeoDescription}
                          onChange={(e) => setFSeoDescription(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none leading-normal"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label htmlFor="f_seo_keys" className="text-[10px] font-bold text-slate-400 uppercase">Meta Keyword Index</label>
                        <input
                          id="f_seo_keys"
                          type="text"
                          placeholder="ausangate trek, cusco hiking guides"
                          value={fSeoKeywords}
                          onChange={(e) => setFSeoKeywords(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none font-mono"
                        />
                      </div>
                    </div>

                  </div>

                </div>

                {/* Confirm CTA */}
                <div className="flex justify-end gap-3.5 border-t border-slate-100 pt-5">
                  <button
                    id="discard-compose-btn-footer"
                    type="button"
                    onClick={() => { setEditingPost(null); setIsCreating(false); }}
                    className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-650 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Discard Draft
                  </button>
                  <button
                    id="save-dispatch-submit-btn"
                    type="submit"
                    className={`px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer`}
                  >
                    <Check className="w-4 h-4 text-amber-400" />
                    SAVE DISPATCH RECORD
                  </button>
                </div>
              </form>
            )}

            {/* Success notifications */}
            {submitSuccess && (
              <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-250 text-left font-bold text-xs select-none animate-bounce">
                ✓ Expedition dispatches ledger updated successfully! Your Changes are saved to localStorage.
              </div>
            )}

            {/* Main dispatches list table */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-500 uppercase font-mono text-[10px] select-none">
                      <th className="py-4 px-5">Dispatch Title</th>
                      <th className="py-4 px-4">Category</th>
                      <th className="py-4 px-4 text-center">Reads</th>
                      <th className="py-4 px-4 text-center">Featured?</th>
                      <th className="py-4 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150">
                    {posts.map((post) => (
                      <tr key={post.id} className="hover:bg-amber-50/20 text-slate-700">
                        <td className="py-4 px-5 max-w-[280px]">
                          <div className="font-extrabold text-slate-905">{post.title}</div>
                          <span className="text-[10px] text-slate-400 font-mono italic">
                            /post/{post.slug}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${activeTheme.accentBg} ${activeTheme.accentText} select-none`}>
                            {post.category}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-mono text-center">
                          {post.views} hits
                        </td>
                        <td className="py-4 px-4 text-center">
                          {post.featured ? (
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-yellow-100 text-yellow-850 rounded-md font-extrabold text-[10px] uppercase select-none">
                              ★ Spotlight
                            </span>
                          ) : (
                            <span className="text-slate-300 select-none">-</span>
                          )}
                        </td>
                        <td className="py-4 px-5 text-right">
                          <div className="flex gap-2.5 justify-end">
                            <button
                              id={`edit-btn-${post.id}`}
                              onClick={() => startEdit(post)}
                              className="p-2 text-slate-500 hover:text-amber-850 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                              title="Edit post"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              id={`delete-btn-${post.id}`}
                              onClick={() => setDeleteConfirmId(post.id)}
                              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              title="Delete dispatch"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Safe Deletion confirmation Dialog */}
            {deleteConfirmId && (
              <div id="delete-confirmation-overlay" className="fixed inset-0 bg-slate-950/65 z-50 backdrop-blur-xs flex justify-center items-center px-4 select-none">
                <div className="bg-white rounded-2xl w-full max-w-md p-6 border border-slate-100 shadow-2xl text-left animate-in zoom-in-95 duration-200">
                  <h3 className="text-lg font-black text-rose-650 heading-font uppercase flex items-center gap-1.5">
                    ⚠ Safe Deletion Guard
                  </h3>
                  <p className="text-sm text-slate-600 mt-2.5 body-font leading-relaxed">
                    Are you absolutely sure you want to delete this traveler dispatch from your records? This operation is persistent under active local state.
                  </p>
                  
                  <div className="flex justify-end gap-3.5 mt-6 border-t border-slate-100 pt-4">
                    <button
                      id="cancel-delete-btn"
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-605 text-xs font-bold rounded-lg transition-all cursor-pointer"
                    >
                      No, Keep Dispatch
                    </button>
                    <button
                      id="confirm-delete-btn"
                      onClick={() => handleDeletePost(deleteConfirmId)}
                      className="px-4.5 py-2 bg-rose-605 text-white hover:bg-rose-701 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash className="w-3.5 h-3.5" />
                      Yes, Delete Record
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* CUSTOMIZER & LIVE THEME SETTING ENGINE */}
        {activeMenu === 'customizer' && (
          <form onSubmit={handleUpdateSiteSettings} className="bg-white rounded-2xl border border-slate-200/75 p-6 sm:p-8 shadow-sm text-left gap-6 grid grid-cols-1 lg:grid-cols-12 animate-in fade-in duration-300">
            
            {/* Left Col settings (Col span 7) */}
            <div className="lg:col-span-8 flex flex-col gap-5">
              <h3 className="text-base font-black text-slate-800 tracking-tight uppercase heading-font border-b border-slate-101 pb-2">
                Brand Customizing Setup Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="s_title" className="text-xs font-bold text-slate-500 uppercase">Site Brand Title</label>
                  <input
                    id="s_title"
                    type="text"
                    required
                    value={sTitle}
                    onChange={(e) => setSTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 font-extrabold"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="s_logo" className="text-xs font-bold text-slate-500 uppercase">Logo Unicode character</label>
                  <input
                    id="s_logo"
                    type="text"
                    required
                    value={sLogo}
                    onChange={(e) => setSLogo(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 text-center font-mono text-xl"
                  />
                </div>

              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="s_tagline" className="text-xs font-bold text-slate-500 uppercase">Global Brand Tagline</label>
                <textarea
                  id="s_tagline"
                  rows={2}
                  required
                  value={sTagline}
                  onChange={(e) => setSTagline(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 text-sm leading-relaxed"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="s_copyright" className="text-xs font-bold text-slate-500 uppercase">Footer Copyright License line</label>
                <input
                  id="s_copyright"
                  type="text"
                  required
                  value={sCopyright}
                  onChange={(e) => setSCopyright(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 text-xs"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="s_hero" className="text-xs font-bold text-slate-500 uppercase">Default Hero Backdrop (Unsplash Image URL)</label>
                <input
                  id="s_hero"
                  type="url"
                  required
                  value={sHero}
                  onChange={(e) => setSHero(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-amber-500 text-xs font-mono"
                />
                <div className="flex flex-wrap gap-1.5 items-center mt-1">
                  <span className="text-[10px] text-slate-400 font-medium">Or quick pick scenery banner:</span>
                  {presetBannerImages.map((pB, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSHero(pB.url)}
                      className="text-[9px] font-bold px-2 py-0.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-650 rounded cursor-pointer"
                    >
                      {pB.name}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Side Theme presets and details (Col span 4) */}
            <div className="lg:col-span-4 flex flex-col gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-250/45 h-full">
              
              {/* Presets picker list */}
              <div className="space-y-4">
                <h4 className="text-xs font-black text-slate-700 uppercase tracking-widest border-b border-slate-200 pb-1 flex items-center gap-1">
                  💡 Swarm Theme presets
                </h4>

                <div className="flex flex-col gap-3 text-xs">
                  {Object.values(THEME_PRESETS).map(th => (
                    <button
                      id={`theme-select-${th.id}`}
                      key={th.id}
                      type="button"
                      onClick={() => setSTheme(th.id)}
                      className={`p-3 rounded-xl border flex items-center justify-between text-left transition-all ${
                        sTheme === th.id
                          ? 'border-amber-500 bg-white shadow-sm font-bold text-amber-950'
                          : 'border-slate-205 bg-white hover:bg-slate-101 hover:border-slate-300'
                      } cursor-pointer`}
                    >
                      <div>
                        <span className="block font-semibold text-slate-800">{th.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{th.id}.css</span>
                      </div>
                      <span className={`w-3.5 h-3.5 rounded-full ${th.accentBg} shrink-0 border border-white`}></span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Fonts Selection Engine */}
              <div className="space-y-4 pr-1">
                <h4 className="text-xs font-black text-slate-700 uppercase tracking-widest border-b border-slate-200 pb-1 flex items-center gap-1.5">
                  🗚 Live Font Pairings
                </h4>

                <div className="flex flex-col gap-3 text-xs">
                  {Object.values(FONT_PRESETS).map(fn => (
                    <button
                      id={`font-select-${fn.id}`}
                      key={fn.id}
                      type="button"
                      onClick={() => setSFont(fn.id)}
                      className={`p-3 rounded-xl border flex items-center justify-between text-left transition-all ${
                        sFont === fn.id
                          ? 'border-amber-500 bg-white shadow-sm font-bold text-amber-950'
                          : 'border-slate-205 bg-white hover:bg-slate-101 hover:border-slate-300'
                      } cursor-pointer`}
                    >
                      <div>
                        <span className="block font-semibold text-slate-850">{fn.name}</span>
                        <span className="text-[9px] text-slate-400 font-mono italic block mt-0.5 mt-0.5 max-w-[190px] truncate">{fn.headingFont}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit trigger button wrapper */}
              <div className="pt-2 md:pt-4 border-t border-slate-200 mt-auto select-none">
                <button
                  id="save-live-customizer-settings-btn"
                  type="submit"
                  className={`w-full py-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2`}
                >
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                  Apply Theme Config
                </button>
                {settingsSaved && (
                  <p className="text-[11px] text-emerald-600 font-bold text-center mt-2 animate-bounce">
                    ✓ Global site configuration saved dynamically.
                  </p>
                )}
              </div>

            </div>

          </form>
        )}

        {/* MESSAGES FROM CONTACT SITES */}
        {activeMenu === 'messages' && (
          <div className="space-y-6 animate-in fade-in duration-300 text-left">
            <h3 className="text-lg font-black text-slate-800 tracking-tight uppercase heading-font select-none">
              Inbound Swarm Letters & Trail Blockers ({messages.length})
            </h3>

            <div className="flex flex-col gap-4">
              {messages.length > 0 ? (
                messages.map((msg) => (
                  <div key={msg.id} className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-sm text-left">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3 border-b border-slate-100 pb-2.5">
                      <div>
                        <span className="text-[10px] font-bold text-amber-600 uppercase font-mono tracking-wider block">ID: {msg.id}</span>
                        <h4 className="font-extrabold text-slate-800 text-sm mt-0.5">Subject: {msg.subject}</h4>
                      </div>
                      <span className="text-xs text-slate-400 font-mono">
                        {new Date(msg.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed font-sans mt-2 whitespace-pre-wrap">
                      "{msg.message}"
                    </p>

                    <div className="flex items-center gap-3.5 mt-4 pt-3.5 border-t border-slate-100 text-xs">
                      <div>
                        <span className="text-slate-400">Sender: </span>
                        <strong className="text-slate-700 font-bold">{msg.name}</strong>
                      </div>
                      <span className="text-slate-300 select-none">|</span>
                      <div>
                        <span className="text-slate-400">Email: </span>
                        <a href={`mailto:${msg.email}`} className="text-amber-800 font-bold hover:underline font-mono">{msg.email}</a>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div id="no-messages-alert" className="py-16 text-center text-slate-400 bg-white border border-dashed border-slate-200 rounded-2xl select-none">
                  <p className="text-sm body-font">No swarm letters logged in our inbox file yet.</p>
                  <p className="text-xs text-slate-400 mt-1">Send a message from the contact form page to view it here.</p>
                </div>
              )}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
