// =====================================================================
// 4. NAV ACTIVE LINK — Resalta el link de nav de la sección visible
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
                    const active = link.getAttribute('href') === `#${id}`;
                    link.style.color = active ? 'var(--text-primary)' : '';
                    link.classList.toggle('active', active);
                });
            });
        },
        { threshold: 0.45 }
    );

    sections.forEach(s => navObserver.observe(s));
}

// =====================================================================
// 5. NAV SCROLL BORDER — Sombra/borde más visible al hacer scroll
// =====================================================================
export function initNavScrollBorder() {
    const navEl = document.getElementById('mainNav');
    if (!navEl) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navEl.style.borderBottomColor = 'rgba(255,255,255,0.09)';
            navEl.style.boxShadow = '0 1px 0 rgba(255,255,255,0.04)';
        } else {
            navEl.style.borderBottomColor = 'rgba(255,255,255,0.04)';
            navEl.style.boxShadow = 'none';
        }
    }, { passive: true });
}
