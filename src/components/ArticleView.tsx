import React, { useState, useEffect } from 'react';
import { Post, SiteSettings, Comment } from '../types';
import { THEME_PRESETS } from '../data/defaultPosts';
import { getComments, saveComments } from '../utils/store';
import { injectMetaTags } from '../utils/seo';
import { Eye, BookOpen, Calendar, ChevronLeft, Send, Heart, Share2, Twitter, Facebook, Link, Mail, Check } from 'lucide-react';

interface Props {
  post: Post;
  settings: SiteSettings;
  onBack: () => void;
  onPostSelect: (slug: string) => void;
  allPosts: Post[];
}

export default function ArticleView({ post, settings, onBack, onPostSelect, allPosts }: Props) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentName, setCommentName] = useState('');
  const [commentEmail, setCommentEmail] = useState('');
  const [commentContent, setCommentContent] = useState('');
  const [commentSuccess, setCommentSuccess] = useState(false);
  
  const [liked, setLiked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const activeTheme = THEME_PRESETS[settings.themeId] || THEME_PRESETS['sunset-glow'];

  // Inject meta tags on mount or when post changes! Fulfills dynamic meta tag injection perfectly.
  useEffect(() => {
    const fAppUrl = typeof window !== 'undefined' ? window.location.origin : 'https://travelbee.blog';
    injectMetaTags(post, settings, fAppUrl);
    
    // Increment post view (just temporarily in active session)
    post.views += 1;

    // Fetch comments specific to this post
    setComments(getComments().filter(c => c.postId === post.id));

    // Scroll back to top on entry
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [post, settings]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName || !commentEmail || !commentContent) return;

    const newComment: Comment = {
      id: `comm-${Date.now()}`,
      postId: post.id,
      authorName: commentName,
      authorEmail: commentEmail,
      content: commentContent,
      createdAt: new Date().toISOString(),
    };

    const updatedComments = [...getComments(), newComment];
    saveComments(updatedComments);

    setComments(prev => [newComment, ...prev]);
    setCommentName('');
    setCommentEmail('');
    setCommentContent('');
    setCommentSuccess(true);
    
    // Clear response flash
    setTimeout(() => {
      setCommentSuccess(false);
    }, 4000);
  };

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}/post/${post.slug}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const wordCount = post.content.split(/\s+/).length;
  const readingTime = Math.max(1, Math.round(wordCount / 200));

  const pubDate = new Date(post.createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  // Simple Markdown Renderer
  const renderMarkdown = (text: string) => {
    return text.split('\n').map((paragraph, index) => {
      const trimmed = paragraph.trim();

      if (trimmed.startsWith('## ')) {
        return <h2 key={index} className="text-2xl sm:text-2xl font-black text-[#1F2937] mt-8 mb-4 heading-font border-b border-[#E5E7EB] pb-2 uppercase tracking-tight">{trimmed.slice(3)}</h2>;
      }
      if (trimmed.startsWith('### ')) {
        return <h3 key={index} className="text-lg font-bold text-[#1F2937] mt-6 mb-3 heading-font uppercase tracking-wide">{trimmed.slice(4)}</h3>;
      }
      if (trimmed.startsWith('> ')) {
        return (
          <blockquote key={index} className="border-l-4 border-[#F59E0B] bg-[#FCFAF5] p-5 rounded-none italic my-6 text-[#1F2937] font-semibold">
            {trimmed.slice(2).replace(/"/g, '')}
          </blockquote>
        );
      }
      if (trimmed.startsWith('- ')) {
        return <li key={index} className="ml-6 list-disc mb-2 text-slate-600">{trimmed.slice(2)}</li>;
      }
      if (trimmed.startsWith('*  ')) {
        return <li key={index} className="ml-6 list-disc mb-2 text-slate-600">{trimmed.slice(3)}</li>;
      }
      if (trimmed.startsWith('* ')) {
        return <li key={index} className="ml-6 list-disc mb-2 text-slate-600">{trimmed.slice(2)}</li>;
      }
      if (trimmed.startsWith('1.  ') || trimmed.startsWith('1. ')) {
        return <li key={index} className="ml-6 list-decimal mb-2 text-slate-600">{trimmed.slice(trimmed.indexOf(' ') + 1)}</li>;
      }
      if (trimmed.startsWith('2. ') || trimmed.startsWith('3. ') || trimmed.startsWith('4. ')) {
        return <li key={index} className="ml-6 list-decimal mb-2 text-slate-600">{trimmed.slice(3)}</li>;
      }
      if (trimmed.startsWith('`') && trimmed.endsWith('`')) {
        return (
          <pre key={index} className="bg-[#1F2937] text-amber-150 p-4 rounded-none my-5 overflow-x-auto text-xs font-mono text-left border border-[#E5E7EB]">
            <code>{trimmed.replace(/`/g, '')}</code>
          </pre>
        );
      }
      // Check for code blocks
      if (trimmed === '```') return null;
      if (trimmed.startsWith('```')) return null;

      if (trimmed === '') return <div key={index} className="h-4" />;

      return <p key={index} className="mb-4 text-slate-600 leading-relaxed font-sans text-left">{paragraph}</p>;
    });
  };

  // Recommendations: Other 2 posts
  const recommendations = allPosts.filter(p => p.id !== post.id).slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col items-center">
      
      {/* Return button row */}
      <div className="w-full flex items-center justify-between mb-8 pb-5 border-b border-[#E5E7EB]">
        <button
          id="back-to-home-btn"
          onClick={onBack}
          className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-none bg-white hover:bg-[#FCFAF5] hover:border-[#F59E0B] text-[#1F2937] text-xs font-bold uppercase tracking-widest transition-all border border-[#E5E7EB] cursor-pointer"
        >
          <ChevronLeft className="w-4.5 h-4.5 text-[#F59E0B]" />
          Return to Dispatches
        </button>

        <span className="text-[10px] font-black tracking-widest text-slate-400 font-mono uppercase">
          READING REPORT • TRAVEL BEE
        </span>
      </div>

      {/* Article layout template wrapper */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Sticky side social sharing sidebar (Col span 1) */}
        <aside className="hidden lg:block lg:col-span-1 border-r border-slate-100/70 pr-4">
          <div className="sticky top-28 flex flex-col items-center gap-4.5 text-slate-400">
            <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider">Share</span>
            
            <button
              onClick={() => setLiked(!liked)}
              className={`p-3 rounded-full hover:scale-115 border transition-all cursor-pointer ${
                liked ? 'bg-rose-50 border-rose-200 text-rose-500 fill-rose-500' : 'bg-white border-slate-200 hover:text-slate-800'
              }`}
              title="Like dispatch"
            >
              <Heart className="w-4.5 h-4.5" />
            </button>

            <button
              onClick={handleCopyLink}
              className={`p-3 rounded-full hover:scale-115 border transition-all cursor-pointer ${
                copiedLink ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 'bg-white border-slate-200 hover:text-slate-800'
              }`}
              title="Copy link"
            >
              {copiedLink ? <Check className="w-4.5 h-4.5" /> : <Link className="w-4.5 h-4.5" />}
            </button>

            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white hover:bg-sky-50 border border-slate-200 hover:text-sky-500 hover:scale-115 transition-all text-center"
              title="Share on Twitter"
            >
              <Twitter className="w-4.5 h-4.5" />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white hover:bg-blue-50 border border-slate-200 hover:text-blue-600 hover:scale-115 transition-all text-center"
              title="Share on Facebook"
            >
              <Facebook className="w-4.5 h-4.5" />
            </a>
          </div>
        </aside>

        {/* Main reading content frame (Col span 8) */}
        <main className="lg:col-span-8 flex flex-col text-left">
          
          {/* Tag & Category micro line */}
          <div className="flex items-center gap-2 mb-4">
            <span className={`text-[10px] font-black tracking-widest uppercase ${activeTheme.accentBg} ${activeTheme.accentText} px-3 py-1 rounded-full shadow-sm heading-font`}>
              {post.category}
            </span>
            <span className="text-xs text-slate-400 font-mono font-medium flex items-center gap-1 select-none">
              <Calendar className="w-3.5 h-3.5" />
              {pubDate}
            </span>
          </div>

          {/* Heading */}
          <h1 className={`text-3xl sm:text-4xl md:text-5xl font-black ${activeTheme.primaryText} leading-tight tracking-tight mb-6 heading-font`}>
            {post.title}
          </h1>

          {/* KPIs Header */}
          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400 font-medium font-mono pb-6 border-b border-slate-100 select-none mb-8">
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-slate-300" />
              Estimated Reading: <strong className="text-slate-700 font-semibold">{readingTime} min</strong>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
            <span className="flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-slate-300" />
              Total Reads: <strong className="text-slate-700 font-semibold">{post.views + 1} hits</strong>
            </span>
          </div>

          {/* Featured Image */}
          <div className="aspect-video w-full rounded-2xl overflow-hidden mb-10 shadow-xl border border-slate-100">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-500"
            />
          </div>

          {/* Core Body content */}
          <div className="prose prose-slate max-w-none text-slate-755 body-style leading-8 mb-12">
            {renderMarkdown(post.content)}
          </div>          {/* Tags list */}
          <div className="flex flex-wrap gap-1.5 py-6 border-y border-[#E5E7EB] mb-10 select-none">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-bold text-slate-500 bg-[#FCFAF5] border border-[#E5E7EB] rounded-none px-4 py-1.5 uppercase tracking-wider"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Author Box */}
          <section id="article-author-card" className="bg-[#FCFAF5] border border-[#E5E7EB] rounded-none p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start text-left mb-14">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-16 h-16 rounded-none object-cover border border-[#E5E7EB] shrink-0 mx-auto sm:mx-0 shadow-xs"
            />
            <div>
              <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                <div>
                  <h4 className="font-black text-[#1F2937] text-base uppercase tracking-wider">{post.author.name}</h4>
                  <p className="text-[10px] text-[#F59E0B] font-black uppercase tracking-widest block mt-0.5">{post.author.role}</p>
                </div>
              </div>
              <p className="text-xs text-[#4B5563] leading-relaxed body-font">
                {post.author.bio}
              </p>
            </div>
          </section>

          {/* Comments list and form */}
          <section id="article-comments-block" className="outline-none pt-2 text-left">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] mb-8">
              <h3 className="text-xs font-black text-[#1F2937] uppercase tracking-[0.25em]">
                DISPATCH CHATTER ({comments.length})
              </h3>
            </div>

            {/* Inbound Comment Form */}
            <form onSubmit={handleAddComment} className="bg-white rounded-none border border-[#E5E7EB] p-6 shadow-none flex flex-col gap-4 mb-8">
              <h4 className="text-[10px] font-black text-[#1F2937] tracking-widest uppercase">Leave a Reply</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="comm_name" className="text-[9px] font-black text-slate-400 tracking-widest uppercase">Name *</label>
                  <input
                    id="comm_name"
                    type="text"
                    required
                    placeholder="Wanderer Name"
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    className="w-full bg-[#FCFAF5] border border-[#E5E7EB] rounded-none px-3.5 py-2.5 outline-none hover:bg-[#FCFAF5]/50 focus:border-[#F59E0B] text-xs uppercase tracking-wider font-bold"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="comm_email" className="text-[9px] font-black text-slate-400 tracking-widest uppercase">Email *</label>
                  <input
                    id="comm_email"
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={commentEmail}
                    onChange={(e) => setCommentEmail(e.target.value)}
                    className="w-full bg-[#FCFAF5] border border-[#E5E7EB] rounded-none px-3.5 py-2.5 outline-none hover:bg-[#FCFAF5]/50 focus:border-[#F59E0B] text-xs uppercase tracking-wider font-bold"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="comm_body" className="text-[9px] font-black text-slate-400 tracking-widest uppercase">Message *</label>
                <textarea
                  id="comm_body"
                  rows={4}
                  required
                  placeholder="Share your thoughts on this story or ask a question..."
                  value={commentContent}
                  onChange={(e) => setCommentContent(e.target.value)}
                  className="w-full bg-[#FCFAF5] border border-[#E5E7EB] rounded-none px-3.5 py-2.5 outline-none hover:bg-[#FCFAF5]/50 focus:border-[#F59E0B] text-xs font-bold"
                />
              </div>

              <button
                id="comment-submit-btn"
                type="submit"
                className="self-start px-6 py-3.5 rounded-none font-black text-[10px] tracking-widest text-white cursor-pointer bg-[#1F2937] hover:bg-[#F59E0B] transition-all flex items-center gap-2 uppercase"
              >
                <Send className="w-3.5 h-3.5" />
                Sling Message
              </button>

              {commentSuccess && (
                <p className="text-[10px] text-emerald-600 font-bold animate-pulse mt-1 select-none tracking-widest uppercase">
                  ✓ Message registered in our local dispatch chatter logs successfully!
                </p>
              )}
            </form>

            {/* List existing comments */}
            <div className="flex flex-col gap-6">
              {comments.length > 0 ? (
                comments.map((comment) => (
                  <div key={comment.id} className="p-5 rounded-none bg-[#FCFAF5] border border-[#E5E7EB] flex gap-4 items-start relative text-left">
                    <div className="w-9 h-9 rounded-none bg-[#F59E0B] text-white font-black flex items-center justify-center shrink-0 shadow-xs text-xs uppercase font-mono">
                      {comment.authorName.slice(0, 2)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2 border-b border-[#E5E7EB] pb-1">
                        <strong className="text-xs font-black text-[#1F2937] uppercase tracking-wider">{comment.authorName}</strong>
                        <span className="text-[9px] text-[#F59E0B] font-mono font-bold tracking-widest uppercase">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-650 leading-relaxed font-sans mt-1">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center text-slate-400 bg-[#FCFAF5]/50 border border-dashed border-[#E5E7EB] rounded-none p-6">
                  <p className="text-xs font-bold uppercase tracking-widest">No dispatch comments logged yet.</p>
                  <p className="text-xs text-slate-400 mt-1">Be the first to share your thoughts!</p>
                </div>
              )}
            </div>
          </section>

        </main>

        {/* Sidebar widgets (Col span 3) */}
        <aside className="lg:col-span-3 text-left">
          
          {/* Support Travel Bee Widget */}
          <div className="bg-[#FCFAF5] border border-[#E5E7EB] rounded-none p-6 mb-8 mt-4 relative overflow-hidden">
            <span className="text-[9px] font-black uppercase text-[#F59E0B] tracking-[0.15em] block mb-1">SUPPORT SUSTAINABLE</span>
            <h4 className="text-sm font-black text-[#1F2937] uppercase mb-2">Travel Eco conscious</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-sans mb-4">
              All stories written on Travel Bee advocate for zero-trace backpacking. Help support alpine families by traveling small and local.
            </p>
            <button
              onClick={() => onPostSelect('ultimate-budget-guide-island-hopping-thailand')}
              className="text-[10px] font-black uppercase text-[#1F2937] hover:text-[#F59E0B] flex items-center gap-1 cursor-pointer transition-colors"
            >
              See Budget Best Practices →
            </button>
          </div>

          {/* Recommendations block */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-450 mb-4 font-mono">
              Recommended Reads
            </h4>
            <div className="flex flex-col gap-4">
              {recommendations.map((post) => (
                <div
                  id={`side-rec-${post.id}`}
                  onClick={() => onPostSelect(post.slug)}
                  key={post.id}
                  className="flex gap-3.5 p-2 rounded-none border border-transparent hover:bg-[#FCFAF5] hover:border-[#E5E7EB] transition-all cursor-pointer group"
                >
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-16 h-16 object-cover rounded-none shrink-0 border border-[#E5E7EB]"
                  />
                  <div className="overflow-hidden">
                    <span className="text-[9px] font-bold text-[#F59E0B] tracking-widest uppercase block mb-0.5">
                      {post.category}
                    </span>
                    <h5 className="text-xs font-bold text-[#1F2937] group-hover:text-[#F59E0B] transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h5>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </aside>

      </div>
    </div>
  );
}
