// Modal de contacto: abre con cualquier disparador [data-contact]
// y envía el mensaje abriendo el cliente de correo (sin backend).
const DESTINO = 'contacto@asocanluz.org';

export function initContact() {
  const modal = document.getElementById('cmodal');
  if (!modal) return;

  const form = modal.querySelector('#cform');
  const ok = modal.querySelector('#cok');
  const closeBtns = modal.querySelectorAll('[data-cclose]');
  let lastFocus = null;

  function abrir(e) {
    if (e) e.preventDefault();
    lastFocus = document.activeElement;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    form?.classList.remove('hide');
    ok?.classList.remove('show');
    form?.reset();
    modal.querySelector('input,textarea')?.focus();
  }
  function cerrar() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    lastFocus?.focus();
  }

  document.querySelectorAll('[data-contact]').forEach(t => t.addEventListener('click', abrir));
  closeBtns.forEach(b => b.addEventListener('click', cerrar));
  modal.addEventListener('click', e => { if (e.target === modal) cerrar(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) cerrar();
  });

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const nombre = (d.get('nombre') || '').toString().trim();
    const correo = (d.get('correo') || '').toString().trim();
    const tel = (d.get('telefono') || '').toString().trim();
    const msg = (d.get('mensaje') || '').toString().trim();

    const asunto = `Mensaje de ${nombre || 'la web'} · ASOCANLUZ`;
    const cuerpo =
      `Nombre: ${nombre}\n` +
      `Correo: ${correo}\n` +
      (tel ? `Teléfono: ${tel}\n` : '') +
      `\n${msg}\n`;

    window.location.href =
      `mailto:${DESTINO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

    // muestra confirmación dentro del modal
    form.classList.add('hide');
    ok?.classList.add('show');
  });
}
