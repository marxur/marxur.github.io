import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const config=JSON.parse(fs.readFileSync(root+'/tools/editorial/youtube-sources.json','utf8'));
const previous=JSON.parse(fs.readFileSync(root+'/videos.json','utf8'));
const now=new Date(),review={checkedAt:now.toISOString(),method:'Official YouTube Atom feeds and oEmbed. Metadata and embedding only; not a fact-check or full viewing of the videos.',sources:[],rejected:[]};
const decode=s=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&(?:amp|lt|gt|quot|apos);|&#(?:x[\da-f]+|\d+);/gi,e=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&apos;':"'"}[e]||String.fromCodePoint(e.startsWith('&#x')?parseInt(e.slice(3),16):parseInt(e.slice(2),10))));
const field=(s,t)=>decode(s.match(new RegExp('<'+t+'>([\\s\\S]*?)</'+t+'>'))?.[1]||'');
const request=async url=>{const r=await fetch(url,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('HTTP '+r.status);return r;};
const videos=[];
for(const c of config.channels){
 const url='https://www.youtube.com/feeds/videos.xml?channel_id='+c.id;
 const record={channel:c.name,channelId:c.id,url,status:'unavailable',selected:[]};review.sources.push(record);
 try{
  const xml=await (await request(url)).text();if(!xml.includes('<feed'))throw Error('Invalid Atom feed');record.status='ok';
  for(const entry of [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(m=>m[1])){
   if(record.selected.length>=c.maxVideos)break;
   if(c.language==='es' && entry.includes('youtube.com/shorts/'))continue;
   const id=field(entry,'yt:videoId'),title=field(entry,'title'),publishedAt=field(entry,'published');
   if(!/^[\w-]{11}$/.test(id)||field(entry,'yt:channelId')!==c.id||!Number.isFinite(Date.parse(publishedAt)))continue;
   const age=now-new Date(publishedAt);
   if(age<0||age>config.maxAgeDays*86400000)continue;
   if(!/\b(ai|ia|inteligencia|gemini|gpt|chatgpt|opus|kimi|deepseek|qwen|llm|astra|claude|robot|anthropic|openai|deepmind|agente|model)\b/i.test(title)||/gu[ií]a.*comentarios|licencias|inversi[oó]n|trading|salud|hackeos/i.test(title)){review.rejected.push({id,title,reason:'Fuera del tema o promoción; no seleccionado.'});continue;}
   try{
    const meta=await (await request('https://www.youtube.com/oembed?url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)+'&format=json')).json();
    if(meta.provider_name!=='YouTube'||!meta.html?.includes('/embed/'+id))throw Error('No embeddable player');
    videos.push({id,title:meta.title,publishedAt,channel:c.name,channelId:c.id,channelUrl:'https://www.youtube.com/channel/'+c.id,kind:c.kind,language:c.language,verifiedAt:now.toISOString(),verification:'Official Atom publication date and YouTube oEmbed; content not independently verified.'});record.selected.push(id);
   }catch(e){review.rejected.push({id,title,reason:'oEmbed: '+e.message});}
  }
 }catch(e){record.error=e.message;}
}
const evidence=root+'/tools/maintenance/drafts/youtube-'+now.toISOString().slice(0,10);fs.mkdirSync(evidence,{recursive:true});
fs.writeFileSync(evidence+'/refresh-review.json',JSON.stringify(review,null,2)+'\n');
if(!videos.length){console.log('No verified recent videos; published selection preserved. See '+evidence);process.exitCode=2;}
else{
 const sort=(a,b)=>(a.language==='es'?0:1)-(b.language==='es'?0:1)||b.publishedAt.localeCompare(a.publishedAt);
 const selection=videos.sort(sort).slice(0,config.maxVideos);
 // Preserve editorial qualifications when refreshing feed metadata.
 for(const video of selection){
   const prior=[...previous.videos,...(previous.archive||[])].find(v=>v.id===video.id);
   if(prior?.context)video.context=prior.context;
   if(prior?.contextSource)video.contextSource=prior.contextSource;
 }
 const archive=[...(previous.archive||[]),...previous.videos].filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i&&!selection.some(x=>x.id===v.id));
 const changed=JSON.stringify(selection.map(({verifiedAt,...v})=>v))!==JSON.stringify(previous.videos.map(({verifiedAt,...v})=>v));
 const output={videos:selection,archive,checkedAt:now.toISOString(),updatedAt:changed?now.toISOString():previous.updatedAt,feedAvailable:true,partialCoverage:review.sources.some(s=>s.status!=='ok')};
 fs.writeFileSync(root+'/videos.json',JSON.stringify(output,null,2)+'\n');
 if(!process.argv.includes('--data-only'))execFileSync(process.execPath,['tools/render-youtube.mjs'],{cwd:root,stdio:'inherit'});
 console.log(JSON.stringify({videos:selection.map(({id,title,channel,publishedAt})=>({id,title,channel,publishedAt})),sources:review.sources.map(({channel,status})=>({channel,status})),archived:archive.length}));
}
