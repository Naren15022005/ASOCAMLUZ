// ============================================================
//  PORTAL DE VIDEOS · lógica de la vista completa (videos.html)
//  Reutiliza módulos compartidos (menú, año) e import del origen de datos.
// ============================================================
import { initMenu } from './menu.js';
import { initYear } from './year.js';
import { initContact } from './contact.js';
import {
  videos, soloVideos, soloReels, porId,
  urlMiniatura, urlEmbed,
} from './data/videos.js';

initMenu();
initYear();
initContact();

/* -------- helpers de plantilla -------- */
const iconUse = id => `<svg class="ico"><use href="#${id}"/></svg>`;
const tipoIcono = v => (v.tipo === 'reel' ? 'i-reel' : 'i-film');
const tipoTexto = v => (v.tipo === 'reel' ? 'Reel' : 'Video');

function thumbImg(v, phClass = 'ph') {
  const src = urlMiniatura(v);
  const ph = `<span class="${phClass}">${iconUse('i-image')}</span>`;
  if (!src) return ph;
  return `<img src="${src}" alt="" loading="lazy" onerror="this.remove()">${ph}`;
}

/* ============================================================
   1) REPRODUCTOR PRINCIPAL
============================================================ */
const player = document.getElementById('player');
const playerEmpty = document.getElementById('playerEmpty');
const playerHint = document.getElementById('playerHint');
const playerTitle = document.getElementById('playerTitle');
const playerDesc = document.getElementById('playerDesc');
const playerBadge = document.getElementById('playerBadge');
const playerDur = document.getElementById('playerDur');

let actual = null;

function cargarVideo(v, { push = true } = {}) {
  if (!v) return;
  actual = v;

  // iframe o aviso si aún no hay ID
  const embed = urlEmbed(v, { autoplay: true });
  if (embed) {
    player.innerHTML = `<iframe src="${embed}" title="${v.titulo}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    player.innerHTML = `<div class="player-empty">${iconUse('i-film')}<p>${v.titulo}</p><small>Aún no se ha enlazado el ID de YouTube de este video.</small></div>`;
  }

  playerTitle.textContent = v.titulo;
  playerDesc.textContent = v.desc;
  playerBadge.innerHTML = `${iconUse(tipoIcono(v))}<span>${tipoTexto(v)}</span>`;
  if (playerDur) playerDur.innerHTML = `${iconUse('i-clock')}<span>${v.duracion}</span>`;

  // marca activo en la lista
  document.querySelectorAll('.pl-item').forEach(li =>
    li.classList.toggle('is-active', li.dataset.id === v.id));

  if (push) history.replaceState(null, '', `#${v.id}`);
  document.getElementById('watch').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ============================================================
   2) LISTA "A CONTINUACIÓN"  (todos los videos en orden)
============================================================ */
const playlist = document.getElementById('playlist');
const playlistCount = document.getElementById('playlistCount');

function renderPlaylist() {
  playlist.innerHTML = videos.map(v => `
    <li class="pl-item" data-id="${v.id}">
      <div class="pl-thumb">
        ${thumbImg(v, 'ph')}
        <span class="pl-dur">${v.duracion}</span>
      </div>
      <div class="pl-body">
        <b>${v.titulo}</b>
        <span>${iconUse(tipoIcono(v))} ${tipoTexto(v)}</span>
      </div>
    </li>`).join('');
  playlistCount.textContent = `${videos.length} videos`;

  playlist.querySelectorAll('.pl-item').forEach(li =>
    li.addEventListener('click', () => {
      const v = porId(li.dataset.id);
      if (v.tipo === 'reel') abrirReel(v); else cargarVideo(v);
    }));
}

/* ============================================================
   3) BIBLIOTECA (galería filtrable)
============================================================ */
const grid = document.getElementById('grid');
const filters = document.getElementById('filters');
const filterCount = document.getElementById('filterCount');
let filtroActivo = 'todos';

function listaFiltrada() {
  if (filtroActivo === 'video') return soloVideos;
  if (filtroActivo === 'reel') return soloReels;
  return videos;
}

function renderGrid() {
  const lista = listaFiltrada();
  if (filterCount) {
    const n = lista.length;
    filterCount.textContent = `${n} ${n === 1 ? 'resultado' : 'resultados'}`;
  }
  if (!lista.length) {
    grid.innerHTML = `<p class="empty-note">No hay videos en esta categoría todavía.</p>`;
    return;
  }
  grid.innerHTML = lista.map(v => `
    <article class="vthumb-card" data-id="${v.id}">
      <div class="vthumb">
        ${thumbImg(v, 'ph')}
        <span class="tag-type">${iconUse(tipoIcono(v))} ${tipoTexto(v)}</span>
        <span class="dur">${v.duracion}</span>
        <span class="play-badge"><span>${iconUse('i-play')}</span></span>
      </div>
      <div class="vcard-body">
        <h3>${v.titulo}</h3>
        <p>${v.desc}</p>
      </div>
    </article>`).join('');

  grid.querySelectorAll('.vthumb-card').forEach(card =>
    card.addEventListener('click', () => {
      const v = porId(card.dataset.id);
      if (v.tipo === 'reel') abrirReel(v); else cargarVideo(v);
    }));
}

filters.querySelectorAll('.chip').forEach(chip =>
  chip.addEventListener('click', () => {
    filtroActivo = chip.dataset.filter;
    filters.querySelectorAll('.chip').forEach(c => {
      const on = c === chip;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-selected', on);
    });
    renderGrid();
  }));

/* ============================================================
   4) REELS (carrusel + modal con navegación)
============================================================ */
const reels = document.getElementById('reels');

function renderReels() {
  reels.innerHTML = soloReels.map(v => `
    <article class="reel-card" data-id="${v.id}">
      <div class="reel-thumb">
        ${thumbImg(v, 'ph')}
        <span class="play-badge"><span>${iconUse('i-play')}</span></span>
        <div class="reel-meta">
          <b>${v.titulo}</b>
          <span>${iconUse('i-clock')} ${v.duracion}</span>
        </div>
      </div>
    </article>`).join('');

  reels.querySelectorAll('.reel-card').forEach(card =>
    card.addEventListener('click', () => abrirReel(porId(card.dataset.id))));
}

// flechas del carrusel
const reelPrev = document.getElementById('reelPrev');
const reelNext = document.getElementById('reelNext');
const paso = () => Math.max(220, reels.clientWidth * 0.8);
reelPrev.addEventListener('click', () => reels.scrollBy({ left: -paso(), behavior: 'smooth' }));
reelNext.addEventListener('click', () => reels.scrollBy({ left: paso(), behavior: 'smooth' }));

// modal
const reelModal = document.getElementById('reelModal');
const reelPlayer = document.getElementById('reelPlayer');
const reelTitle = document.getElementById('reelTitle');
const reelDesc = document.getElementById('reelDesc');
const reelClose = document.getElementById('reelClose');
const reelMPrev = document.getElementById('reelMPrev');
const reelMNext = document.getElementById('reelMNext');
let reelIndex = 0;

function abrirReel(v) {
  reelIndex = soloReels.findIndex(r => r.id === v.id);
  pintarReel();
  reelModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function pintarReel() {
  const v = soloReels[reelIndex];
  const embed = urlEmbed(v, { autoplay: true });
  reelPlayer.innerHTML = embed
    ? `<iframe src="${embed}" title="${v.titulo}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
    : `<div class="player-empty">${iconUse('i-reel')}<p>${v.titulo}</p><small>Aún no se ha enlazado el ID de YouTube.</small></div>`;
  reelTitle.textContent = v.titulo;
  reelDesc.textContent = v.desc;
}
function cerrarReel() {
  reelModal.classList.remove('open');
  reelPlayer.innerHTML = '';
  document.body.style.overflow = '';
}
function navReel(dir) {
  reelIndex = (reelIndex + dir + soloReels.length) % soloReels.length;
  pintarReel();
}
reelClose.addEventListener('click', cerrarReel);
reelMPrev.addEventListener('click', () => navReel(-1));
reelMNext.addEventListener('click', () => navReel(1));
reelModal.addEventListener('click', e => { if (e.target === reelModal) cerrarReel(); });
document.addEventListener('keydown', e => {
  if (!reelModal.classList.contains('open')) return;
  if (e.key === 'Escape') cerrarReel();
  if (e.key === 'ArrowRight') navReel(1);
  if (e.key === 'ArrowLeft') navReel(-1);
});

/* ============================================================
   5) ARRANQUE
============================================================ */
renderPlaylist();
renderGrid();
renderReels();

// carga inicial: respeta el #hash (enlaces desde la home) o el primer video
const inicial = porId(location.hash.replace('#', '')) || soloVideos[0] || videos[0];
if (inicial) {
  if (inicial.tipo === 'reel') {
    cargarVideo(soloVideos[0] || videos[0], { push: false });
    abrirReel(inicial);
  } else {
    cargarVideo(inicial, { push: false });
  }
}
