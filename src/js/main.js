// Punto de entrada: orquesta todos los módulos.
// Cada módulo se comunica con este archivo (y con prefs.js) mediante import/export.
import { initMenu } from './menu.js';
import { initReveal } from './reveal.js';
import { initCounters } from './counters.js';
import { initLightbox } from './lightbox.js';
import { initYear } from './year.js';
import { initHomeVideos } from './home-videos.js';
import { initContact } from './contact.js';

initMenu();
initReveal();
initCounters();
initLightbox();
initYear();
initHomeVideos();
initContact();
