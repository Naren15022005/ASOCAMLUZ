// 1) MENÚ MÓVIL
export function initMenu(){
  const burger=document.getElementById('burger'), menu=document.getElementById('menu');
  if(!burger||!menu) return;
  burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.classList.remove('open');burger.setAttribute('aria-expanded',false);}));
}
