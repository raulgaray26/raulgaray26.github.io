// =====================================================================
// 2b. ACORDEÓN DE PROYECTOS — abrir/cerrar cada materia
//     Y FILTROS — búsqueda por nombre/tecnología + chips por materia
// =====================================================================
function toggleSubject(group) {
    if (!group) return;
    const content = group.querySelector('.subject-content');
    const header  = group.querySelector('.subject-header');
    const isOpen  = group.classList.toggle('open');

    header.setAttribute('aria-expanded', isOpen);
    content.style.maxHeight = isOpen ? content.scrollHeight + 'px' : null;
}

let currentSubjectFilter = 'all';

function setSubjectFilter(subject, chipEl) {
    currentSubjectFilter = subject;

    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.classList.toggle('active', chip === chipEl);
    });

    document.querySelectorAll('.subject-group').forEach(group => {
        const matches = subject === 'all' || group.dataset.subject === subject;
        group.classList.toggle('hidden-filter', !matches);

        // Al filtrar por una materia específica, la abrimos automáticamente
        if (matches && subject !== 'all' && !group.classList.contains('open')) {
            toggleSubject(group);
        }
    });

    filterProjects();
}

function filterProjects() {
    const term = document.getElementById('projectSearch').value.trim().toLowerCase();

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
        const noResults = term && visibleCount === 0;
        group.style.display = noResults ? 'none' : '';

        // Con búsqueda activa, expandimos automáticamente las materias con resultados
        if (term && !noResults && !group.classList.contains('open')) {
            toggleSubject(group);
        }

        // Recalcula la altura del acordeón por si cambió el contenido visible
        if (group.classList.contains('open')) {
            const content = group.querySelector('.subject-content');
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });
}

// Enlaza los eventos que antes estaban como onclick/oninput dentro del HTML
export function initProjects() {
    // Cabecera de cada materia: clic y teclado (Enter / Espacio)
    document.querySelectorAll('.subject-header').forEach(header => {
        header.addEventListener('click', () => {
            toggleSubject(header.closest('.subject-group'));
        });
        header.addEventListener('keydown', (event) => {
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
}
