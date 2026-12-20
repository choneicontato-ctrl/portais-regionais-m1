import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.join(process.cwd(), 'data');
fs.mkdirSync(dataDir, { recursive: true });

const FEEDS = [
  { url: 'https://g1.globo.com/rss/g1/go/goias/', source: 'G1 Goiás', sourceUrl: 'https://g1.globo.com/go/goias/', cat: 'Goiás', state: 'go' },
  { url: 'https://g1.globo.com/rss/g1/mt/mato-grosso/', source: 'G1 Mato Grosso', sourceUrl: 'https://g1.globo.com/mt/mato-grosso/', cat: 'Agronegócio', state: 'mt' },
  { url: 'https://g1.globo.com/rss/g1/to/tocantins/', source: 'G1 Tocantins', sourceUrl: 'https://g1.globo.com/to/tocantins/', cat: 'Regional', state: 'to' },
  { url: 'https://g1.globo.com/rss/g1/economia/agronegocios', source: 'Globo Rural / G1 Agro', sourceUrl: 'https://g1.globo.com/economia/agronegocios/', cat: 'Agro', state: 'all' },
  { url: 'https://agenciabrasil.ebc.com.br/rss/economia/feed.xml', source: 'Agência Brasil (EBC)', sourceUrl: 'https://agenciabrasil.ebc.com.br/economia', cat: 'Economia', state: 'all' },
  { url: 'https://agenciabrasil.ebc.com.br/rss/politica/feed.xml', source: 'Agência Brasil (EBC)', sourceUrl: 'https://agenciabrasil.ebc.com.br/politica', cat: 'Política', state: 'all' },
];

const BAD_IMG = /logo-agenciabrasil|\.svg|1x1|ebc\.(png|gif)|CAPA\.png|Banner-Site|unsplash\.com/i;
const isValidImg = (u = '') => /^https?:\/\//i.test(u) && !BAD_IMG.test(u);

const decodeHtml = (s = '') =>
  String(s)
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&amp;/gi, '&')
    .replace(/&nbsp;/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const slugify = (s = '') =>
  String(s)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);

async function parseRss(feed) {
  try {
    const res = await fetch(feed.url, { headers: { 'User-Agent': 'M1-Regional-Bot/1.0' } });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 14);
    const out = [];
    for (const m of items) {
      const block = m[1];
      const title = decodeHtml((block.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>|<title>([\s\S]*?)<\/title>/i) || [])[1] || (block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
      const link = ((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '').trim();
      const descRaw = (block.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>|<description>([\s\S]*?)<\/description>/i) || [])[1] || '';
      const imgMatch =
        block.match(/<media:content[^>]+url="([^"]+)"/i) ||
        block.match(/<enclosure[^>]+url="([^"]+)"/i) ||
        block.match(/<imagem-destaque>([^<]+)<\/imagem-destaque>/i) ||
        descRaw.match(/<img[^>]+src="([^"]+)"/i);
      const image = imgMatch ? imgMatch[1].trim() : '';
      if (!title || !isValidImg(image)) continue;
      const pubRaw = ((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '').trim();
      const pubDate = pubRaw ? new Date(pubRaw) : new Date();
      const iso = Number.isNaN(pubDate.getTime()) ? new Date().toISOString() : pubDate.toISOString();
      const slug = slugify(title);
      if (!slug) continue;
      out.push({
        slug,
        title,
        description: decodeHtml(descRaw).slice(0, 220) || title,
        category: feed.cat,
        image,
        source: feed.source,
        sourceUrl: link || feed.sourceUrl,
        publishedAt: iso.split('T')[0],
        publishedIso: iso,
        state: feed.state,
      });
    }
    return out;
  } catch {
    return [];
  }
}

const allFetched = (await Promise.all(FEEDS.map(parseRss))).flat();
const outPath = path.join(dataDir, 'news-pool.json');
const prev = fs.existsSync(outPath) ? JSON.parse(fs.readFileSync(outPath, 'utf8').replace(/^\uFEFF/, '')) : [];
const map = new Map();
for (const item of [...allFetched, ...prev]) {
  if (item?.slug && item?.title && isValidImg(item?.image) && !map.has(item.slug)) {
    map.set(item.slug, item);
  }
}
const merged = [...map.values()]
  .sort((a, b) => new Date(b.publishedIso).getTime() - new Date(a.publishedIso).getTime())
  .slice(0, 90);

fs.writeFileSync(outPath, JSON.stringify(merged, null, 2));
console.log(`Synced ${merged.length} real-photo regional news items.`);
