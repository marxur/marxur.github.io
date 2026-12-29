import feed from '../../videos.json' with {type:'json'};
const esc = v => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date = v => new Intl.DateTimeFormat('es-ES',{dateStyle:'medium',timeZone:'Europe/Madrid'}).format(new Date(v));
const link = v => `https://www.youtube.com/watch?v=${esc(v.id)}`;
const valid = v => /^[\w-]{11}$/.test(v.id) && v.title && Number.isFinite(Date.parse(v.publishedAt));
const byline = v => `${esc(v.channel || 'Noticias IA')} · <time datetime="${esc(v.publishedAt)}">${date(v.publishedAt)}</time>`;

const related = v => /^[a-z0-9-]+$/.test(v.relatedSlug || '')
  ? ` · <a href="/noticias/${v.relatedSlug}.html">Leer el análisis de Noticias IA</a>` : '';

export function videoCard(v) {
  const source = v.contextSource;
  const more = source?.title && source.url?.startsWith('https://')
    ? ` <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)}</a>` : '';
  return `<article class="channel-video" id="video-${esc(v.id)}" data-channel="${esc(v.channel || 'Noticias IA')}">
    <button class="video-play" data-inline-video data-youtube-id="${esc(v.id)}" aria-label="Reproducir ${esc(v.title)}">
      <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">
      <span class="play-badge">▶</span><span class="video-platform">${v.language==='en'?'En inglés':'En español'}</span>
    </button>
    <div><p class="video-author">${byline(v)}</p><h3>${esc(v.title)}</h3>${v.context ? `<p class="video-context">${esc(v.context)}${more}</p>` : ""}
    <a href="${link(v)}" target="_blank" rel="noopener noreferrer">Abrir en YouTube</a></div>
  </article>`;
}

export function shortsSection() {
  const seen = new Set();
  const unique = v => valid(v) && !seen.has(v.id) && seen.add(v.id);
  const recent = feed.videos.filter(unique);
  const videos = recent.slice(0,8);
  const archive = [...recent.slice(8), ...(feed.archive || []).filter(unique)].sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));
  const channels = [...new Set(videos.map(v=>v.channel || 'Noticias IA'))];
  return `<section class="shorts-section" id="en60" aria-labelledby="shorts-title"><div class="wrap">
    <div class="shorts-heading"><div><div class="eyebrow">Divulgadores y fuentes originales</div>
      <h2 id="shorts-title">IA en vídeo</h2>
      <p>Pruebas, explicaciones y debates sobre inteligencia artificial. Empezamos por los canales en español.</p><a class="text-link" style="color:#f4cd83" href="/videos.html">Buscar en toda la videoteca ↗</a></div></div>
    <div class="carousel-toolbar"><label class="video-choice" hidden>Canal
      <select id="video-channel"><option value="">Todos los canales</option>${channels.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select>
      <span id="video-count" role="status"></span></label>
      <div class="carousel-controls" role="group" aria-label="Recorrer vídeos"><button id="videos-prev" aria-label="Vídeos anteriores" aria-controls="channel-videos">‹</button><button id="videos-next" aria-label="Vídeos siguientes" aria-controls="channel-videos">›</button></div>
    </div>
    <div id="channel-videos" class="channel-videos" role="region" aria-roledescription="carrusel" aria-label="Selección de vídeos" tabindex="0">${videos.map(videoCard).join('')}</div>
    <p id="channel-status" class="channel-status">Selección del ${date(feed.checkedAt)}. ${feed.partialCoverage?'Algunos canales no estuvieron disponibles. ':''}Cada autor firma sus opiniones. El reproductor de YouTube se carga al pulsar el vídeo.</p>
    ${archive.length ? `<details class="video-archive"><summary>Archivo de vídeos (${archive.length})</summary><ul>${archive.map(v=>`<li><a href="${link(v)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a> <span>${byline(v)}</span>${related(v)}</li>`).join('')}</ul></details>` : ''}
  </div></section>`;
}

// The directory and the home carousel share one selection and one archive.
export function videoDirectory(origin) {
  const all=[...feed.videos,...feed.archive];
  if(all.some(v=>!valid(v)) || new Set(all.map(v=>v.id)).size!==all.length || feed.videos.length>8)
    throw Error('Revisar títulos, fechas e identificadores de vídeo antes de publicar.');
  const channels=[...new Set(all.map(v=>v.channel || 'Noticias IA'))].sort((a,b)=>a.localeCompare(b,'es'));
  const name='Vídeos de inteligencia artificial en español';
  const description='Tutoriales, análisis y demostraciones de IA. Busca por tema o canal, consulta la fecha y abre el vídeo original. El archivo incluye también fuentes en inglés.';
  const schema={'@context':'https://schema.org','@type':'CollectionPage',url:origin+'/videos.html',name,description,inLanguage:'es-ES',
    mainEntity:{'@type':'ItemList',numberOfItems:feed.videos.length,itemListElement:feed.videos.map((v,i)=>({'@type':'ListItem',position:i+1,name:v.title,url:link(v)}))}};
  const body=`<main id="main" class="library-ia"><div class="wrap"><div class="breadcrumb"><a href="/">Inicio</a> / IA en vídeo</div>
    <div class="eyebrow">Noticias IA · Videoteca</div><h1>${name}</h1>
    <p class="lede">Elige una demostración, un tutorial o un análisis. Cada autor firma sus opiniones. YouTube solo carga el reproductor cuando pulsas la miniatura.</p>
    <form class="filters" hidden role="search"><label>Buscar vídeos<input id="find-video" type="search" placeholder="ChatGPT, Claude, Gemini…" maxlength="95"></label>
    <label>Canal<select id="choose-channel"><option value="">Todos los canales</option>${channels.map(c=>`<option>${esc(c)}</option>`).join('')}</select></label>
    <button class="button" type="reset">Ver todos</button></form>
    <p role="status" id="matches"></p></div>
    <section id="en60" class="shorts-section" aria-labelledby="top-videos"><div class="wrap"><h2 id="top-videos">Selección de la redacción</h2>
    <div class="vid-grid">${feed.videos.map(videoCard).join('')}</div></div></section>
    <section class="wrap backlist" aria-labelledby="older"><h2 id="older">Archivo de vídeos</h2>
    <p>Incluye fuentes originales en inglés. Los enlaces del archivo abren YouTube.</p>
    <ul>${[...feed.archive].sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)).map(v=>`<li data-channel="${esc(v.channel || 'Noticias IA')}" id="video-${v.id}"><span>${byline(v)}${v.language==='en'?' · Inglés':''}</span><a href="${link(v)}" rel="noopener noreferrer" target="_blank">${esc(v.title)} ↗</a>${related(v)}</li>`).join('')}</ul></section>
    <nav class="wrap watch-more" aria-label="Seguir leyendo"><a href="/temas/openai.html#novedades-chatgpt">Novedades de ChatGPT</a><a href="/temas/anthropic.html">Noticias de Claude</a><a href="/temas/google.html">Noticias de Gemini</a><a href="/archivo.html">Todo el archivo</a></nav></main>`;
  return {body,name,description,schema};
}
