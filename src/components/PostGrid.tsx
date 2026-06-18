import { useState } from 'react';
import { Post, SiteSettings } from '../types';
import { THEME_PRESETS } from '../data/defaultPosts';
import { Eye, BookOpen, Clock, Heart, ArrowUpRight } from 'lucide-react';

interface Props {
  posts: Post[];
  settings: SiteSettings;
  onPostSelect: (slug: string) => void;
}

export default function PostGrid({ posts, settings, onPostSelect }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const activeTheme = THEME_PRESETS[settings.themeId] || THEME_PRESETS['sunset-glow'];

  // Categories list
  const categories = ['All', 'Beach', 'Mountains', 'Food', 'Budget Travel'];

  // Filter logic
  const filteredPosts = activeCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  return (
    <div className="w-full">
      
      {/* Category Navigation Sorter & Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-[#E5E7EB] pb-6 w-full">
        <div className="text-left">
          <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#F59E0B]">
            Dispatches from the Field
          </h2>
          <h1 className="text-2xl font-black text-[#1F2937] uppercase tracking-tight mt-1">
            EXPLORE EXPEDITIONS
          </h1>
          <p className="text-xs text-slate-500 mt-1 body-font">Sift through real, zero-fluff travel journals and local itineraries.</p>
        </div>

        {/* Categories scroll tracker */}
        <div className="flex flex-wrap gap-2 justify-start md:justify-end self-start max-w-full">
          {categories.map((cat) => (
            <button
              id={`cat-btn-${cat.replace(' ', '-')}`}
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer rounded-none ${
                activeCategory === cat
                  ? `${activeTheme.accentBg} ${activeTheme.accentText} border border-transparent shadow-xs`
                  : 'bg-white hover:bg-[#FCFAF5] text-[#1F2937] border border-[#E5E7EB]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid display element */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => {
            // Calculate generic reading time
            const wordCount = post.content.split(/\s+/).length;
            const readingTime = Math.max(1, Math.round(wordCount / 200));
            const cardDate = new Date(post.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            });

            return (
              <article
                id={`blog-card-${post.id}`}
                key={post.id}
                onClick={() => onPostSelect(post.slug)}
                className="group flex flex-col justify-between bg-white rounded-none border border-[#E5E7EB] hover:border-[#F59E0B] transition-all duration-300 cursor-pointer h-full text-left"
              >
                
                {/* Visual Thumbnail */}
                <div className="relative aspect-video overflow-hidden border-b border-[#E5E7EB]">
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 brightness-95"
                  />
                  
                  {/* Category banner Pill */}
                  <span className="absolute top-3 left-3 text-[9px] font-black tracking-widest uppercase bg-[#F59E0B] text-white px-2.5 py-1.5 shadow-xs">
                    {post.category}
                  </span>

                  <span className="absolute bottom-3 right-3 text-[9px] font-bold bg-[#1F2937]/90 text-white px-2 py-1 rounded-none flex items-center gap-1 uppercase tracking-widest">
                    <Clock className="w-3 h-3 text-[#F59E0B]" />
                    {readingTime}m read
                  </span>
                </div>

                {/* Body Text */}
                <div className="p-6 flex-grow flex flex-col justify-between bg-white">
                  <div className="mb-6">
                    {/* Date line */}
                    <div className="text-[9px] font-bold tracking-widest uppercase text-slate-400 mb-2 font-mono">
                      {cardDate}
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-black text-[#1F2937] leading-tight group-hover:text-[#F59E0B] transition-colors line-clamp-2 mb-2.5">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4 body-font">
                      {post.excerpt}
                    </p>

                    {/* Tags block */}
                    <div className="flex flex-wrap gap-1.5 select-none animate-fade">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[9px] bg-[#FCFAF5] border border-[#E5E7EB] px-2 py-0.5 rounded-none text-slate-500 font-bold uppercase tracking-wider">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Feed Card Author footer bar */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB] mt-auto flex-wrap gap-2 text-xs">
                    
                    {/* Mini author avatar */}
                    <div className="flex items-center gap-2">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-7 h-7 rounded-none object-cover border border-[#E5E7EB] shrink-0"
                      />
                      <span className="font-semibold text-slate-600 text-[11px] truncate max-w-[100px] uppercase tracking-wider">
                        {post.author.name.split(' ')[0]}
                      </span>
                    </div>

                    {/* Read KPIs */}
                    <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono select-none">
                      <span className="flex items-center gap-1" title="Views metrics">
                        <Eye className="w-3.5 h-3.5 text-slate-300" />
                        {post.views}
                      </span>
                      <button className="flex items-center gap-1 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer">
                        <Heart className="w-3.5 h-3.5" />
                        {Math.floor(post.views / 25)}
                      </button>
                    </div>

                  </div>
                </div>

              </article>
            );
          })}
        </div>
      ) : (
        <div id="no-filtered-posts" className="py-16 text-center text-[#1F2937] bg-white rounded-none border border-dashed border-[#E5E7EB]">
          <p className="text-xs uppercase tracking-widest font-bold">No dispatches found looking under category: <strong className="text-[#1F2937] font-black">{activeCategory}</strong>.</p>
          <button
            onClick={() => setActiveCategory('All')}
            className="mt-4 px-5 py-2.5 rounded-none font-black text-[10px] uppercase tracking-widest bg-[#1F2937] text-white hover:bg-[#F59E0B] transition-all cursor-pointer"
          >
            Clear Filter View
          </button>
        </div>
      )}

    </div>
  );
}
