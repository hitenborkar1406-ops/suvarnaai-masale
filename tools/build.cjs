const fs=require('node:fs');
const path=require('node:path');
const {config}=require('../website/store.js');
const pages=require('./pages.cjs');
const {layout,labels,highlights,invitations,chat}=require('./layout.cjs');
const {escape,tr,link}=require('./markup.cjs');
const home=fs.readFileSync('website/index.html','utf8');
const base=process.env.SITE_URL?.trim().replace(/\/+$/,'')||'';
const publish=process.env.INDEX_SITE==='true';
if(base){
  const url=new URL(base);
  if(url.protocol!=='https:'||url.search||url.hash||url.username||url.password||url.href!==base+'/')throw Error('Use an HTTPS site URL without query or hash');
}
if(publish&&!base)throw Error('Set SITE_URL before enabling indexing');
if(config.packs.length!==3||config.packs.some(p=>!Number.isInteger(p.price)||p.price<=0))throw Error('Check all three retail prices');
const write=(file,data)=>{
  const dest=path.join('dist',file);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.writeFileSync(dest,data);
};
const schema=(slug)=>{
  const business={'@type':'LocalBusiness',name:'SuvarnAai Masale',telephone:'+'+config.phone,areaServed:{'@type':'City',name:'Nagpur'},...(base?{url:base+'/'}:{})};
  const products=config.packs.map(p=>({'@type':'Product',name:'SuvarnAai Garam Masala '+p.grams+' g',
    brand:{'@type':'Brand',name:'SuvarnAai'},weight:{'@type':'QuantitativeValue',value:p.grams,unitCode:'GRM'},
    ...(base?{url:base+'/#pack-'+p.grams}:{})}));
  return JSON.stringify({'@context':'https://schema.org','@graph':slug?[business]:[business,...products]}).replaceAll('<','\\u003c');
};
function metadata(slug,title,description){
  const url=base+(slug?'/'+slug+'/':'/');
  return `<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="robots" content="${publish?'index,follow':'noindex,nofollow'}">
<meta name="referrer" content="no-referrer">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SuvarnAai Masale">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
${base?`<link rel="canonical" href="${escape(url)}"><meta property="og:url" content="${escape(url)}"><meta property="og:image" content="${escape(base)}/card.png">`:''}
<script type="application/ld+json">${schema(slug)}</script>`;
}
const css=home.match(/<style>([\s\S]*?)<\/style>/)[1];
const logo=home.match(/<svg width="0"[\s\S]*?<\/svg>/)[0];
const header=home.match(/<header[\s\S]*?<\/header>/)[0];
const nav=layout('./');
const main=home
 .replace(/<title>[\s\S]*?<link rel="icon"/,metadata('','Homemade garam masala in Nagpur | SuvarnAai Masale','Explore Suvarna’s homemade Maharashtrian garam masala. Compare packs, request samples and enquire about supply in Nagpur.')+'<meta name="theme-color" content="#fff6df"><link rel="icon"')
 .replace('<script defer src="site.js">','<script defer src="shared.js"></script><script defer src="site.js">')
 .replace('<header','<div id="announcement"></div><header')
 .replace(/<nav>.*?<\/nav>/,nav.nav)
 .replace(/<footer[\s\S]*?<\/footer>/,nav.footer)
 .replace('<a class="sample" href="#shipping"','<a class="sample" href="samples/"')
 .replace('<a class="bulk" href="#shipping"','<a class="bulk" href="bulk/"')
 .replace('<div id="packs">',link('guide/',labels.guide,'guideLink')+'<div id="packs">')
 .replace('<section id="story"',highlights()+'<section id="story"')
 .replace('<p data-i="body"></p>','<p data-i="body"></p>'+link('story/',labels.story))
 .replace('<section id="faq"',invitations()+'<section id="faq"')
 .replace('<div class="checkoutGrid">','<div class="actions shippingLinks">'+link('shipping/',labels.shipping)+link('contact/',labels.contact)+'</div><div class="checkoutGrid">');
const sub=layout('../');
const subHeader=header.replace(/<nav>.*?<\/nav>/,sub.nav)
 .replace('href="#"','href="../"').replace('href="#cart"','href="../#cart"')
 .replace('<span class="sr" id="bagLabel"></span>',tr(...labels.cart))
 .replace('<span id="bagCount" aria-live="polite">0</span>','');
function render(slug,{title,description,body,script}){
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${metadata(slug,title[0]+' | SuvarnAai Masale · Nagpur',description)}
<link rel="icon" type="image/svg+xml" href="../dabba.svg">
<link rel="stylesheet" href="../base.css"><link rel="stylesheet" href="../shop.css">
<script defer src="../store.js"></script><script defer src="../shared.js"></script>
${script?`<script defer src="../${script}.js"></script>`:''}</head>
<body data-root="../"><a class="skip" href="#pageTitle">${tr(...title)}</a>${logo}${subHeader}
<main class="wrap page"><div class="kicker">SuvarnAai · Nagpur</div>
<h1 id="pageTitle" tabindex="-1">${tr(...title)}</h1>${body}
<noscript><p><a href="${chat}">WhatsApp +91 82086 68789</a></p></noscript></main>${sub.footer}</body></html>`;
}
for(const filename of fs.readdirSync('website')){
  if(/\.(css|js|woff|svg|webp|txt|jpg|png|avif)$/.test(filename))
    write(filename,fs.readFileSync('website/'+filename));
}
const target=JSON.parse(fs.readFileSync('print/card-target.json','utf8')).url;
if(target!==chat && (!base||target!==base+'/card/'))throw Error('QR does not match SITE_URL. Regenerate the card.');
for(const ext of ['pdf','png'])write('card.'+ext,fs.readFileSync('print/SuvarnAai-Card.'+ext));
write('base.css',css);
write('index.html',main);
for(const [slug,data] of Object.entries(pages))write(slug+'/index.html',render(slug,data));
write('robots.txt','User-agent: *\nAllow: /\n'+(base&&publish?'Sitemap: '+base+'/sitemap.xml\n':''));
const locations=['',...Object.keys(pages).map(slug=>slug+'/')];
if(base)write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+locations.map(p=>'<url><loc>'+escape(base+'/'+p)+'</loc></url>').join('')+'</urlset>');
else if(fs.existsSync('dist/sitemap.xml'))fs.unlinkSync('dist/sitemap.xml');
console.log('Built '+locations.length+' pages. Indexing '+(publish?'on':'off')+'. QR: '+target);
