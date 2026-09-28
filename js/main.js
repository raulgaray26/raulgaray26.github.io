// =====================================================================
// MAIN.JS — Punto de entrada de la página
// Cada módulo vive en js/modules/ y se inicializa aquí.
//   1. Efecto de escritura (typing) en el Hero      → modules/typing.js
//   2. Scroll Reveal con IntersectionObserver       → modules/reveal.js
//   2b. Acordeón + filtros de proyectos             → modules/projects.js
//   3. Toggle del menú móvil                        → modules/mobile-menu.js
//   4-5. Link activo y borde de la nav              → modules/nav.js
// =====================================================================
import { initTyping } from './modules/typing.js';
import { initScrollReveal } from './modules/reveal.js';
import { initProjects } from './modules/projects.js';
import { initMobileMenu } from './modules/mobile-menu.js';
import { initActiveNavLink, initNavScrollBorder } from './modules/nav.js';

initTyping();
initScrollReveal();
initProjects();
initMobileMenu();
initActiveNavLink();
initNavScrollBorder();
