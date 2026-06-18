import React, { useState } from 'react';
import { SiteSettings } from '../types';
import { addSubscriber } from '../utils/store';
import { THEME_PRESETS, INSTAGRAM_IMAGES } from '../data/defaultPosts';
import { Send, Instagram, Mail, Heart, ArrowUpRight, Shield } from 'lucide-react';

interface Props {
  settings: SiteSettings;
  onNavigate: (tab: 'home' | 'about' | 'admin' | string) => void;
}

export default function Footer({ settings, onNavigate }: Props) {
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'success' | 'exists' | 'error'>('idle');

  const activeTheme = THEME_PRESETS[settings.themeId] || THEME_PRESETS['sunset-glow'];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setSubscribeStatus('error');
      setTimeout(() => setSubscribeStatus('idle'), 3000);
      return;
    }

    const result = addSubscriber(email);

    // Send payload directly to SaveForm
    try {
      await fetch('https://www.saveform.io/api/submit/9be2d4e8-9e53-4433-bfed-eb7acad11f89', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          formType: 'Newsletter Subscription (Footer)',
          email: email,
          _subject: `New Wander Brief Subscriber: ${email}`
        })
      });
    } catch (err) {
      console.error('Failed to register subscription to SaveForm:', err);
    }

    if (result === 'subscribed') {
      setSubscribeStatus('success');
      setEmail('');
    } else if (result === 'already_subscribed') {
      setSubscribeStatus('exists');
    }
  };

  return (
    <footer id="travelbee-footer" className="bg-[#1F2937] text-slate-100 border-t border-[#E5E7EB]/50 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer layout blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-700/70">
          
          {/* Brand block (Col span 4) */}
          <div className="lg:col-span-4 flex flex-col gap-4 text-left">
            <button
              id="footer-brand-logo-btn"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 text-left self-start cursor-pointer group"
            >
              <div className="w-10 h-10 bg-[#F59E0B] rounded-none flex items-center justify-center font-black text-white text-xl tracking-tight transition-transform group-hover:scale-105">
                {(settings.siteTitle || 'B')[0].toUpperCase()}
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white heading-font uppercase">
                  {settings.siteTitle || 'TRAVEL BEE'}
                </span>
                <span className="text-[9px] text-[#F59E0B] font-mono block tracking-[0.16em] -mt-1 font-semibold">
                  TRAVEL CHRONICLE
                </span>
              </div>
            </button>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm body-font uppercase tracking-tighter">
              {settings.siteTagline}
            </p>
            <div className="flex items-center gap-3 mt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-800 hover:bg-[#F59E0B] hover:text-[#1F2937] rounded-none text-slate-300 transition-all border border-slate-700">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="mailto:contact@travelbee.blog" className="p-2.5 bg-slate-800 hover:bg-[#F59E0B] hover:text-[#1F2937] rounded-none text-slate-300 transition-all border border-slate-700">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Travel Links (Col span 2) */}
          <div className="lg:col-span-2 text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F59E0B] mb-5 font-mono">
              Explore Hive
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-slate-300 font-mono uppercase tracking-wider">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#F59E0B] flex items-center gap-1 transition-all text-left cursor-pointer">
                  Dispatches <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-[#F59E0B] flex items-center gap-1 transition-all text-left cursor-pointer">
                  Our Story <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin')} className="hover:text-[#F59E0B] flex items-center gap-1 transition-all text-left cursor-pointer">
                  Admin <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </li>
            </ul>
          </div>

          {/* Instagram mosaic grid (Col span 3) */}
          <div className="lg:col-span-3 text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F59E0B] mb-5 font-mono flex items-center gap-2">
              <Instagram className="w-3.5 h-3.5" /> Instagram Grid
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {INSTAGRAM_IMAGES.map((img, i) => (
                <div key={i} className="aspect-square relative group overflow-hidden rounded-none bg-slate-800 border border-slate-700 select-none">
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300 pointer-events-none brightness-90"
                  />
                  <div className="absolute inset-0 bg-[#1F2937]/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                    <Instagram className="w-4 h-4 text-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Newsletter Subscription (Col span 3) */}
          <div className="lg:col-span-3 text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F59E0B] mb-5 font-mono">
              Wander Brief
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-4 body-font">
              Weekly curated travel inspiration and exclusive guides delivered to your inbox. No fluff.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="flex bg-slate-800 border border-slate-700 rounded-none overflow-hidden focus-within:border-[#F59E0B] transition-all p-1">
                <input
                  id="footer-newsletter-input"
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent text-xs text-slate-200 uppercase tracking-widest outline-none w-full px-2.5 py-2 placeholder-slate-500"
                />
                <button
                  id="footer-subscribe-btn"
                  type="submit"
                  className="px-4 py-2 bg-[#F59E0B] text-white hover:bg-[#D97706] rounded-none text-[10px] font-bold uppercase tracking-widest transition-all shrink-0 cursor-pointer"
                  title="Subscribe"
                >
                  Join
                </button>
              </div>

              {/* Status responses with appropriate colors */}
              {subscribeStatus === 'success' && (
                <p className="text-[10px] uppercase font-bold text-emerald-400 mt-1 select-none tracking-widest">
                  ✓ Slipped onto the list! Check inbox.
                </p>
              )}
              {subscribeStatus === 'exists' && (
                <p className="text-[10px] uppercase font-bold text-amber-300 mt-1 select-none tracking-widest">
                  ⚡ Already registered in catalog.
                </p>
              )}
              {subscribeStatus === 'error' && (
                <p className="text-[10px] uppercase font-bold text-rose-450 mt-1 select-none tracking-widest">
                  ⚠ Enter a valid email address.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Brand footer bar and license info */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[9px] uppercase tracking-[0.20em] text-slate-400 gap-4 font-mono">
          <p className="text-center sm:text-left select-none">
            &copy; 2026 {settings.siteTitle || 'Travel Bee'}. All Rights Reserved. Collect moments, not things.
          </p>
          <div className="flex items-center gap-1 select-none">
            <span>TREKKING WITH INTENT</span>
            <Heart className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B] animate-pulse" />
            <span>BY TRAVEL BEE SWARM</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
