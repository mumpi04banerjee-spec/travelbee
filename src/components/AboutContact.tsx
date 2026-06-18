import React, { useState } from 'react';
import { SiteSettings } from '../types';
import { THEME_PRESETS } from '../data/defaultPosts';
import { addContactMessage, addSubscriber } from '../utils/store';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

interface Props {
  settings: SiteSettings;
}

export default function AboutContact({ settings }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  const [newsEmail, setNewsEmail] = useState('');
  const [newsSuccess, setNewsSuccess] = useState<'idle' | 'success' | 'exists'>('idle');

  const activeTheme = THEME_PRESETS[settings.themeId] || THEME_PRESETS['sunset-glow'];

  const handleSubmitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) return;

    // Save locally first to maintain local admin panel logs
    addContactMessage(name, email, subject, message);

    // Send payload directly to SaveForm
    try {
      await fetch('https://www.saveform.io/api/submit/9be2d4e8-9e53-4433-bfed-eb7acad11f89', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          formType: 'Contact Dispatch',
          name,
          email,
          subject,
          message,
          _subject: `New Dispatch from ${name}: ${subject}`
        })
      });
    } catch (err) {
      console.error('Failed to dispatch alert to SaveForm:', err);
    }

    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setContactSuccess(true);
    
    setTimeout(() => setContactSuccess(false), 5000);
  };

  const handleSubscribeNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail || !newsEmail.includes('@')) return;

    const result = addSubscriber(newsEmail);

    // Send payload directly to SaveForm
    try {
      await fetch('https://www.saveform.io/api/submit/9be2d4e8-9e53-4433-bfed-eb7acad11f89', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          formType: 'Newsletter Subscription (Scenic)',
          email: newsEmail,
          _subject: `New Wander Brief Subscriber: ${newsEmail}`
        })
      });
    } catch (err) {
      console.error('Failed to register subscription to SaveForm:', err);
    }

    if (result === 'subscribed') {
      setNewsSuccess('success');
      setNewsEmail('');
    } else {
      setNewsSuccess('exists');
    }

    setTimeout(() => setNewsSuccess('idle'), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center">
      
      {/* Page Header banner */}
      <div className="w-full text-center max-w-3xl mb-16 select-none">
        <span className="text-[#F59E0B] font-black text-xs tracking-[0.2em] uppercase mb-2 block">CONVERGING STORIES</span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#1F2937] tracking-tight leading-tight uppercase">
          Wanderers, Storytellers, and Hive Builders.
        </h1>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 max-w-xl mx-auto mt-4 font-mono">
          Travel Bee is a dedicated travel canvas celebrating slow paths, delicious alleys, and authentic high-altitude guides.
        </p>
      </div>

      {/* Main Layout layout */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 text-left">
        
        {/* Left column: Brand Story (Col span 7) */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <h2 className="text-2xl font-black text-[#1F2937] tracking-tight uppercase">
            Our Inspiring Flight Story
          </h2>
          
          <div className="aspect-video w-full rounded-none overflow-hidden shadow-none border border-[#E5E7EB] mb-2">
            <img
              src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80"
              alt="Hiker overlooking valleys"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed select-text">
            Founded in a mountain-side wooden lodge in the Swiss Alps, <strong className="text-[#1F2937] font-black">{settings.siteTitle}</strong> was born with a singular focus: to strip away the glossy, over-saturated tourist traps of modern travel blogging and bring back raw, ink-stained dispatches right from the muddy trails.
          </p>

          <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed select-text">
            We believe that to truly explore is to participate. We do not support private resort enclaves or helicopter fly-bys. Instead, we advocate for slow local trains, third-class ferry decks, standing bars, and small-scale guesthouses. We write about real people, precise transport budgets, and the cultural nuances of communities around the world.
          </p>

          <blockquote className="border-l-4 border-[#F59E0B] bg-[#FCFAF5] p-5 rounded-none italic text-[#1F2937] font-sans font-bold my-2 text-sm">
            "To travel is to discover that everyone is wrong about other countries. Savor the dust, taste the street fires, and walk until your boots become your skin."
          </blockquote>

          <h3 className="text-xs font-black text-[#1F2937] uppercase tracking-[0.15em] mt-4 leading-tight">
            Our Key Travel Principles:
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#1F2937] font-medium leading-relaxed">
            <li className="flex gap-2.5 items-start">
              <span className="w-5 h-5 bg-[#F59E0B] text-white text-[10px] font-black rounded-none flex items-center justify-center shrink-0">1</span>
              <span><strong>Support Small Guesthouses:</strong> Bypass global conglomerate hotel chains and funnel dollars direct to families.</span>
            </li>
            <li className="flex gap-2.5 items-start">
              <span className="w-5 h-5 bg-[#F59E0B] text-white text-[10px] font-black rounded-none flex items-center justify-center shrink-0">2</span>
              <span><strong>Eat from Street Stalls:</strong> The finest Recipes live in noisy, cramped food yokochos, not Michelin star chambers.</span>
            </li>
            <li className="flex gap-2.5 items-start">
              <span className="w-5 h-5 bg-[#F59E0B] text-white text-[10px] font-black rounded-none flex items-center justify-center shrink-0">3</span>
              <span><strong>Zero Plastic Footprints:</strong> Uncompromised outdoor preservation. We carry our filters and pack back trash.</span>
            </li>
            <li className="flex gap-2.5 items-start">
              <span className="w-5 h-5 bg-[#F59E0B] text-white text-[10px] font-black rounded-none flex items-center justify-center shrink-0">4</span>
              <span><strong>Acknowledge Local Customs:</strong> Respect ancient spirits and local communities' generational traditions.</span>
            </li>
          </ul>
        </section>

        {/* Right column: Contact Form & Info (Col span 5) */}
        <section className="lg:col-span-5 flex flex-col gap-8">
          
          {/* Quick info card */}
          <div className="bg-[#FCFAF5] border border-[#E5E7EB] rounded-none p-6 shadow-none">
            <h3 className="text-xs font-black text-[#1F2937] uppercase tracking-wider mb-4">
              Hive Headquarters
            </h3>
            <div className="flex flex-col gap-4 text-xs font-mono uppercase font-black text-slate-500 tracking-wider">
              <div className="flex gap-3 items-center">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>Cusco & Tokyo Nomad Offices (Remote hub)</span>
              </div>
              <div className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>buzz@travelbee.blog</span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>+81 (90) 2405-3829</span>
              </div>
            </div>
          </div>

          {/* Contact Message form */}
          <div className="bg-white rounded-none border border-[#E5E7EB] shadow-none p-6 sm:p-8">
            <h3 className="text-xs font-black text-[#1F2937] flex items-center gap-2 uppercase tracking-widest mb-2">
              <MessageCircle className="w-4 h-4 text-[#F59E0B]" /> Dispatch a Letter
            </h3>
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-6 leading-relaxed">
              Want to pitch a story, report a trail blocker, or book a partnership panel? Get in touch!
            </p>

            <form onSubmit={handleSubmitContact} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact_name" className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Your Name</label>
                <input
                  id="contact_name"
                  type="text"
                  required
                  placeholder="Elena Rostova"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#FCFAF5] border border-[#E5E7EB] rounded-none px-3.5 py-2.5 outline-none focus:border-[#F59E0B] text-xs uppercase font-bold tracking-wider"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact_email" className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Your Email</label>
                <input
                  id="contact_email"
                  type="email"
                  required
                  placeholder="elena@wanderer.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#FCFAF5] border border-[#E5E7EB] rounded-none px-3.5 py-2.5 outline-none focus:border-[#F59E0B] text-xs uppercase font-bold tracking-wider"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact_subject" className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Subject</label>
                <input
                  id="contact_subject"
                  type="text"
                  required
                  placeholder="Andes Trail Blocker Update"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#FCFAF5] border border-[#E5E7EB] rounded-none px-3.5 py-2.5 outline-none focus:border-[#F59E0B] text-xs uppercase font-bold tracking-wider"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact_txt" className="text-[9px] font-black text-slate-400 tracking-widest">Message Text</label>
                <textarea
                  id="contact_txt"
                  rows={4}
                  required
                  placeholder="Hey, I recently hiked the Ausangate loop and wanted to share that the river crossing..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#FCFAF5] border border-[#E5E7EB] rounded-none px-3.5 py-2.5 outline-none focus:border-[#F59E0B] text-xs font-bold"
                />
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                className="w-full py-4 rounded-none font-black text-[10px] tracking-widest text-white transition-all cursor-pointer bg-[#1F2937] hover:bg-[#F59E0B] flex items-center justify-center gap-2 uppercase"
              >
                <Send className="w-3.5 h-3.5" />
                Send Dispatch Details
              </button>

              {contactSuccess && (
                <p className="text-[10px] text-emerald-600 font-bold animate-pulse mt-1 select-none text-center uppercase tracking-widest">
                  ✓ Dispatch logged! Our hive keepers will trace your coordinates shortly.
                </p>
              )}
            </form>
          </div>

        </section>

      </div>      {/* Embedded scenic newsletter block */}
      <div className="w-full bg-[#1F2937] text-white rounded-none p-8 sm:p-12 text-center relative overflow-hidden border border-[#E5E7EB] select-none">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1F2937] to-slate-900/40 mix-blend-multiply" />
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
            alt="Travel maps details"
            className="w-full h-full object-cover opacity-15"
          />
        </div>
        
        <div className="relative z-10 max-w-xl mx-auto flex flex-col gap-4">
          <span className="text-[10px] font-black uppercase text-[#F59E0B] tracking-[0.25em] block">JOIN 5,000+ EXPLORERS</span>
          <h3 className="text-2xl font-black text-white uppercase tracking-wider">Subscribe to the Honeycomb Briefs</h3>
          <p className="text-xs text-slate-300 leading-relaxed font-sans mt-1">
            We send one high-fidelity report per month detailing raw transportation maps, food yokochos, and safe gear checklists. Zero sales-pitches.
          </p>

          <form onSubmit={handleSubscribeNews} className="flex flex-col sm:flex-row gap-3 mt-4">
            <input
              id="about-newsletter-email"
              type="email"
              required
              placeholder="wanderer@email.com"
              value={newsEmail}
              onChange={(e) => setNewsEmail(e.target.value)}
              className="bg-white/5 text-white border border-white/20 rounded-none px-4 py-3 outline-none focus:border-[#F59E0B] text-xs uppercase tracking-widest font-bold w-full placeholder-slate-400"
            />
            <button
              id="about-newsletter-submit-btn"
              type="submit"
              className="px-6 py-3.5 rounded-none font-black text-[10px] tracking-widest text-[#1F2937] cursor-pointer bg-[#F59E0B] hover:bg-[#D97706] hover:text-white uppercase whitespace-nowrap transition-all"
            >
              Secure Briefs
            </button>
          </form>

          {newsSuccess === 'success' && (
            <p className="text-[10px] text-emerald-400 font-bold animate-pulse mt-1 select-none tracking-widest uppercase">
              ✓ Splendid! You have safely registered. Welcome to the swarm.
            </p>
          )}
          {newsSuccess === 'exists' && (
            <p className="text-[10px] text-amber-300 font-bold mt-1 select-none tracking-widest uppercase">
              ⚡ This explorer is already logged in our hive briefs database!
            </p>
          )}
        </div>
      </div>

    </div>
  );
}
