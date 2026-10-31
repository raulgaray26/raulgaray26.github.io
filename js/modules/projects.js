// =====================================================================
// 2b. ACORDEÓN DE PROYECTOS — abrir/cerrar cada materia
//     Y FILTROS — búsqueda por nombre/tecnología + chips por materia
// =====================================================================

// Ajusta la altura animada del acordeón a su contenido actual
function syncSubjectHeight(group) {
    const content = group.querySelector('.subject-content');
    content.style.maxHeight = group.classList.contains('open') ? content.scrollHeight + 'px' : null;
}

function toggleSubject(group) {
    if (!group) return;
    const isOpen = group.classList.toggle('open');

    group.querySelector('.subject-header').setAttribute('aria-expanded', isOpen);
    syncSubjectHeight(group);
}

function openSubject(group) {
    if (!group.classList.contains('open')) toggleSubject(group);
}

function setSubjectFilter(subject, chipEl) {
    document.querySelectorAll('.filter-chip').forEach(chip => {
        const active = chip === chipEl;
        chip.classList.toggle('active', active);
        chip.setAttribute('aria-pressed', active);
    });

    document.querySelectorAll('.subject-group').forEach(group => {
        const matches = subject === 'all' || group.dataset.subject === subject;
        group.classList.toggle('hidden-filter', !matches);

        // Al filtrar por una materia específica, la abrimos automáticamente
        if (matches && subject !== 'all') openSubject(group);
    });

    filterProjects();
}

function filterProjects() {
    const term = document.getElementById('projectSearch').value.trim().toLowerCase();
    let anyVisible = false;

    document.querySelectorAll('.subject-group').forEach(group => {
        if (group.classList.contains('hidden-filter')) return;

        let visibleCount = 0;
        const cards = group.querySelectorAll('.project-card');

        cards.forEach(card => {
            const isPlaceholder = card.classList.contains('placeholder');
            if (!term) {
                card.classList.remove('hidden-filter');
                if (!isPlaceholder) visibleCount++;
                return;
            }
            if (isPlaceholder) {
                // Los placeholders no son proyectos reales: se ocultan durante la búsqueda
                card.classList.add('hidden-filter');
                return;
            }
            const haystack = card.textContent.toLowerCase();
            const matches = haystack.includes(term);
            card.classList.toggle('hidden-filter', !matches);
            if (matches) visibleCount++;
        });

        // Si hay búsqueda activa y no quedan proyectos visibles, oculta la materia entera
        const noResults = Boolean(term) && visibleCount === 0;
        group.classList.toggle('no-results', noResults);
        if (!noResults) anyVisible = true;

        // Con búsqueda activa, expandimos automáticamente las materias con resultados
        if (term && !noResults) openSubject(group);

        // Recalcula la altura del acordeón por si cambió el contenido visible
        syncSubjectHeight(group);
    });

    // Mensaje de "sin resultados" cuando la búsqueda no deja ninguna materia visible
    const empty = document.getElementById('projectsEmpty');
    if (empty) empty.hidden = anyVisible;
}

// Enlaza los eventos que antes estaban como onclick/oninput dentro del HTML
export function initProjects() {
    // Cabecera de cada materia: clic y teclado (Enter / Espacio)
    document.querySelectorAll('.subject-header').forEach(header => {
        header.addEventListener('click', () => {
            toggleSubject(header.closest('.subject-group'));
        });
        header.addEventListener('keydown', (event) => {
            if (event.target !== header) return; // Enter sobre "Ver en GitHub" debe abrir el link
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleSubject(header.closest('.subject-group'));
            }
        });
    });

    // "Ver en GitHub": no debe abrir/cerrar el acordeón
    document.querySelectorAll('.subject-gh-link').forEach(link => {
        link.addEventListener('click', (event) => event.stopPropagation());
    });

    // Chips de filtro por materia (usan su data-subject)
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => setSubjectFilter(chip.dataset.subject, chip));
    });

    // Buscador
    const search = document.getElementById('projectSearch');
    if (search) search.addEventListener('input', () => filterProjects());

    // Al cambiar el ancho (rotar el móvil, redimensionar) las tarjetas se
    // reacomodan y la altura fija del acordeón abierto quedaría corta
    let resizeFrame;
    window.addEventListener('resize', () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
            document.querySelectorAll('.subject-group.open').forEach(syncSubjectHeight);
        });
    });
}
