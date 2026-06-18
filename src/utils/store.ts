import { Post, SiteSettings, Comment, Subscriber, ContactMessage } from '../types';
import { DEFAULT_POSTS, DEFAULT_SETTINGS, DEFAULT_COMMENTS } from '../data/defaultPosts';

const KEYS = {
  POSTS: 'travelbee_posts',
  SETTINGS: 'travelbee_settings',
  COMMENTS: 'travelbee_comments',
  SUBSCRIBERS: 'travelbee_subscribers',
  CONTACT_MESSAGES: 'travelbee_messages',
};

export function getPosts(): Post[] {
  const data = localStorage.getItem(KEYS.POSTS);
  if (!data) {
    localStorage.setItem(KEYS.POSTS, JSON.stringify(DEFAULT_POSTS));
    return DEFAULT_POSTS;
  }
  return JSON.parse(data);
}

export function savePosts(posts: Post[]): void {
  localStorage.setItem(KEYS.POSTS, JSON.stringify(posts));
}

export function getSettings(): SiteSettings {
  const data = localStorage.getItem(KEYS.SETTINGS);
  if (!data) {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
    return DEFAULT_SETTINGS;
  }
  return JSON.parse(data);
}

export function saveSettings(settings: SiteSettings): void {
  localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
}

export function getComments(): Comment[] {
  const data = localStorage.getItem(KEYS.COMMENTS);
  if (!data) {
    localStorage.setItem(KEYS.COMMENTS, JSON.stringify(DEFAULT_COMMENTS));
    return DEFAULT_COMMENTS;
  }
  return JSON.parse(data);
}

export function saveComments(comments: Comment[]): void {
  localStorage.setItem(KEYS.COMMENTS, JSON.stringify(comments));
}

export function getSubscribers(): Subscriber[] {
  const data = localStorage.getItem(KEYS.SUBSCRIBERS);
  if (!data) {
    // Generate initial subscribers
    const initialSubscribers: Subscriber[] = [
      { id: 'sub-1', email: 'hello@traveler.com', createdAt: '2026-06-01T12:00:00Z' },
      { id: 'sub-2', email: 'wander@gold.net', createdAt: '2026-06-10T08:30:00Z' },
    ];
    localStorage.setItem(KEYS.SUBSCRIBERS, JSON.stringify(initialSubscribers));
    return initialSubscribers;
  }
  return JSON.parse(data);
}

export function saveSubscribers(subs: Subscriber[]): void {
  localStorage.setItem(KEYS.SUBSCRIBERS, JSON.stringify(subs));
}

export function addSubscriber(email: string): string {
  const subs = getSubscribers();
  if (subs.some(s => s.email.toLowerCase() === email.toLowerCase())) {
    return 'already_subscribed';
  }
  const newSub: Subscriber = {
    id: `sub-${Date.now()}`,
    email,
    createdAt: new Date().toISOString(),
  };
  subs.push(newSub);
  saveSubscribers(subs);
  return 'subscribed';
}

export function getMessages(): ContactMessage[] {
  const data = localStorage.getItem(KEYS.CONTACT_MESSAGES);
  if (!data) {
    return [];
  }
  return JSON.parse(data);
}

export function addContactMessage(name: string, email: string, subject: string, message: string): void {
  const msgs = getMessages();
  const newMsg: ContactMessage = {
    id: `msg-${Date.now()}`,
    name,
    email,
    subject,
    message,
    createdAt: new Date().toISOString(),
  };
  msgs.push(newMsg);
  localStorage.setItem(KEYS.CONTACT_MESSAGES, JSON.stringify(msgs));
}
