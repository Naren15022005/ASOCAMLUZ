// ============================================================
//  ORIGEN DE DATOS DE VIDEOS  (compartido entre home y portal)
//  -----------------------------------------------------------
//  Para añadir un video real solo pega su ID de YouTube en "youtube".
//  El ID es lo que va después de "watch?v=" o de "youtu.be/".
//    Ej:  https://www.youtube.com/watch?v=dQw4w9WgXcQ  →  youtube: 'dQw4w9WgXcQ'
//
//  tipo: 'video'  → horizontal (16:9), va en la galería principal.
//  tipo: 'reel'   → vertical (9:16), va en el carrusel de reels.
//  destacado: true → aparece también en la vista Home.
// ============================================================

export const videos = [
  {
    id: 'historia',
    youtube: '',                       // ← pega aquí el ID de YouTube
    titulo: 'De la semilla a la empresa',
    desc: 'El documental completo de cómo el Fondo Emprender del SENA transformó a la asociación.',
    tipo: 'video',
    duracion: '8:24',
    destacado: true,
  },
  {
    id: 'entrega',
    youtube: '',
    titulo: 'El día de la entrega del capital semilla',
    desc: 'El momento en que llegaron los recursos y arrancó la transformación.',
    tipo: 'video',
    duracion: '4:10',
    destacado: true,
  },
  {
    id: 'planta',
    youtube: '',
    titulo: 'La planta funcionando',
    desc: 'Un recorrido por el proceso de transformación de nuestros productos.',
    tipo: 'video',
    duracion: '3:35',
    destacado: true,
  },
  {
    id: 'plan-negocio',
    youtube: '',
    titulo: 'Cómo formulamos el plan de negocio',
    desc: 'Talleres y asesoría del SENA para pensar como empresa sin dejar de ser campo.',
    tipo: 'video',
    duracion: '6:02',
  },
  {
    id: 'familias',
    youtube: '',
    titulo: 'Las familias detrás de la asociación',
    desc: 'Testimonios de quienes hoy tienen empleo formal en el campo.',
    tipo: 'video',
    duracion: '5:18',
  },
  {
    id: 'marca',
    youtube: '',
    titulo: 'El nacimiento de nuestra marca',
    desc: 'Del producto a granel a una marca propia en el mercado.',
    tipo: 'video',
    duracion: '2:47',
  },

  // ----------------------------- REELS -----------------------------
  {
    id: 'reel-cosecha',
    youtube: '',
    titulo: 'Cosecha del día',
    desc: 'Un minuto en el campo.',
    tipo: 'reel',
    duracion: '0:48',
    destacado: true,
  },
  {
    id: 'reel-equipo',
    youtube: '',
    titulo: 'El equipo en acción',
    desc: 'Manos que hacen la empresa.',
    tipo: 'reel',
    duracion: '0:32',
  },
  {
    id: 'reel-antes-despues',
    youtube: '',
    titulo: 'Antes y después',
    desc: 'La transformación en segundos.',
    tipo: 'reel',
    duracion: '0:21',
  },
  {
    id: 'reel-testimonio',
    youtube: '',
    titulo: 'Una voz del campo',
    desc: 'Testimonio corto de una asociada.',
    tipo: 'reel',
    duracion: '0:55',
  },
];

// ---- Selecciones derivadas (las consumen home y portal) ----
export const soloVideos = videos.filter(v => v.tipo === 'video');
export const soloReels  = videos.filter(v => v.tipo === 'reel');
export const destacados = videos.filter(v => v.destacado);

export const porId = id => videos.find(v => v.id === id);

// ---- Utilidades de URL de YouTube ----
export const urlMiniatura = v =>
  v.youtube ? `https://img.youtube.com/vi/${v.youtube}/hqdefault.jpg` : '';

export const urlEmbed = (v, { autoplay = false } = {}) =>
  v.youtube
    ? `https://www.youtube-nocookie.com/embed/${v.youtube}?rel=0&modestbranding=1${autoplay ? '&autoplay=1' : ''}`
    : '';
