export interface Author {
  name: string;
  avatar: string;
  bio: string;
  role: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // Markdown or Rich Text
  category: 'Beach' | 'Mountains' | 'Food' | 'Budget Travel' | string;
  tags: string[];
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  createdAt: string;
  reads: number;
  views: number;
  author: Author;
  featured?: boolean;
}

export interface SiteSettings {
  siteTitle: string;
  siteTagline: string;
  footerCopyright: string;
  logoUrl: string;
  defaultHeroBanner: string;
  themeId: 'sunset-glow' | 'alpine-mist' | 'coastal-breeze';
  fontId: 'clean-modern' | 'editorial-serif' | 'tech-geometric';
}

export interface Comment {
  id: string;
  postId: string;
  authorName: string;
  authorEmail: string;
  content: string;
  createdAt: string;
}

export interface Subscriber {
  id: string;
  email: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface ThemePreset {
  id: string;
  name: string;
  primaryBg: string; // Tailwind class
  primaryText: string;
  accentBg: string;
  accentHoverBg: string;
  accentText: string;
  accentBorder: string;
  cardBg: string;
  heroOverlay: string;
  taglineGradient: string;
}

export interface FontPreset {
  id: string;
  name: string;
  headingFont: string; // Google font family classes
  bodyFont: string;
  googleImport: string;
}
