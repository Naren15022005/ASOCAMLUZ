// Render de videos destacados en la HOME.
// Comparte el mismo origen de datos que el portal (data/videos.js),
// así home y videos.html nunca se desincronizan.
import { destacados, urlMiniatura } from './data/videos.js';

const iconUse = id => `<svg class="ico"><use href="#${id}"/></svg>`;
const tipoIcono = v => (v.tipo === 'reel' ? 'i-play' : 'i-play');
const tipoTexto = v => (v.tipo === 'reel' ? 'Reel' : 'Video');

function thumb(v) {
  const src = urlMiniatura(v);
  const ph = `<span class="note">${iconUse('i-image')}<small>${v.titulo}</small></span>`;
  return src ? `<img src="${src}" alt="" loading="lazy" onerror="this.remove()">${ph}` : ph;
}

function card(v, destacada = false) {
  return `
    <a class="hv-card${destacada ? ' hv-feat' : ''}" href="videos.html#${v.id}">
      <figure class="frame hv-thumb">
        ${thumb(v)}
        <span class="hv-type">${iconUse(v.tipo === 'reel' ? 'i-play' : 'i-play')} ${tipoTexto(v)}</span>
        <span class="hv-dur">${v.duracion}</span>
        <span class="play"><span>${iconUse('i-play')}</span></span>
      </figure>
      <div class="hv-body">
        <h3>${v.titulo}</h3>
        ${destacada ? `<p>${v.desc}</p>` : ''}
      </div>
    </a>`;
}

export function initHomeVideos() {
  const cont = document.getElementById('homeVideos');
  if (!cont || !destacados.length) return;

  const [principal, ...resto] = destacados;
  cont.innerHTML = `
    ${card(principal, true)}
    <div class="hv-side">
      ${resto.slice(0, 4).map(v => card(v)).join('')}
    </div>`;
}
