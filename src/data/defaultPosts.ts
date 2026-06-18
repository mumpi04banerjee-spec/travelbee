import { Post, SiteSettings, ThemePreset, FontPreset, Comment } from '../types';

export const THEME_PRESETS: Record<string, ThemePreset> = {
  'sunset-glow': {
    id: 'sunset-glow',
    name: 'Geometric Balance (Classic Amber)',
    primaryBg: 'bg-[#FCFAF5]',
    primaryText: 'text-[#1F2937]',
    accentBg: 'bg-[#F59E0B]',
    accentHoverBg: 'hover:bg-[#D97706]',
    accentText: 'text-white',
    accentBorder: 'border-[#E5E7EB]',
    cardBg: 'bg-white',
    heroOverlay: 'from-[#1F2937] via-[#1F2937]/50 to-[#1F2937]/10',
    taglineGradient: 'from-[#F59E0B] to-[#D97706]',
  },
  'alpine-mist': {
    id: 'alpine-mist',
    name: 'Geometric Balance (Forest Emerald)',
    primaryBg: 'bg-[#FCFAF5]',
    primaryText: 'text-[#1F2937]',
    accentBg: 'bg-emerald-600',
    accentHoverBg: 'hover:bg-emerald-750',
    accentText: 'text-white',
    accentBorder: 'border-[#E5E7EB]',
    cardBg: 'bg-white',
    heroOverlay: 'from-[#1F2937] via-[#1F2937]/50 to-[#1F2937]/10',
    taglineGradient: 'from-emerald-600 to-teal-600',
  },
  'coastal-breeze': {
    id: 'coastal-breeze',
    name: 'Geometric Balance (Ocean Cyan)',
    primaryBg: 'bg-[#FCFAF5]',
    primaryText: 'text-[#1F2937]',
    accentBg: 'bg-sky-500',
    accentHoverBg: 'hover:bg-sky-650',
    accentText: 'text-white',
    accentBorder: 'border-[#E5E7EB]',
    cardBg: 'bg-white',
    heroOverlay: 'from-[#1F2937] via-[#1F2937]/50 to-[#1F2937]/10',
    taglineGradient: 'from-sky-500 to-cyan-600',
  },
};

export const FONT_PRESETS: Record<string, FontPreset> = {
  'clean-modern': {
    id: 'clean-modern',
    name: 'Inter & Outfit (Clean & Adventure)',
    headingFont: 'font-sans font-extrabold tracking-tight',
    bodyFont: 'font-sans leading-relaxed text-slate-600',
    googleImport: "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@700;800;900&display=swap');",
  },
  'editorial-serif': {
    id: 'editorial-serif',
    name: 'Playfair Display (Elegant Editorial)',
    headingFont: 'font-serif font-black tracking-normal italic',
    bodyFont: 'font-sans leading-relaxed text-slate-700',
    googleImport: "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');",
  },
  'tech-geometric': {
    id: 'tech-geometric',
    name: 'Space Grotesk & JetBrains Mono (Tech Nomad)',
    headingFont: 'font-mono uppercase font-black tracking-tight',
    bodyFont: 'font-mono text-slate-700 text-sm leading-6',
    googleImport: "@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@700;900&display=swap');",
  },
};

export const DEFAULT_SETTINGS: SiteSettings = {
  siteTitle: 'Travel Bee',
  siteTagline: 'Buzzing through hidden trails, golden beaches, and the sweet flavors of local cultures around the world.',
  footerCopyright: '© 2026 Travel Bee. All rights reserved. Wander with intent, tread with care.',
  logoUrl: '🐝',
  defaultHeroBanner: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1600&q=80',
  themeId: 'sunset-glow',
  fontId: 'clean-modern',
};

export const DEFAULT_POSTS: Post[] = [
  {
    id: 'post-1',
    title: 'Trekking the Hidden Ridges of the Majestic Andes',
    slug: 'trekking-hidden-ridges-andes',
    excerpt: 'An immersive guide to escaping the tourist traps of Cusco and finding pristine high-altitude lakes, towering glacial gaps, and traditional Andean shepherd communities.',
    content: `## The Untouched Path

While Machu Picchu climbs the bucket list of every world traveler, the true spirit of the Andes beats in its silent, high-altitude ridges where no tour buses venture. On a crisp morning in June, with frost dusting my boots, I set off on a semi-charted trail towards the Nevado Ausangate circuit.

What followed was a journey of physical testing and sensory wonder. Breathing thin air at 4,600 meters above sea level shifts your perception. The sky turns an impossible, royal shade of blue, and the snowcaps glow with a brilliant, blinding light.

### The Shepherd Communities of Pacchanta

Three hours into the trek, the modern world dissolved. I came across Pacchanta, a collection of single-room stone dwellings powered by alpine hot springs. Here, alpaca shepherds live in deep synchrony with the mountains (which they refer to as *Apu*—the local Quechua word for sacred mountain spirits).

We sat together on coarse woven blankets. Despite my limited Spanish and their native Quechua, we shared boiled potatoes dipped in mountain salt and hot tea brewed from fresh coca leaves. Their laughter was soft, weathered by ancient Andean wind.

> "The mountain doesn't care about your schedule. It requires your presence." — Don Manuel, Andean Alpaca Shepherd

### High Glacial Lakes: Blue Like Gems

By noon on day two, we crested the Apacheta Pass. Below us lay a string of seven lagoons, colored in varying shades of turquoise, emerald, and dark jade by glacial runoffs. 

\`\`\`
Elevation Checklist:
- Basecamp: 3,800m
- High Pass: 4,850m
- Water Temperature: 2°C (Glacial!)
\`\`\`

If you plan to trace this ridge, preparation is your lifeline. A heavy windproof shell, thermal layers, water filters, and active acclimatization in Cusco for at least three days are non-negotiable.

### Essential Gear for High Andes Treks:
1. **Multi-layer Outerwear:** Wind & waterproof rating of at least 15k.
2. **Robust Trekking Poles:** Your knees will thank you on loose moral gravel screes.
3. **High-Altitude Sleeping Bag:** Nights easily plummet to -10°C.
4. **GPS Beacon:** There is zero cellular coverage for miles.

The Andes teach us humility. To stand at the foot of an ancient glacier, wrapped in silence, is to recognize our fleeting place on this ancient, beautiful planet. Keep wandering!`,
    category: 'Mountains',
    tags: ['Andes', 'Adventure', 'Trekking', 'South America'],
    featuredImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Trekking the Hidden Ridges of the Majestic Andes | Travel Bee Blog',
    seoDescription: 'Escape the tourist traps of Cusco. Discover high-altitude glacial lakes, alpaca shepherd communities, and raw adventure gear tips in our comprehensive guide.',
    seoKeywords: 'Andes survival guide, Ausangate trek, peru trekking, off the grid travel, Cusco mountains',
    createdAt: '2026-06-12T14:30:00Z',
    reads: 245,
    views: 1840,
    author: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      bio: 'Elena is a documentary photographer and alpine nomad. She has spent the last five years documenting indigenous farming tribes across Latin America.',
      role: 'Lead Explorer',
    },
    featured: true,
  },
  {
    id: 'post-2',
    title: 'The Ultimate Budget Guide to Island Hopping in Thailand',
    slug: 'ultimate-budget-guide-island-hopping-thailand',
    excerpt: 'Crystal clear water and dramatic limestone cliffs don\'t have to drain your wallet. Here are actual ferry hacks, secret bungalows, and street food pockets for under $35 a day.',
    content: `## Paradise on a Shoestring

Let's clear up a popular myth: you do not need five-star resorts and luxurious private yachts to fully experience the majestic Andaman Sea. In fact, traveling on a shoestring budget forces you into local longtail boats, humble family run-guesthouses, and remote beaches that are completely inaccessible to luxury cruisers.

For three weeks, I hopped from **Krabi** through the small island rings of **Ko Lanta**, and finally slipped into the quiet corners of **Ko Ngai**. Here is how I did it on a strict daily budget of $35.

### Step 1: Rethink Your Ferry Tickets

Booking island ferries online or from glowing tourist kiosks in Phuket will end up costing you double. Instead, buy your tickets directly from the regional pier office or from a local convenience store owner down the street.

*   **Online booking average price:** 650 THB ($18 USD)
*   **Pier local ticket office price:** 350 THB ($9.50 USD)
*   **Savings:** Fuel for three delicious plates of Pad Thai!

### Hidden Bungalows: Sleep in the Jungle Canopy

Skip the air-conditioned concrete resorts. On islands like Ko Lanta, you can find bamboo eco-chic bungalows located exactly 150 meters back from Klong Khong beach. 

These family-built bungalows cost only 400 THB ($11) per night. They feature mosquito nets, breezy outdoor hammocks, and the comforting rhythm of cicadas humming you to sleep. Plus, you support local families directly rather than multinational resort groups.

### Eating Like a Thai Royal for Pennies

Never walk into a beachfront dining restaurant with English signs and fairy lights unless you want to pay Western prices. Follow the local motorbikes to the sub-streets near the island mosques or temples.

\`\`\`
A Perfect $4 Daily Menu:
- Breakfast: Sticky Sweet Mango Rice from a street cart (50 THB)
- Lunch: Hot & Sour Tom Yum soup from a village market (80 THB)
- Dinner: Fresh Grilled Garlic Squid with holy basil at the pier (100 THB)
\`\`\`

Look for stalls with standard metallic tables, filled with schoolteachers or fishermen. That is where you will taste the real herbal fire of genuine Southern Thai spices.

### Safety and Coral Preservation Note

If you hire a local longtail boat captain (usually 1,500 THB for a whole day split among 4 friends), instruct them to **never anchor near live coral reefs**. Use mooring buoys or drift-fish. Travel Bee advocates for zero-trace travels: take your plastic bottles back to the main mainland and always wear reef-safe mineral sunscreen!`,
    category: 'Budget Travel',
    tags: ['Thailand', 'Islands', 'Budget Travel', 'Backpacking'],
    featuredImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Ultimate Budget Guide to Island Hopping Thailand for Under $35 A Day',
    seoDescription: 'Save money while enjoying crystal clear waters. Actual ferry lifehacks, jungle bungalows, and local Southern Thai street food markets for backpackers.',
    seoKeywords: 'Thailand budget islands, Ko Lanta cheap travel, Thailand backpacking itinerary, Andaman sea on a budget',
    createdAt: '2026-06-15T09:15:00Z',
    reads: 412,
    views: 2980,
    author: {
      name: 'Kai Marcus',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      bio: 'Kai has backpacked over 45 countries with just a 40L pack. He writes practical, bare-bones budgets for nomads who want to stretch their funds further.',
      role: 'Budget Analyst',
    },
    featured: false,
  },
  {
    id: 'post-3',
    title: "Savoring the Street Flavors of Tokyo's Secret Night Alleys",
    slug: 'savoring-street-flavors-tokyo-night-alleys',
    excerpt: 'Step away from the flashy Michelin stars. Guide to finding the best smoky Yakitori, thick Tonkotsu Raman, and standing sake bars hidden in Tokyos historic Yokocho corridors.',
    content: `## Beyond the Soft Glow of Neon

Tokyo is a city of layers. Above you, shimmering digital billboards tower fifty stories high. But at street level, tucked under rusty train tracks and framed by hanging paper lanterns, lies a completely different universe: the **Yokocho** (historic narrow bar alleys).

Here, chefs operate out of spaces barely larger than a walk-in closet, serving culinary recipes perfected over generations to a handful of patrons squeezed onto wooden stools.

### Golden Gai vs. Omoide Yokocho

While Shinjuku's **Golden Gai** is famous for its miniature thematic bars, neighboring **Omoide Yokocho** (cozily nicknamed *Memory Lane*) is the ultimate sanctuary for smoky street foods. 

As you squeeze through the narrow corridor, smoke from charcoal grills curls past your eyes, carrying the sweet, deeply umami aroma of sizzling chicken skewers and sweet soy sauce.

### What to Order: A Yokocho Survival Kit

If you find yourself sitting shoulder-to-shoulder with tired local salarymen, ordering can feel intimidating if you do not speak fluent Japanese. Do not worry. Pointing with a friendly smile, or saying **"Omakase"** (trusting the chef's selection), works miracles.

1.  **Negima:** Chicken thigh skewers layered with crisp Japanese leeks, cooked over prized white oak bins (*binchotan*).
2.  **Kushikatsu:** Deep-fried golden skewers of seasonal lotus roots, quail eggs, and tender pork loin.
3.  **Highball:** Draft whiskey mixed with icy, sparkling club soda and a fresh squeeze of lemon—the staple drink of the Tokyo working class.

### The Standing Bar (Tachinomian) Etiquette

For a truly historic culture swap, walk into a *Tachinomi* (standing bar) near the Yurakucho train tracks. There are three key golden guidelines:

*   **Cash is King:** Keep a stack of ¥1,000 coins on the counter. The staff will take the correct amount for every dish served.
*   **Share Space:** Keep your elbows close to your sides. If a new guest enters, slide over to welcome them.
*   **Drink and Go:** Standing bars are transitional spaces. Have two drinks, a quick snack, and leave room for the next traveler.

These narrow, charcoal-infused alleys carry the true heartbeat of the city. Away from commercial glossy malls, they offer a warm, greasy, laughing space where the hard barriers of Japanese society momentarily fade behind sake glass clinks.`,
    category: 'Food',
    tags: ['Tokyo', 'Japan', 'Street Food', 'Culinary Travel'],
    featuredImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Best Tokyo Yokocho Street Food Guide | Historic Night Alleys Travel Bee',
    seoDescription: 'Guide to finding the best smoky Yakitori, Kushikatsu, and historic standing sake bars hidden in Tokyos narrow Shinjuku and Yurakucho alleys.',
    seoKeywords: 'Tokyo yokocho guide, Shinjuku memory lane, Tokyo standing bar etiquette, Tokyo cheap street food',
    createdAt: '2026-06-16T18:45:00Z',
    reads: 320,
    views: 2450,
    author: {
      name: 'Yuki Sato',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
      bio: 'Yuki is a culinary travel writer raised between Kyoto and San Francisco. She believes the best way to understand a nation is to eat its humblest, oldest recipes.',
      role: 'Culinary Nomad',
    },
    featured: false,
  },
];

export const MOCK_REVIEWS_STATS = {
  views: 7270,
  reads: 977,
  subscribers: 184,
  popularCategories: [
    { name: 'Mountains', count: 1840 },
    { name: 'Budget Travel', count: 2980 },
    { name: 'Food', count: 2450 },
  ],
};

export const INSTAGRAM_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=250&h=250&q=80', alt: 'Sunset Canoe ride' },
  { url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=250&h=250&q=80', alt: 'Map and camera planning travel' },
  { url: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=250&h=250&q=80', alt: 'Bright van camper' },
  { url: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=250&h=250&q=80', alt: 'Golden fields of Tuscany' },
  { url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=250&h=250&q=80', alt: 'Red desert highway caravan' },
  { url: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=250&h=250&q=80', alt: 'Hikers sitting on mountain peak' },
];

export const DEFAULT_COMMENTS: Comment[] = [
  {
    id: 'comm-1',
    postId: 'post-1',
    authorName: 'Marcus Aurelius',
    authorEmail: 'marcus@philosophy.org',
    content: 'An incredible read! The Ausangate loop is indeed rough but Ausangate’s seven lakes are jaw-dropping. Thanks for the Coca-tea tip, will pack some.',
    createdAt: '2026-06-13T16:00:00Z',
  },
  {
    id: 'comm-2',
    postId: 'post-1',
    authorName: 'Sarah Higgins',
    authorEmail: 'sarah@backpacks.co.uk',
    content: 'I had the absolute pleasure of staying in Pacchanta village last November! The thermal pools with the view of the star-lit Ausangate peak is a memory I will cherish for life.',
    createdAt: '2026-06-14T08:24:00Z',
  },
  {
    id: 'comm-3',
    postId: 'post-2',
    authorName: 'Jean-Pierre',
    authorEmail: 'jp@travelworld.fr',
    content: 'Love the detailed breakdown of THB costs! Too many travel blogs give vague estimates, seeing actual ferry prices helps so much. Subscribed!',
    createdAt: '2026-06-16T10:15:00Z',
  },
];
