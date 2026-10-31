// =====================================================================
// 3. MENÚ MÓVIL — Toggle hamburger / menú overlay
// =====================================================================
const DESKTOP_BREAKPOINT = 860; // Igual que en css/responsive.css

export function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const menu      = document.getElementById('mobileMenu');
    if (!hamburger || !menu) return;

    function setMobileMenu(isOpen) {
        menu.classList.toggle('open', isOpen);
        hamburger.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen);
        hamburger.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    const isOpen = () => menu.classList.contains('open');

    // Botón hamburger
    hamburger.addEventListener('click', () => setMobileMenu(!isOpen()));

    // Cada link del menú lo cierra al navegar
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMobileMenu(false));
    });

    // Cerrar menú al hacer clic fuera del área de navegación
    menu.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) setMobileMenu(false);
    });

    // Cerrar con Escape y devolver el foco al botón
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen()) {
            setMobileMenu(false);
            hamburger.focus();
        }
    });

    // Si la ventana pasa a tamaño escritorio con el menú abierto, se cierra
    // (si no, el scroll del body quedaría bloqueado)
    window.addEventListener('resize', () => {
        if (isOpen() && window.innerWidth > DESKTOP_BREAKPOINT) setMobileMenu(false);
    });
}
