import fs from 'node:fs';
import path from 'node:path';

const sites = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'sites.json'), 'utf8'));
const poolPath = path.join(process.cwd(), 'data', 'news-pool.json');
const newsPool = fs.existsSync(poolPath) ? JSON.parse(fs.readFileSync(poolPath, 'utf8').replace(/^\uFEFF/, '')) : [];

const STOREFRONT_BASE = 'https://collshp.com/tradicaoagronegocio?view=storefront';
const PESCADOR_BASE = 'https://pescador-raiz-six.vercel.app/';
const INDEXNOW_KEY = '4f8a2c9e1b7d3a6f5e0c8d2a9b4e7f1c';
const ADSENSE_ID = 'ca-pub-9496112845527598';
const GSC_META = 'ykKJG_ia--MXlgVjE9WdEIVYh3yw3YnrN5ENlqCPX0E';
const BING_META = '088DE7E39F115B8D192E6809D85F0D91';
const PINTEREST_META = 'a6828acd65335c6022b7104037225c99';

const SERVICE_CATS = [
  { icon: '🚨', name: 'Emergência 24h', query: 'Policia Militar Delegacia Bombeiros SAMU' },
  { icon: '🏥', name: 'Hospitais e UBS', query: 'Hospital Posto de Saude UBS' },
  { icon: '💊', name: 'Farmácias', query: 'Farmacia Drogaria' },
  { icon: '🏨', name: 'Hotéis e Pousadas', query: 'Hotel Pousada' },
  { icon: '🛒', name: 'Supermercados', query: 'Supermercado Acougue Padaria' },
  { icon: '🔥', name: 'Gás e Água', query: 'Distribuidora de Gas Agua' },
  { icon: '🏦', name: 'Bancos e Lotéricas', query: 'Banco Loterica Caixa Banco do Brasil' },
  { icon: '🏛️', name: 'Órgãos Públicos', query: 'Prefeitura Camara Forum Cartorio' },
  { icon: '🚜', name: 'Agropecuária', query: 'Agropecuaria Casa do Fazendeiro Racoes' },
  { icon: '🐾', name: 'Pet Shop & Vet', query: 'Pet Shop Clinica Veterinaria' },
  { icon: '⛽', name: 'Postos e Oficinas', query: 'Posto Combustivel Oficina Mecanica' },
  { icon: '⛪', name: 'Igrejas e Ação Social', query: 'Igreja CRAS Assistencia Social' },
];

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

for (const site of sites) {
  const siteUrl = `https://${site.slug}.pages.dev`;
  const outDir = path.join(process.cwd(), 'dist', site.slug);
  fs.mkdirSync(outDir, { recursive: true });

  const articles = newsPool.filter((n) => n.state === site.rssState || n.state === 'all').slice(0, 24);
  const lead = articles[0] || {
    slug: 'guia-regional',
    title: `${site.name}: Notícias, Serviços e Agronegócio em ${site.city} - ${site.state}`,
    description: `Acompanhe informações locais, mapa completo de serviços e oportunidades para produtores rurais e pescadores de ${site.city} - ${site.state}.`,
    category: 'Regional',
    image: 'https://goias.gov.br/wp-content/uploads/2026/12/SECOM_AGRO_E_SOCIAL_E_AGRO_E_SOCIAL.1_JOVEM_POR_HEGON_CORREA_E_JR_GUIMARAES-1024x683-1.jpeg',
    source: site.name,
    sourceUrl: siteUrl,
    publishedAt: new Date().toISOString().split('T')[0],
  };

  const shopeeUrl = (med) => `${STOREFRONT_BASE}&utm_source=${encodeURIComponent(site.slug)}&utm_medium=${encodeURIComponent(med)}`;
  const pescaUrl = (med) => `${PESCADOR_BASE}?utm_source=${encodeURIComponent(site.slug)}&utm_medium=${encodeURIComponent(med)}`;

  const css = `:root{--olive:#244A19;--olive-deep:#193511;--gold:#FACC15;--bg:#FFFFFF;--text:#171717;--muted:#525252;--border:#E5E7EB;--ease:cubic-bezier(0.165,0.84,0.44,1)}
@view-transition{navigation:auto}html{scroll-behavior:smooth}*{box-sizing:border-box}
body{margin:0;font-family:'Inter',system-ui,sans-serif;background:var(--bg);color:var(--text);line-height:1.55;-webkit-font-smoothing:antialiased}
#ux-read-bar{position:fixed;top:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,#FACC15,#4ADE80);transform-origin:0 50%;transform:scaleX(0);will-change:transform;z-index:9999;pointer-events:none}
.container{max-width:1180px;margin:0 auto;padding:0 16px}
.hdr{background:linear-gradient(180deg,#2D5A20,var(--olive));color:#fff;border-bottom:3px solid var(--gold);padding:12px 0}
.hdr-in{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:12px;text-decoration:none;color:#fff}
.m1-badge{background:#15803D;border:2px solid var(--gold);color:#FEF08A;font-weight:900;font-size:1.35rem;padding:4px 11px;border-radius:6px}
.nav{background:var(--olive-deep);position:sticky;top:0;z-index:50}
.nav-in{display:flex;gap:16px;overflow-x:auto;padding:9px 16px;align-items:center}
.nav a{color:#fff;text-decoration:none;font-size:.78rem;font-weight:800;text-transform:uppercase;white-space:nowrap}
.nav a:hover{color:var(--gold)}
.hero{position:relative;border-radius:6px;overflow:hidden;height:340px;margin:16px 0;display:block;text-decoration:none;background:#111}
.hero img{width:100%;height:100%;object-fit:cover;display:block}
.hero-ov{position:absolute;inset:0;background:linear-gradient(180deg,transparent 25%,rgba(12,24,10,.92) 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:22px;color:#fff}
.tag{display:inline-block;background:var(--gold);color:#14280E;font-size:.7rem;font-weight:900;padding:3px 9px;border-radius:3px;text-transform:uppercase;align-self:flex-start}
.sales{background:linear-gradient(135deg,#173310,#244D19);border:2px solid var(--gold);border-radius:8px;padding:18px;margin:20px 0;color:#fff}
.sales-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}
.sale-card{background:#fff;color:var(--text);border-radius:7px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}
.btn{display:inline-flex;align-items:center;justify-content:center;padding:10px 15px;border-radius:6px;font-weight:800;font-size:.86rem;text-decoration:none;transition:transform .18s var(--ease)}
.btn:active{transform:scale(0.98)}
.btn-green{background:#15803D;color:#fff}.btn-gold{background:var(--gold);color:#14280E}.btn-out{border:1px solid var(--olive);color:var(--olive);background:#fff}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:14px 0}
.card{border:1px solid var(--border);border-radius:5px;overflow:hidden;background:#fff;text-decoration:none;color:var(--text);display:flex;flex-direction:column;transition:transform .18s var(--ease)}
.card:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(0,0,0,.08)}
.card img{width:100%;height:140px;object-fit:cover}
.card-b{padding:11px;display:flex;flex-direction:column;gap:6px;flex:1}
.maps-card{border:1px solid var(--border);border-radius:5px;padding:13px;background:#fff;display:flex;flex-direction:column;justify-content:space-between;gap:8px}
.footer{background:#111F0D;color:#D7E2D4;margin-top:36px;padding:24px 0;font-size:.82rem;border-top:4px solid var(--gold)}
@media(max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}.sales-grid{grid-template-columns:1fr}}
@media(max-width:560px){.grid{grid-template-columns:1fr}}`;

  fs.writeFileSync(path.join(outDir, 'styles.css'), css);

  const seasonBannerHtml = (() => {
    const sp = path.join(process.cwd(), 'calendario-sazonal.json');
    if (!fs.existsSync(sp)) return '';
    const list = JSON.parse(fs.readFileSync(sp, 'utf8').replace(/^\uFEFF/, ''));
    const md = new Date().toISOString().slice(5, 10);
    const ev = list.find((x) => x.start <= x.end ? (md >= x.start && md <= x.end) : (md >= x.start || md <= x.end));
    if (!ev || !Array.isArray(ev.products) || !ev.products.length) return '';
    return `<section style="margin:14px 0 8px;padding:14px 16px;border-radius:8px;background:linear-gradient(135deg,#173310,#244D19);border:2px solid var(--gold);color:#fff;"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;"><strong style="color:var(--gold);font-size:.82rem;">📅 ${esc(ev.badge)}</strong><small style="opacity:.88;">${esc(ev.title)}</small></div><div class="grid" style="margin:0;">${ev.products.map((p) => `<article class="card"><img src="${esc(p.foto)}" alt="${esc(p.titulo)}" style="height:150px;object-fit:contain;background:#fff;padding:8px;" loading="lazy"><div class="card-b"><span class="tag" style="background:#EEF5EB;color:#244A19;">${esc(p.categoria)}</span><strong style="font-size:.84rem;color:#111;">${esc(p.titulo)}</strong><a class="btn btn-green" style="margin-top:auto;" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer sponsored nofollow">${esc(ev.cta)} &nearr;</a></div></article>`).join('')}</div></section>`;
  })();

  const layout = (title, desc, canon, body, extra = '') => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <meta name="google-site-verification" content="${GSC_META}"><meta name="msvalidate.01" content="${BING_META}"><meta name="p:domain_verify" content="${PINTEREST_META}">
  <link rel="canonical" href="${siteUrl}${canon}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="shortcut icon" href="/favicon.svg">
  <link rel="stylesheet" href="/styles.css">
  <script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
  ${extra}
  <script async src="https://www.googletagmanager.com/gtag/js?id=${site.ga4Id}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.ga4Id}');</script>
</head>
<body>
  <div id="ux-read-bar" aria-hidden="true"></div>
  <header class="hdr"><div class="container hdr-in">
    <a class="brand" href="/"><span class="m1-badge">M1</span><div><strong style="font-size:1.3rem;">${esc(site.name)}</strong><br><small style="color:#FEF08A;">Informação em tempo real • ${esc(site.city)} - ${esc(site.state)}</small></div></a>
    <div id="clima-box" style="font-weight:800;color:#FEF08A;font-size:1.05rem;">☀️ ${esc(site.city)} - ${esc(site.state)}</div>
  </div></header>
  <nav class="nav"><div class="container nav-in">
    <a href="/">Início</a><a href="/#noticias">Notícias</a><a href="/#ofertas-agro">Ofertas Agro &amp; Pesca</a><a href="/#servicos">Google Maps</a><a href="/#regioes">Região 300 km</a><a href="/sobre">Sobre</a>
  </div></nav>
  <main class="container">${seasonBannerHtml}${body}</main>
  <footer class="footer"><div class="container">
    <strong>${esc(site.name)}</strong> • Notícias verificadas com crédito à fonte oficial e guia de serviços em ${esc(site.city)} - ${esc(site.state)}.<br>
    <small><a href="/sobre" style="color:#FEF08A;">Sobre</a> · <a href="/privacidade" style="color:#FEF08A;">Privacidade</a> · <a href="/contato" style="color:#FEF08A;">Contato</a></small>
  </div></footer>
  <script>
    fetch('https://api.open-meteo.com/v1/forecast?latitude=${site.lat}&longitude=${site.lon}&current=temperature_2m&timezone=America%2FSao_Paulo')
      .then(r=>r.json()).then(d=>{if(d&&d.current&&typeof d.current.temperature_2m==='number'){document.getElementById('clima-box').textContent='☀️ '+Math.round(d.current.temperature_2m)+'°C · ${esc(site.city)}-${esc(site.state)}';}}).catch(()=>{});
    (function(){var rb=document.getElementById('ux-read-bar'),tk=false;window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){var sy=scrollY||0,mx=Math.max(1,document.documentElement.scrollHeight-innerHeight);if(rb)rb.style.transform='scaleX('+Math.min(1,sy/mx).toFixed(4)+')';tk=false;});}},{passive:true});})();
  </script>
</body></html>`;

  const salesHtml = `<section class="sales" id="ofertas-agro">
    <strong>🇧🇷 OFERTAS DO CAMPO &amp; PESCA EM ${esc(site.city.toUpperCase())}</strong>
    <div class="sales-grid">
      <div class="sale-card"><div><strong>🚜 Vitrine Shopee Agro &amp; Pesca (+150 Itens)</strong><p style="margin:6px 0;font-size:.86rem;color:#444;">Bombas solares, ferramentas, cerca elétrica e equipamentos rurais com entrega em ${esc(site.city)} - ${esc(site.state)}.</p></div><a class="btn btn-green" href="${shopeeUrl('arena')}" target="_blank" rel="nofollow sponsored noopener">Ver Vitrine Agro &rarr;</a></div>
      <div class="sale-card"><div><strong>🎣 Pescador Raiz — Massas, Iscas &amp; Segredos</strong><p style="margin:6px 0;font-size:.86rem;color:#444;">Receitas testadas e técnicas para aumentar suas capturas nos rios e lagos da região.</p></div><a class="btn btn-gold" href="${pescaUrl('arena')}" target="_blank" rel="nofollow sponsored noopener">Acessar Pescador Raiz &rarr;</a></div>
    </div>
  </section>`;

  const homeHtml = `
    <a class="hero" href="/${articles.length ? lead.slug : 'sobre'}">
      <img src="${esc(lead.image)}" alt="${esc(lead.title)}" fetchpriority="high">
      <div class="hero-ov"><span class="tag">${esc(lead.category)}</span><h1 style="margin:8px 0 4px;font-size:clamp(1.3rem,2.4vw,1.8rem);">${esc(lead.title)}</h1><small style="color:#FEF08A;">Fonte: ${esc(lead.source)}</small></div>
    </a>
    ${salesHtml}
    <h2 id="noticias" style="border-left:5px solid var(--gold);padding-left:10px;color:var(--olive);">ÚLTIMAS NOTÍCIAS VERIFICADAS</h2>
    <div class="grid">
      ${articles.slice(1, 13).map((a) => `<a class="card" href="/${a.slug}"><img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy"><div class="card-b"><span class="tag" style="background:#EEF5EB;color:#244A19;">${esc(a.category)}</span><strong style="font-size:.88rem;">${esc(a.title)}</strong><small style="color:#666;margin-top:auto;">📌 ${esc(a.source)}</small></div></a>`).join('')}
    </div>
    <h2 id="servicos" style="border-left:5px solid var(--gold);padding-left:10px;color:var(--olive);margin-top:28px;">GUIA ${esc(site.city.toUpperCase())} - ${esc(site.state)} NO GOOGLE MAPS</h2>
    <div class="grid">
      ${SERVICE_CATS.map((c) => `<div class="maps-card"><strong>${c.icon} ${esc(c.name)}</strong><a class="btn btn-out" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.query} ${site.city} ${site.state}`)}" target="_blank" rel="noopener">📍 Ver no Maps &rarr;</a></div>`).join('')}
    </div>
    <h2 id="regioes" style="border-left:5px solid var(--gold);padding-left:10px;color:var(--olive);margin-top:28px;">CIDADES DA REGIÃO (RAIO 300 KM)</h2>
    <div class="grid">
      ${site.nearby.map((nb) => `<div class="maps-card"><strong>📍 ${esc(nb)}</strong><a class="btn btn-out" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(nb)}" target="_blank" rel="noopener">Abrir no Maps &rarr;</a></div>`).join('')}
    </div>
  `;

  fs.writeFileSync(path.join(outDir, 'index.html'), layout(`${site.name} | Notícias, Serviços e Agro em ${site.city} - ${site.state}`, `Notícias reais, guia completo no Google Maps e ofertas agro/pesca em ${site.city} - ${site.state}.`, '/', homeHtml));

  const urls = ['/', '/sobre', '/privacidade', '/contato'];
  for (const a of articles) {
    urls.push(`/${a.slug}`);
    const schema = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'NewsArticle', headline: a.title, image: [a.image], datePublished: a.publishedIso, author: { '@type': 'Organization', name: a.source, url: a.sourceUrl } })}</script>`;
    const artBody = `<p style="margin-top:16px;"><a href="/">&larr; Voltar para ${esc(site.name)}</a></p><article><span class="tag">${esc(a.category)}</span><h1>${esc(a.title)}</h1><p><small>Fonte Oficial: <a href="${esc(a.sourceUrl)}" target="_blank" rel="noopener nofollow">${esc(a.source)} &nearr;</a> (${esc(a.publishedAt)})</small></p><img src="${esc(a.image)}" alt="${esc(a.title)}" style="width:100%;max-height:420px;object-fit:cover;border-radius:6px;"><p style="font-size:1.05rem;line-height:1.7;">${esc(a.description)}</p><p><a class="btn btn-green" href="${esc(a.sourceUrl)}" target="_blank" rel="noopener nofollow">Ler matéria completa na fonte oficial &rarr;</a></p></article>${salesHtml}`;
    fs.writeFileSync(path.join(outDir, `${a.slug}.html`), layout(`${a.title} | ${site.name}`, a.description, `/${a.slug}`, artBody, schema));
  }

  for (const sp of [
    { s: 'sobre', t: `Sobre | ${site.name}`, b: `<h1>Sobre o ${esc(site.name)}</h1><p>Portal regional de notícias verificadas, mapas de serviços e apoio ao agronegócio em ${esc(site.city)} - ${esc(site.state)}.</p>` },
    { s: 'privacidade', t: `Privacidade | ${site.name}`, b: `<h1>Política de Privacidade</h1><p>Métricas agregadas via Google Analytics 4 em conformidade com a LGPD.</p>` },
    { s: 'contato', t: `Contato | ${site.name}`, b: `<h1>Contato</h1><p>Redação e anúncios: <strong>chonei.contato@gmail.com</strong></p>` },
  ]) {
    fs.writeFileSync(path.join(outDir, `${sp.s}.html`), layout(sp.t, sp.t, `/${sp.s}`, `<article style="margin:24px 0;">${sp.b}</article>`));
  }

  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${siteUrl}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
{ const _nc=[['#39FF14','#00F5FF'],['#00F5FF','#FF10F0'],['#FF10F0','#FFE600'],['#FFE600','#39FF14'],['#FF5E00','#FFE600'],['#00FF9D','#00F5FF']][Math.abs(site.slug.length)%6]; const _lb=((site.short||site.name||'M1').replace(/[^A-Za-z0-9]/g,'').slice(0,2).toUpperCase()||'M1'); fs.writeFileSync(path.join(outDir,'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${_nc[0]}"/><stop offset="100%" stop-color="${_nc[1]}"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#09090B"/><rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="url(#g)" stroke-width="4"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="url(#g)">${_lb}</text></svg>\n`); }
  fs.writeFileSync(path.join(outDir, `${INDEXNOW_KEY}.txt`), `${INDEXNOW_KEY}\n`);
  fs.writeFileSync(path.join(outDir, 'ads.txt'), `google.com, ${ADSENSE_ID.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
  fs.writeFileSync(path.join(outDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(site.name)}</title><link>${siteUrl}/</link><description>${esc(site.city)} - ${esc(site.state)}</description><language>pt-br</language></channel></rss>\n`);
  console.log(`Generated ${site.slug} (${urls.length} URLs)`);
}
