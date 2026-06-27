// Módulo compartido: preferencias del usuario.
// Otros módulos lo importan para coordinar el comportamiento (comunicación entre módulos).
export const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
