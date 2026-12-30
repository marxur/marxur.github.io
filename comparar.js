const form=document.querySelector('#prueba');
function score(){for(const group of form.querySelectorAll('fieldset'))group.querySelector('output').value=group.querySelectorAll('input:checked').length+' / 5'}
form.addEventListener('change',score);form.addEventListener('reset',()=>requestAnimationFrame(score));window.addEventListener('pageshow',score);score();
