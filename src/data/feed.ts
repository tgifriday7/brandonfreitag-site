/*
  The newest Work That Holds essay, read from the publication's feed once
  per build. If the feed cannot be read, the build uses fallbackNewest and
  never fails over it. The page shows what was newest at the last deploy;
  .github/workflows/rebuild.yml redeploys on publishing days once its
  deploy hook is set.
*/
import { fallbackNewest } from './essays';

const FEED = 'https://www.workthatholds.com/feed';

const decode = (s: string) =>
  s
    .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();

const tag = (item: string, name: string) => {
  const m = item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
};

export interface Newest {
  title: string;
  url: string;
  date: string; // ISO day
}

export async function newestEssay(): Promise<Newest> {
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map((m) => {
        const d = new Date(tag(m[1], 'pubDate'));
        return {
          title: tag(m[1], 'title'),
          url: tag(m[1], 'link'),
          date: isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10),
        };
      })
      .filter((e) => e.title && e.url && e.date)
      .sort((a, b) => b.date.localeCompare(a.date));
    if (!items.length) throw new Error('no items');
    return items[0];
  } catch (err) {
    console.warn(`[feed] ${FEED} unreadable, using the fallback: ${(err as Error).message}`);
    return fallbackNewest;
  }
}
