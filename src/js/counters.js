// 3) CONTADORES
import { reduce } from './prefs.js';

export function initCounters(){
  function animar(el){const meta=+el.dataset.count;if(reduce){el.textContent=meta.toLocaleString('es-CO');return;}
    let a=0;const p=Math.max(1,Math.ceil(meta/60));const t=setInterval(()=>{a+=p;if(a>=meta){a=meta;clearInterval(t);}el.textContent=a.toLocaleString('es-CO');},22);}
  const ioN=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){animar(e.target);ioN.unobserve(e.target);}});},{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(el=>ioN.observe(el));
}
