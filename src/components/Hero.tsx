import { SiteSettings } from '../types';
import { THEME_PRESETS } from '../data/defaultPosts';
import { Compass, Sparkles, MapPin } from 'lucide-react';

interface Props {
  settings: SiteSettings;
  onExplore: () => void;
}

export default function Hero({ settings, onExplore }: Props) {
  const activeTheme = THEME_PRESETS[settings.themeId] || THEME_PRESETS['sunset-glow'];

  return (
    <div className="relative w-full overflow-hidden select-none mb-12 rounded-none border border-[#E5E7EB]">
      {/* Background Banner Image */}
      <div className="absolute inset-0">
        <img
          src={settings.defaultHeroBanner || 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1600&q=80'}
          alt={`${settings.siteTitle} Background Banner`}
          className="w-full h-full object-cover transform scale-102 brightness-90"
        />
        {/* Customized Geometric Overlay matching pattern grid and color gradient */}
        <div className="absolute inset-0 bg-[#374151]/40" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(0,0,0,0.15) 20px, rgba(0,0,0,0.15) 40px)' }}></div>
        <div className={`absolute inset-0 bg-gradient-to-t ${activeTheme.heroOverlay}`} />
      </div>

      {/* Hero Content Panel */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-24 md:py-36 text-left flex flex-col justify-end min-h-[480px] md:min-h-[560px] z-10">
        
        {/* Micro tag top */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F59E0B] text-white text-[10px] font-black uppercase tracking-widest mb-6 self-start shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Adventure Hive</span>
        </div>

        {/* Tagline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-none max-w-3xl mb-6 drop-shadow-md">
          Explore the world through the wings of <span className="text-[#F59E0B] italic font-black relative sm:whitespace-nowrap">{settings.siteTitle}</span>.
        </h1>

        {/* Description tagline */}
        <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed mb-8 drop-shadow font-medium border-l-2 border-[#F59E0B] pl-4">
          {settings.siteTagline}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            id="hero-explore-stories-btn"
            onClick={onExplore}
            className={`px-6 py-3.5 rounded-none font-bold text-xs uppercase tracking-widest transition-all hover:bg-[#D97706] active:translate-y-[1px] cursor-pointer flex items-center gap-2.5 ${activeTheme.accentBg} ${activeTheme.accentText}`}
          >
            <Compass className="w-4 h-4" />
            Launch Exploration
          </button>
          
          <div className="flex items-center gap-2.5 text-white bg-[#1F2937]/80 backdrop-blur px-4 py-3.5 rounded-none border border-[#E5E7EB]/20 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Active Spotlit: Cusco, Tokyo, Lanta</span>
          </div>
        </div>
      </div>
    </div>
  );
}
