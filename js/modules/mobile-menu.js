// =====================================================================
// 3. MENÚ MÓVIL — Toggle hamburger / menú overlay
// =====================================================================
export function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const menu      = document.getElementById('mobileMenu');
    if (!hamburger || !menu) return;

    function toggleMobileMenu() {
        const isOpen = menu.classList.toggle('open');

        hamburger.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    // Botón hamburger
    hamburger.addEventListener('click', () => toggleMobileMenu());

    // Cada link del menú lo cierra al navegar
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => toggleMobileMenu());
    });

    // Cerrar menú al hacer clic fuera del área de navegación
    menu.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) toggleMobileMenu();
    });
}
