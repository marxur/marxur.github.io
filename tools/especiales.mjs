import fs from 'node:fs';
import {updateSitemap} from './editorial/sitemap.mjs';
const read=p=>fs.readFileSync(p,'utf8').replaceAll('\r\n','\n');
const data=JSON.parse(read('data.json')), search=JSON.parse(read('search.json'));
const origin='https://www.ianoticias.org', changed=[];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const links=["https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq","https://claude.com/pricing","https://support.google.com/gemini/answer/16275805?hl=es","https://support.google.com/notebooklm/answer/16213268?hl=es","https://developers.google.com/search/docs/appearance/google-discover?hl=es","https://code.visualstudio.com/docs/copilot/setup","https://support.google.com/gemini/answer/14903178?hl=es"];
const pages=[
 ['herramientas-ia-gratis','Herramientas de IA gratis','Cinco herramientas de IA gratuitas para trabajar y estudiar','Elige la tarea que quieres resolver. Cada ficha incluye una primera prueba, el límite que conviene vigilar y la documentación del proveedor.'],
 ['chatgpt-vs-claude-vs-gemini','Comparativa','ChatGPT vs. Claude vs. Gemini','Compara los planes gratuitos y prueba los tres asistentes con el mismo encargo en español. Comprueba qué datos conservan, qué omiten y cuánto tardas en corregirlos.'],
 ['ia-en-espana','IA en España','Inteligencia artificial en España','Proyectos desarrollados en España, infraestructura de cálculo y servicios que llegan al mercado español.'],
 ['robotica','Robótica','Robótica e inteligencia artificial','Robots humanoides, simulación y pruebas físicas. Qué se ha demostrado en un laboratorio y qué se puede utilizar fuera de él.'],
 ['ingresos-con-ia','Ingresos con IA','Cómo ganar dinero con IA ofreciendo servicios','Guías para autónomos y pequeñas empresas. Define una entrega, prepara una muestra y mide el trabajo de revisión antes de aceptar un encargo.'],
 ['taller-ia','Taller','Tutoriales de IA con ejemplos y soluciones','Practica con pedidos, avisos y consultas de clientes. Descarga los datos, compara resultados y descubre cómo convertir cada ejercicio en un encargo.'],
 ['semana-ia','La semana','Noticias de IA de la semana','Recupera lo publicado en los siete días de la última edición, sin perder el contexto ni las fuentes originales.']
];
const nav='<nav class="labnav" aria-label="Guías y especiales">'+pages.map(([id,n])=>'<a href="/'+id+'.html">'+n+'</a>').join('')+'</nav>';
const tools=[
 ['ChatGPT','Análisis de datos','Sube un CSV de ejemplo con pedidos y pide un total por categoría. Contrasta una fila con la hoja original.','Los archivos y el análisis tienen límites de uso propios.','https://chatgpt.com/',0],
 ['Claude','Redacción','Convierte unas notas en una propuesta de una página. Pide que separe lo acordado de lo pendiente.','La capacidad depende de la extensión de las conversaciones y del uso acumulado.','https://claude.ai/',1],
 ['Gemini','Organización','Pega una agenda ficticia y pide un itinerario que marque los horarios incompatibles.','El acceso a modelos y funciones varía según la cuenta y los límites del plan.','https://gemini.google.com/',2],
 ['NotebookLM','Estudio','Añade dos documentos públicos. Pide una tabla de desacuerdos y abre cada referencia para cotejarla.','Hay topes de fuentes, consultas y generaciones por formato.','https://notebooklm.google.com/',3],
 ['GitHub Copilot Free','Programación','En VS Code, pide casos de prueba para una función que ordene fechas. Ejecuta las pruebas con días y meses invertidos.','Las sugerencias y los créditos se asignan por mes. Revisa las preferencias de uso de datos.','https://github.com/features/copilot',5]
];
const grid=cards=>'<div class="labgrid">'+cards.join('')+'</div>';
const card=(label,title,body,foot='')=>'<article><small>'+label+'</small><h3>'+title+'</h3><p>'+body+'</p>'+foot+'</article>';
const directory='<h2>¿Qué quieres hacer?</h2><p>Estas opciones tienen acceso sin coste con límites. Algunas requieren cuenta. Usa información de prueba y revisa las condiciones antes de trabajar con datos de clientes.</p>'+grid(tools.map(([n,k,test,limit,url,i])=>card(k,n,test,'<p>'+limit+'</p><a href="'+url+'">Abrir '+n+'</a> · <a href="'+links[i]+'">Consultar límites</a>')))+'<p>Selección editorial por utilidad y disponibilidad de un plan gratuito. Las cuotas pueden cambiar.</p>';
const comparison='<h2>¿Con cuál empezar?</h2><p>Para explorar un archivo de pedidos empezaría con ChatGPT, por sus herramientas de análisis. Para revisar una propuesta por partes probaría Claude. Para organizar documentos que ya están en Drive miraría primero si mi cuenta de Gemini <a href="https://support.google.com/gemini/answer/14903178?hl=es">permite adjuntarlos</a>. Los tres pueden redactar texto. Estas son recomendaciones de uso basadas en las funciones documentadas, sin una clasificación de rendimiento.</p>'+grid(tools.slice(0,3).map(([n,k,test,limit,url,i])=>card(k,n,limit,'<a href="'+links[i]+'">Plan gratuito</a> · <a href="/temas/'+['openai','anthropic','google'][i]+'.html">Noticias de '+n+'</a>')))+
'<h2>Prueba de redacción con datos incompletos</h2><p>Abre una conversación nueva en cada asistente. Anota el modelo, la fecha y el plan. Copia exactamente este encargo ficticio.</p><blockquote>Redacta un aviso de hasta 45 palabras para una librería. La presentación del sábado 12 a las 18 h pasa al domingo 13 a las 11 h. El aforo es de 35 personas. Falta confirmar la sala. Conserva el horario anterior para evitar confusiones y no inventes datos.</blockquote><p><strong>Respuesta de referencia de la redacción</strong> · La presentación prevista para el sábado 12 a las 18 h se traslada al domingo 13 a las 11 h. Hay 35 plazas. La sala está pendiente de confirmación.</p><p>Marca un punto por cada criterio cumplido. Si inventa una sala o cambia la hora, corrige el aviso antes de usarlo. Los resultados se quedan en esta página hasta que la recargues.</p><form id="prueba">'+grid(tools.slice(0,3).map(([n,,,,url])=>'<fieldset><legend>'+n+'</legend>'+['Horario anterior correcto','Nuevo horario correcto','Aforo de 35 personas','Sala sin confirmar y sin invenciones','Máximo de 45 palabras'].map(t=>'<label><input type="checkbox"> '+t+'</label>').join('')+'<output aria-live="polite">0 / 5</output><a target="_blank" rel="noopener" href="'+url+'">Probar '+n+' ↗</a></fieldset>'))+'<button type="reset">Reiniciar la prueba</button></form><script src="/comparar.js" defer></script>';
const income='<h2>Tres encargos para probar con un cliente</h2><p>Son ejemplos ficticios de trabajo. Acuerda el alcance y las revisiones antes de empezar. Usa material autorizado y mide también las horas de corrección.</p>'+grid([
 card('Comercio','Depurar un catálogo','Pide una ficha técnica y una foto. Entrega una tabla con título, descripción y datos pendientes. Si una botella indica 750 ml pero no especifica el material, deja el material por confirmar.','<a href="/noticias/catalogo-comercio-fichas-producto-ia.html">Preparar diez fichas</a>'),
 card('Contenidos','Convertir una charla en un boletín','Divide una grabación autorizada en tres ideas. Entrega una pieza de 200 palabras con el minuto de cada afirmación. Comprueba nombres y citas escuchando el audio original.','<a href="/noticias/servicios-ia-demanda-automatizacion-transcripcion.html">Diseñar la primera oferta</a>'),
 card('Pequeña empresa','Ordenar consultas frecuentes','Pide veinte preguntas sin datos personales. Agrúpalas y redacta cinco respuestas basadas en el catálogo vigente. Deja los casos ambiguos para una persona. Comprueba el sistema con otras cinco preguntas.','<a href="/noticias/crear-micro-saas-con-ia-autoescuelas.html">Validar la demanda</a>')])+
'<h2>¿Cuánto tiempo lleva de verdad?</h2><p>Si preparar el material lleva 30 minutos, revisar diez fichas lleva 8 minutos por ficha y la entrega otros 20, el encargo suma 130 minutos. Una ronda adicional de 40 minutos eleva el total a 2 horas y 50 minutos. Sustituye estos supuestos por tus tiempos en la <a href="/utilidades.html#presupuesto">calculadora de encargos</a>.</p>';

// Only approved archive entries, never keyword-based assignment of artwork.
function collection(isSpain){
 const accept=isSpain?/^(espana-candidatura-|indramind-acuerdo-graphext|sherryomni-voz-jerez|meta-muse-espana|openai-dots-plus-europa)/:/^(robots-last-exam|aa-robotics|bytedance-seedworld)/;
 const articles=data.articles.filter(a=>accept.test(a.slug)||(!isSpain&&/^Robótica/i.test(a.topic))||(isSpain&&['IA en España','España'].includes(a.topic))).sort((a,b)=>b.date.localeCompare(a.date));
 return (isSpain?'<h2>¿Qué cambia para quien vive en España?</h2><p>En Móra la Nova se propone instalar capacidad de cálculo. La candidatura aún depende de la selección europea. En Jerez, SherryOmni aborda otro reto, procesar el habla directamente. Para entender el impacto local conviene distinguir dónde se desarrolla una tecnología, quién tiene acceso y en qué idioma funciona.</p>':'<h2>De la simulación a casa</h2><p>SeedWorld permite modificar una escena virtual. Una prueba con un brazo físico añade el contacto con objetos reales. Y las primeras entregas de NEO permiten observar otra fase, el uso doméstico en un grupo reducido. Al leer cada anuncio, busca la tarea completa, el número de intentos y la ayuda humana necesaria.</p>')+
 '<h2>Noticias y análisis</h2>'+grid(articles.map(a=>card('<time datetime="'+a.date+'">'+a.date.split('-').reverse().join('/')+'</time>','<a href="/noticias/'+a.slug+'.html">'+esc(a.title)+'</a>',esc(a.summary))));
}
const template=read('ingresos-con-ia.html');
const style='<link rel="stylesheet" href="/especiales.css">';
const css=s=>s.includes(style)?s:s.replace('</head>',style+'</head>');
const save=(path,s)=>{if(!fs.existsSync(path)||read(path)!==s){fs.writeFileSync(path,s);changed.push(path==='index.html'?'/':'/'+path)}};
const robots=s=>s.replace('name="robots" content="index,follow"','name="robots" content="index,follow,max-image-preview:large"');
const strip=s=>s.replace(/<!--especiales-->[\s\S]*?<!--fin-especiales-->/g,'');
const block=s=>'<!--especiales-->'+s+'<!--fin-especiales-->';
const workshop=read('tools/editorial/taller.html');
const latest=data.articles.filter(a=>a.kind==='news'&&a.verification==='confirmed'&&a.publishedAt).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt));
const madrid=date=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date(date));
const day=madrid(latest[0].publishedAt);
const start=new Date(Date.parse(day)-6*86400000).toISOString().slice(0,10);
const recent=latest.filter(a=>madrid(a.publishedAt)>=start);
const brief='<h2>Los siete días hasta el '+day.split('-').reverse().join('/')+'</h2><p>Noticias confirmadas que incorporamos en esos siete días, agrupadas por fecha de publicación en Noticias IA, hora de Madrid. Cada ficha conserva la fecha de su fuente. <a href="/rss.xml">Seguir por RSS</a> · <a href="/archivo.html">Archivo completo</a></p>'+[...new Set(recent.map(a=>madrid(a.publishedAt)))].map(date=>'<h3><time datetime="'+date+'">'+date.split('-').reverse().join('/')+'</time></h3><ul>'+recent.filter(a=>madrid(a.publishedAt)===date).map(a=>'<li><a href="/noticias/'+a.slug+'.html">'+esc(a.title)+'</a></li>').join('')+'</ul>').join('');
const front='<section class="desk" aria-labelledby="desk-title"><div><span class="eyebrow">Cuaderno de IA</span><h2 id="desk-title">¿Qué quieres hacer hoy?</h2></div><div class="desklinks">'+[
 ['/semana-ia.html','Ponerte al día','Las noticias de los últimos siete días de edición'],
 ['/taller-ia.html','Aprender con ejemplos','Tres ejercicios con soluciones y archivos'],
 ['/chatgpt-vs-claude-vs-gemini.html','Comparar asistentes','Una prueba para ChatGPT, Claude y Gemini'],
 ['/ingresos-con-ia.html','Preparar un encargo','Servicios para comercios y pequeñas empresas']
].map(([href,title,desc])=>'<a href="'+href+'"><strong>'+title+' ↗</strong><span>'+desc+'</span></a>').join('')+'</div></section>';
const contents=[directory,comparison,collection(true),collection(false),income,workshop,brief];
for(const [i,[id,name,title,desc]] of pages.entries()){
 const file=id+'.html',url='/'+file;
 const schema={'@context':'https://schema.org','@type':i===1?'WebPage':'CollectionPage',name:title,description:desc,url:origin+url,inLanguage:'es-ES',publisher:{'@type':'Organization',name:'Noticias IA',url:origin+'/sobre.html'}};
 let s=robots(css(template)).replace(/<title>.*?<\/title>/,'<title>'+title+' · Noticias IA</title>').replace(/<meta (?:name="description"|property="og:description") content="[^"]*">/g,m=>m.replace(/content="[^"]*"/,'content="'+desc+'"')).replace(/<meta property="og:title"[^>]+>/,'<meta property="og:title" content="'+title+' · Noticias IA">').replaceAll(origin+'/ingresos-con-ia.html',origin+url).replace(/<script type="application\/ld\+json">.*?<\/script>/,'<script type="application/ld+json">'+JSON.stringify(schema)+'</script>').replace('<meta property="og:image" content="'+origin+'/assets/logo.png">','');
 const body='<div class="labbody">'+contents[i]+(i===4?'<p><a href="/taller-ia.html">Practicar con tres encargos y sus soluciones →</a></p>':'')+'<p class="labcredit">Edición de <a href="/sobre.html">Noticias IA</a>'+(i===6?'':' · Revisión editorial del <time datetime="2026-12-30">30 de diciembre de 2026</time>')+'</p>'+nav+'</div>';
 if(i===4){
  s=strip(s).replace(/<div class="topic-heading">[\s\S]*?<\/div>/,'<div class="topic-heading"><h1>'+title+'</h1><p>'+desc+'</p></div>').replace('</main>',block(body)+'</main>');
 }else{
  s=s.replace('href="/ingresos-con-ia.html" aria-current="page"','href="/ingresos-con-ia.html"').replace(/<main\b[\s\S]*?<\/main>/,'<main id="main" class="wrap"><div class="breadcrumb"><a href="/">Inicio</a> / '+name+'</div><div class="topic-heading"><h1>'+title+'</h1><p>'+desc+'</p></div>'+body+'</main>');
 }
 save(file,s);
 const entry={title,summary:desc+' '+['Herramientas de IA gratis ChatGPT Claude Gemini NotebookLM Copilot','Comparar asistentes de IA','IA en España','Nuevos robots humanoides','Ingresos con IA','Tutoriales pedidos ejemplos soluciones IA para autónomos','Resumen semanal actualidad IA'][i],url,category:'Especiales',topic:name,type:'especial',source:'Noticias IA',slug:id};
 const old=search.items.find(a=>a.url===url);
 if(old) Object.assign(old,entry);else search.items.push(entry);
}
for(const [path,marker] of [['index.html','<section class="section" id="actualidad"'],['utilidades.html','<nav class="lab-links"'],...['openai','google','anthropic'].map(n=>['temas/'+n+'.html','</main>'])]){
 const s=css(strip(read(path)));
 if(!s.includes(marker))throw Error('Missing section in '+path);
 let result=s.replace(marker,block(nav)+marker);
 if(path==='index.html'){
  const lead='<section class="primary-news"';
  if(!s.includes(lead))throw Error('Missing lead');
  result=result.replace(lead,block(front)+lead);
 }
 save(path,result);
}
for(const a of data.articles){
 const file='noticias/'+a.slug+'.html';
 if(!fs.existsSync(file))throw Error(file);
 const s=robots(read(file)).replace('<strong style="font-size:11px">Noticias IA</strong>','<strong style="font-size:13px"><a href="/sobre.html">Noticias IA</a></strong>').replace('<meta property="og:image" content="'+origin+'/assets/logo.png">','');
 if(s!==read(file))fs.writeFileSync(file,s);
}
const now=new Date().toISOString();
if(JSON.stringify(search.items)!==JSON.stringify(JSON.parse(read('search.json')).items)){
 search.generated=now;
 fs.writeFileSync('search.json',JSON.stringify(search,null,2)+'\n');
}
if(changed.length)updateSitemap(changed,now);
console.log('Especiales:',changed);
