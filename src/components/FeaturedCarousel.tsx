import { Post, SiteSettings } from '../types';
import { THEME_PRESETS } from '../data/defaultPosts';
import { Eye, BookOpen, Calendar, ArrowRight, User } from 'lucide-react';

interface Props {
  posts: Post[];
  settings: SiteSettings;
  onPostSelect: (slug: string) => void;
}

export default function FeaturedCarousel({ posts, settings, onPostSelect }: Props) {
  const activePost = posts.find(p => p.featured) || posts[0];
  const activeTheme = THEME_PRESETS[settings.themeId] || THEME_PRESETS['sunset-glow'];

  if (!activePost) return null;

  // Calculate generic reading time (approx 200 words per minute)
  const wordCount = activePost.content.split(/\s+/).length;
  const readingTime = Math.max(1, Math.round(wordCount / 200));

  const formattedDate = new Date(activePost.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="mb-14">
      <div className="flex items-center justify-between mb-6 border-b border-[#E5E7EB] pb-3">
        <div>
          <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#F59E0B]">
            ★ Featured Expedition
          </h2>
          <p className="text-xs text-slate-550 mt-1 body-font">Our top-voted dispatch this season. Highly recommended reading & itinerary.</p>
        </div>
      </div>

      {/* Hero-sized Showcase Card */}
      <div 
        id={`featured-spotlight-card-${activePost.id}`}
        onClick={() => onPostSelect(activePost.slug)}
        className="group relative overflow-hidden rounded-none border border-[#E5E7EB] bg-white flex flex-col lg:flex-row transition-all duration-300 hover:border-[#F59E0B] cursor-pointer"
      >
        
        {/* Featured Image Frame */}
        <div className="lg:w-1/2 relative min-h-[280px] sm:min-h-[350px] lg:min-h-full overflow-hidden border-r border-[#E5E7EB]">
          <img
            src={activePost.featuredImage}
            alt={activePost.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
          
          <span className="absolute top-4 left-4 text-[9px] font-black tracking-widest uppercase bg-[#F59E0B] text-white px-3.5 py-1.5 shadow-xs">
            {activePost.category}
          </span>
        </div>

        {/* Info detail block */}
        <div className="lg:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-between text-left relative bg-white">
          
          {/* Main Context */}
          <div className="flex-1">
            
            {/* Metadata lines */}
            <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold text-slate-400 mb-4 font-mono select-none tracking-widest uppercase">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" />
                {formattedDate}
              </span>
              <span className="w-1.5 h-1.5 bg-[#E5E7EB]"></span>
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                {readingTime} min read
              </span>
              <span className="w-1.5 h-1.5 bg-[#E5E7EB]"></span>
              <span className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#F59E0B]" />
                {activePost.views} views
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-[#1F2937] leading-tight mb-4 group-hover:text-[#F59E0B] transition-colors">
              {activePost.title}
            </h3>

            {/* Excerpt */}
            <p className="text-sm leading-relaxed text-[#4B5563] mb-6 body-font line-clamp-3">
              {activePost.excerpt}
            </p>

            {/* Tags preview */}
            <div className="flex flex-wrap gap-1.5 mb-8 select-none">
              {activePost.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] bg-[#FCFAF5] border border-[#E5E7EB] px-2.5 py-1 rounded-none font-bold uppercase tracking-wider text-slate-500"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Author footer block */}
          <div className="flex items-center justify-between pt-6 border-t border-[#E5E7EB] flex-wrap gap-4 mt-auto">
            <div className="flex items-center gap-3">
              <img
                src={activePost.author.avatar}
                alt={activePost.author.name}
                className="w-10 h-10 rounded-none object-cover border border-[#E5E7EB]"
              />
              <div>
                <span className="text-xs font-bold text-[#1F2937] block leading-tight uppercase tracking-wider">
                  {activePost.author.name}
                </span>
                <span className="text-[10px] text-slate-400 leading-tight uppercase tracking-tighter block mt-0.5">
                  {activePost.author.role}
                </span>
              </div>
            </div>

            {/* Read CTA btn */}
            <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#1F2937] border-b border-transparent group-hover:border-[#F59E0B] group-hover:text-[#F59E0B] transition-all pb-0.5">
              Open Dispatch
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
