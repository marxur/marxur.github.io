import fs from 'node:fs';
import {shortsSection} from './editorial/video-gallery.mjs';
let html=fs.readFileSync('index.html','utf8');
const section=/<section class="shorts-section" id="en60"[\s\S]*?<\/section>/;
if(!section.test(html))throw Error('Missing video section; refusing broad replacement');
html=html.replace(section,()=>shortsSection());
fs.writeFileSync('index.html',html);
console.log('Selección de vídeos generada desde videos.json.');
