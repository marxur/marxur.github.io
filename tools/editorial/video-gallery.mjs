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
  return `<article class="channel-video" data-channel="${esc(v.channel || 'Noticias IA')}">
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
      <p>Pruebas, explicaciones y debates sobre inteligencia artificial. Empezamos por los canales en español.</p></div></div>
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
