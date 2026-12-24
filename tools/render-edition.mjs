import fs from 'node:fs';
import {renderSite} from './editorial/render.mjs';
import {articleArt} from './editorial/article-art.ts';
import {updateSitemap} from './editorial/sitemap.mjs';
const data=JSON.parse(fs.readFileSync('data.json','utf8'));
const changed=JSON.parse(fs.readFileSync('tools/editorial/changed.json','utf8'));
const bySlug=new Map(data.articles.map(a=>[a.slug,a]));
const selected=(data.selectedSlugs||data.articles.map(a=>a.slug)).map(s=>bySlug.get(s)).filter(Boolean);
const paths=['/','/archivo.html','/utilidades.html',...fs.readdirSync('temas').filter(f=>f.endsWith('.html')).map(f=>'/temas/'+f),...changed.map(s=>'/noticias/'+s+'.html')];
if (changed.some(slug => bySlug.get(slug)?.category === 'Ingresos con IA')) paths.push('/ingresos-con-ia.html');
for(const path of paths){let view={...data,articles:path==='/'?selected:data.articles};let target=path==='/'?'index.html':path.slice(1);fs.writeFileSync(target,renderSite(view,path,'https://www.ianoticias.org'));}
for(const slug of changed)if(bySlug.get(slug).generateLegacyArt===true)fs.writeFileSync('ilustraciones/'+slug+'.svg',articleArt(bySlug.get(slug)));
updateSitemap(paths,data.reviewedAt);
console.log('Rendered',paths.length,'pages;',changed.length,'new/corrected articles');

await import('./review-archived-pages.mjs');

// Refresh the feed after an approved edition without changing article dates.
await import("./generate-rss.mjs");
