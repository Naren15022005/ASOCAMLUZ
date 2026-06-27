// 4) LIGHTBOX (galería)
export function initLightbox(){
  const lb=document.getElementById('lb'), lbImg=document.getElementById('lbImg'), lbClose=document.getElementById('lbClose');
  if(!lb||!lbImg||!lbClose) return;
  document.querySelectorAll('.shot').forEach(shot=>{
    shot.addEventListener('click',()=>{
      const full=shot.dataset.full;
      const img=shot.querySelector('img');
      // Solo abre si la imagen cargó correctamente
      if(img && img.complete && img.naturalWidth>0){
        lbImg.src=full||img.src; lb.classList.add('open'); document.body.style.overflow='hidden';
      }
    });
  });
  function cerrar(){lb.classList.remove('open');lbImg.src='';document.body.style.overflow='';}
  lbClose.addEventListener('click',cerrar);
  lb.addEventListener('click',(e)=>{if(e.target===lb)cerrar();});
  document.addEventListener('keydown',(e)=>{if(e.key==='Escape')cerrar();});
}
