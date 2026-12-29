import fs from 'node:fs';
import {shortsSection} from './editorial/video-gallery.mjs';
let html=fs.readFileSync('index.html','utf8');
const section=/<section class="shorts-section" id="en60"[\s\S]*?<\/section>/;
if(!section.test(html))throw Error('Missing video section; refusing broad replacement');
html=html.replace(section,()=>shortsSection());
// Share the verified video catalogue with the standalone directory and site search.
import {renderSite} from './editorial/render.mjs';
import {updateSitemap} from './editorial/sitemap.mjs';
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const feed=read('videos.json'),data=read('data.json'),search=read('search.json');
const directory=renderSite(data,'/videos.html','https://www.ianoticias.org');
const current=fs.existsSync('videos.html')?fs.readFileSync('videos.html','utf8'):'';
const catalogue=[{title:'Vídeos de inteligencia artificial en español',url:'/videos.html',summary:'Tutoriales, análisis y demostraciones de inteligencia artificial por canal',category:'IA en vídeo',topic:'Videoteca',source:'Noticias IA',type:'videoteca'},...[...feed.videos,...feed.archive].map(v=>({title:v.title,summary:v.context||'',url:'/videos.html#video-'+v.id,category:'IA en vídeo',topic:v.kind||'Vídeo',source:v.channel||'Noticias IA',date:v.publishedAt.slice(0,10),type:'video-ia'}))];
const items=[...search.items.filter(i=>!['video-ia','videoteca'].includes(i.type)),...catalogue];
if(JSON.stringify(items)!==JSON.stringify(search.items)){
  search.items=items;
  if(Date.parse(search.generated)<Date.parse(feed.updatedAt))search.generated=feed.updatedAt;
  fs.writeFileSync('search.json',JSON.stringify(search,null,2)+'\n');
}
if(directory!==current){
  fs.writeFileSync('videos.html',directory);
  updateSitemap(['/videos.html'],feed.updatedAt);
}

fs.writeFileSync('index.html',html);
console.log('Selección de vídeos generada desde videos.json.');
