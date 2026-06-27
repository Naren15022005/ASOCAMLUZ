// 5) AÑO
export function initYear(){
  const el=document.getElementById('anio');
  if(el) el.textContent=new Date().getFullYear();
}
