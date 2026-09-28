// =====================================================================
// 2. SCROLL REVEAL — IntersectionObserver
//    Observa elementos con .reveal y .reveal-stagger y les agrega
//    la clase .visible cuando entran al viewport.
// =====================================================================
export function initScrollReveal() {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target); // Solo una vez
                }
            });
        },
        { threshold: 0.10, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
        revealObserver.observe(el);
    });
}
