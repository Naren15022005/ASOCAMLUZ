# ASOCANLUZ

Web para la asociación campesina con agradecimientos al SENA y Fondo Emprender.

## Stack

- HTML + CSS moderno (variables, `clamp()`, media queries)
- JavaScript vanilla con **ES modules**
- **Vite** como envoltorio de desarrollo (sin framework, sin Tailwind)
- Desplegado en **Vercel**

## Estructura

```
index.html            → marcado + sprite de iconos SVG
src/css/main.css      → todos los estilos
src/js/
  ├─ main.js          → punto de entrada, orquesta los módulos
  ├─ prefs.js         → preferencias compartidas (reduce-motion)
  ├─ menu.js          → menú móvil
  ├─ reveal.js        → animación al hacer scroll
  ├─ counters.js      → contadores animados (importa prefs.js)
  ├─ lightbox.js      → galería ampliada
  └─ year.js          → año del footer
public/
  ├─ fotos/           → coloca aquí tus imágenes (portada.jpg, antes.jpg, g1.jpg…)
  └─ videos/          → coloca aquí tus videos (historia.mp4…)
```

Los módulos se comunican entre sí mediante `import`/`export`: `main.js` importa y
ejecuta cada módulo, y `counters.js` reutiliza la preferencia definida en `prefs.js`.

## Desarrollo

```bash
npm install
npm run dev      # servidor local con recarga en caliente
npm run build    # genera /dist para producción
npm run preview  # previsualiza el build
```

## Imágenes y videos

Coloca tus archivos en `public/fotos/` y `public/videos/` con los mismos nombres
que referencia el HTML (p. ej. `public/fotos/portada.jpg`). Vite los publica en la
raíz del sitio, así las rutas `fotos/...` y `videos/...` siguen funcionando sin cambios.

## Despliegue en Vercel

El repositorio incluye `vercel.json`. Importa el repo en Vercel: detecta Vite,
ejecuta `vite build` y publica la carpeta `dist`.
