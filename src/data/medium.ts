import sanitizeHtml from 'sanitize-html';

export type MediumPost = { id: string; title: string; url: string; date: string; html: string; cats: string[]; min: number };

const FEED = 'https://medium.com/feed/@senaecelik';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const DIR = join(process.cwd(), 'src', 'data', 'cache');
const CACHE = join(DIR, 'medium.json');
const readCache = () => { try { return JSON.parse(readFileSync(CACHE, 'utf8')); } catch { return []; } };
const writeCache = (v: unknown[]) => { try { mkdirSync(DIR, { recursive: true }); writeFileSync(CACHE, JSON.stringify(v, null, 1)); } catch {} };
let cache: Promise<MediumPost[]> | null = null;

export const postId = (url: string): string | null => {
  const m = url.split('?')[0].match(/-([0-9a-f]{12})\/?$/);
  return m ? m[1] : null;
};

const clean = (html: string) =>
  sanitizeHtml(html.replace(/<img[^>]+medium\.com\/_\/stat[^>]*>/g, ''), {
    allowedTags: ['p', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'ul', 'ol', 'li', 'a', 'img', 'figure', 'figcaption', 'pre', 'code', 'strong', 'em', 'b', 'i', 'hr', 'br', 'sup', 'sub'],
    allowedAttributes: { a: ['href'], img: ['src', 'alt'] },
    allowedSchemes: ['https', 'http', 'mailto'],
    transformTags: {
      a: (tag, attribs) => ({ tagName: 'a', attribs: { href: attribs.href || '#', target: '_blank', rel: 'noopener' } }),
      img: (tag, attribs) => ({ tagName: 'img', attribs: { src: attribs.src || '', alt: attribs.alt || '', loading: 'lazy', referrerpolicy: 'no-referrer' } }),
    },
  });

async function fetchPosts(): Promise<MediumPost[]> {
  try {
    const res = await fetch(FEED, { headers: { 'user-agent': 'Mozilla/5.0 (portfolio build)' } });
    if (!res.ok) return [];
    const xml = await res.text();
    return xml
      .split('<item>')
      .slice(1)
      .map((it) => {
        const pick = (re: RegExp) => (it.match(re)?.[1] ?? '').trim();
        const url = pick(/<link>(.*?)<\/link>/).split('?')[0];
        const id = postId(url);
        if (!id) return null;
        const html = clean(pick(/<content:encoded><!\[CDATA\[(.*?)\]\]><\/content:encoded>/s));
        const cats = [...it.matchAll(/<category><!\[CDATA\[(.*?)\]\]><\/category>/g)].map((m) => m[1]);
        const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
        return {
          id,
          title: pick(/<title><!\[CDATA\[(.*?)\]\]><\/title>/s),
          url,
          date: pick(/<pubDate>(.*?)<\/pubDate>/),
          html,
          cats,
          min: Math.max(1, Math.round(words / 200)),
        };
      })
      .filter((p): p is MediumPost => !!p);
  } catch {
    return [];
  }
}

async function load(): Promise<MediumPost[]> {
  const fresh = await fetchPosts();
  if (fresh.length) { writeCache(fresh); return fresh; }
  return readCache();
}

export const getPosts = () => (cache ??= load());
