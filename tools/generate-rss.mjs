import {createRequire} from 'node:module'; const require=createRequire(import.meta.url);
(()=>{
const fs=require('fs');
const origin='https://www.ianoticias.org';
const data=JSON.parse(fs.readFileSync('data.json','utf8'));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const instant=a=>{const s=a.publishedAt;return typeof s==='string'&&/^\d{4}-\d\d-\d\dT/.test(s)&&Number.isFinite(Date.parse(s))?new Date(s):null;};
const articles=data.articles.filter(a=>a.verification!=='pending').slice().sort((a,b)=>(instant(b)?.getTime()||Date.parse(b.date))-(instant(a)?.getTime()||Date.parse(a.date))).slice(0,50);
const unique=new Set();
const items=articles.map(a=>{
if(!/^[a-z0-9-]+$/.test(a.slug))throw Error('Slug inv\u00e1lido');
const url=origin+'/noticias/'+a.slug+'.html';
if(unique.has(url))throw Error('Art\u00edculo duplicado');unique.add(url);
return '<item><title>'+esc(a.title)+'</title><link>'+esc(url)+'</link><guid isPermaLink="true">'+esc(url)+'</guid><description>'+esc(a.summary)+'</description>'+(instant(a)?'<pubDate>'+instant(a).toUTCString()+'</pubDate>':'')+(a.category?'<category>'+esc(a.category)+'</category>':'')+'</item>';
});
const dates=[data.reviewedAt,...articles.map(a=>a.modifiedAt||a.publishedAt)].filter(v=>typeof v==='string'&&v.includes('T')&&Number.isFinite(Date.parse(v))).map(v=>new Date(v).getTime());
const buildDate=dates.length?new Date(Math.max(...dates)).toUTCString():null;
const xml='<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Noticias IA</title><link>'+origin+'/</link><description>Actualidad de inteligencia artificial en espa\u00f1ol, con contexto y fuentes.</description><language>es</language><atom:link href="'+origin+'/rss.xml" rel="self" type="application/rss+xml"/>'+(buildDate?'<lastBuildDate>'+buildDate+'</lastBuildDate>':'')+'<ttl>60</ttl>\n'+items.join('\n')+'\n</channel></rss>\n';
fs.writeFileSync('rss.xml',xml);
let home=fs.readFileSync('index.html','utf8');
if(!home.includes('application/rss+xml'))home=home.replace('</head>','<link rel="alternate" type="application/rss+xml" title="Noticias IA \u00b7 RSS" href="/rss.xml"></head>');
if(!home.includes('RSS \u00b7 \u00daltimas noticias'))home=home.replace('<a href="/archivo.html">Archivo de noticias</a>','<a href="/archivo.html">Archivo de noticias</a><a href="/rss.xml">RSS \u00b7 \u00daltimas noticias</a>');
fs.writeFileSync('index.html',home);
console.log('RSS generado: '+items.length+' art\u00edculos; fechas de publicaci\u00f3n conservadas.');
})();