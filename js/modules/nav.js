// =====================================================================
// 4. NAV ACTIVE LINK — Resalta el link de nav de la sección visible
//    Usa una franja horizontal en el centro de la pantalla (rootMargin)
//    en lugar de un % de la sección: así también funciona con secciones
//    más altas que la pantalla (p. ej. Proyectos con materias abiertas).
// =====================================================================
export function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            });
        },
        { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach(s => navObserver.observe(s));
}

// =====================================================================
// 5. NAV SCROLL BORDER — Sombra/borde más visible al hacer scroll
//    (los estilos de .scrolled viven en css/components/nav.css)
// =====================================================================
export function initNavScrollBorder() {
    const navEl = document.getElementById('mainNav');
    if (!navEl) return;

    const update = () => navEl.classList.toggle('scrolled', window.scrollY > 30);

    window.addEventListener('scroll', update, { passive: true });
    update(); // Estado correcto si la página carga ya scrolleada
}
