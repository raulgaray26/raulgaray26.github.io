# Portafolio Académico - Raúl Garay Vinueza

Bienvenido al repositorio central de mi portafolio académico. Soy estudiante de **Ingeniería en Computación** en la Universidad de Especialidades Espíritu Santo (UEES) en Guayaquil, Ecuador.

**[Visita mi portafolio web aquí](https://raulgaray26.github.io)**

---

## Objetivo de este Repositorio
Este repositorio funciona exclusivamente como un índice y vista previa de mi evolución académica y técnica. 

Siguiendo las buenas prácticas de control de versiones, **el código fuente de cada proyecto no se almacena directamente aquí**. Cada proyecto vive en su propio repositorio independiente para mantener un historial de commits atómico y limpio.

## Estructura de Navegación
Las carpetas de este repositorio están organizadas utilizando la siguiente nomenclatura exacta:
`Año - Periodo - Nombre de la Materia`

Mi periodo más reciente es el **sexto semestre** (periodo **2026 - 2**), ya culminado. El repositorio cuenta con la siguiente estructura de materias:

* 📁 `2026 - 1 - Análisis de Algoritmos`
* 📁 `2026 - 1 - Lenguajes de Programación`
* 📁 `2026 - 1 - Sistemas Distribuidos`
* 📁 `2026 - 2 - Desarrollo de Aplicaciones Web`
* 📁 `2026 - 2 - Procesamiento Masivo de Datos`

Dentro de cada carpeta de materia encontrarás un archivo `README.md` que lista los proyectos desarrollados en esa asignatura, junto con los enlaces directos a sus repositorios oficiales.

## Cómo está construida la página
La página web es un sitio estático que **GitHub Pages compila automáticamente con Jekyll** en cada push; no hace falta ningún paso de build manual.

| Ruta | Contenido |
|---|---|
| `index.html` | Esqueleto de la página: ensambla las secciones |
| `_includes/sections/` | Cada sección de la página (hero, sobre mí, proyectos, etc.) |
| `_includes/components/` | Piezas reutilizables (tarjeta de proyecto, acordeón de materia, tarjeta de tecnología) |
| `_includes/icons/` | Íconos SVG |
| `_data/subjects.yml` | **Materias y proyectos** |
| `_data/certifications.yml` | Certificaciones / badges |
| `_data/stack.yml` | Stack tecnológico |
| `_config.yml` | Datos generales: periodo y semestre actual |
| `css/` · `js/` · `assets/` | Estilos, scripts (módulos ES) e imágenes |

### Agregar una materia o un proyecto
1. Agrega la materia (o el proyecto dentro de su materia) en `_data/subjects.yml`.
2. Crea la carpeta `Año - Periodo - Nombre de la Materia` con su `README.md` siguiendo el formato de las demás.
3. Haz push: la sección de proyectos, los filtros y el árbol de "Estructura" se actualizan solos.

Al empezar un nuevo periodo, actualiza `current_period` y `current_semester` en `_config.yml`.

### Vista previa local (opcional)
Requiere Docker. Desde la raíz del repositorio:

```bash
docker run --rm -it -p 4000:4000 -v "${PWD}:/srv/jekyll" -w /srv/jekyll ruby:3.2 bash -c "gem install github-pages webrick && jekyll serve --host 0.0.0.0"
```

Luego abre `http://localhost:4000`.

---
*Este portafolio es un recurso vivo que se actualiza continuamente conforme avanzo en mi carrera profesional.*
