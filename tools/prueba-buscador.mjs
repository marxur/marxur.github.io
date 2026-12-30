import fs from 'node:fs';
import vm from 'node:vm';
const tests=[
 ['robot NEO','1x-neo-primeras-entregas-20261229'],
 ['Neo entregas','1x-neo-primeras-entregas-20261229'],
 ['gigafactoria Tarragona','espana-candidatura-gigafactoria-ia-mora-la-nova-20261230'],
 ['Graphext IndraMind','indramind-acuerdo-graphext-datos'],
 ['Codex Cloud','codex-cloud-vista-previa-iphone-ipad'],
 ['iPad Codex','codex-cloud-vista-previa-iphone-ipad'],
 ['voz Jerez','sherryomni-voz-jerez-qwen4-20261224'],
 ['Gemini Transcribe','google-gemini-transcribe1-voz-20261210'],
 ['transcripción Gemini','google-gemini-transcribe1-voz-20261210'],
 ['autoescuelas micro-SaaS','crear-micro-saas-con-ia-autoescuelas']
];
import {execFileSync} from 'node:child_process';
const data=JSON.parse(execFileSync('git',['show','72dfd7b0fced9f51258f058158d0b5d905d3adad:search.json'],{maxBuffer:8000000})).items;
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const field=a=>normalize([a.title,a.summary,a.category,a.topic,a.source].join(' '));
const old=q=>data.filter(a=>field(a).includes(normalize(q)));
const run=vm.runInNewContext(fs.readFileSync('app.js','utf8').split('// Inicio búsqueda por palabras')[1].split('// Fin búsqueda por palabras')[0]+';buscar',{normalise:normalize});
const results=tests.map(([q,slug])=>[q,slug,...[old(q),run(data.map(a=>({...a,slug:undefined,original:a.slug})),normalize(q)),run(data,normalize(q))].map(items=>items.findIndex(x=>(x.slug||x.original)===slug)+1)]);
console.log(JSON.stringify({total:data.length,results}));
