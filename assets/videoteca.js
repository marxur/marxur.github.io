(()=>{
  const root=document.querySelector('.library-ia'),form=root.querySelector('form');
  const field=form.querySelector('input'),channel=form.querySelector('select');
  const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const items=Array.from(root.querySelectorAll('[data-channel]'),node=>({node,text:norm(node.textContent)}));
  function refresh(){
    const terms=norm(field.value.trim()).split(/\s+/);
    let count=0;
    for(const {node,text} of items){
      node.hidden=!!(channel.value&&node.dataset.channel!==channel.value)||!terms.every(t=>text.includes(t));
      if(!node.hidden)count++;
      else if(node.playButton)node.querySelector('iframe')?.replaceWith(node.playButton);
    }
    for(const s of root.querySelectorAll('section'))s.hidden=!s.querySelector('[data-channel]:not([hidden])');
    root.querySelector('#matches').textContent=count?count+(count===1?' vídeo':' vídeos')+' entre selección y archivo':'No hay coincidencias. Prueba otro término o pulsa «Ver todos».';
  }
  form.hidden=false;form.addEventListener('input',refresh);form.addEventListener('change',refresh);
  form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('reset',()=>queueMicrotask(refresh));
  document.addEventListener('click',e=>{
    if(e.target.closest('#search-results a[href^="/videos.html#video-"]')){
      document.getElementById('search-dialog')?.close();
      form.reset();
    }
  });
  window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#video-')){form.reset();refresh();document.getElementById(location.hash.slice(1))?.scrollIntoView()}});
  refresh();
})();
