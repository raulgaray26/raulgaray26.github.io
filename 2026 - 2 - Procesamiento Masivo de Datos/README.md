# 2026 - 2 - Procesamiento Masivo de Datos

Bienvenido a la carpeta de la materia **Procesamiento Masivo de Datos** (Periodo 2026 - 2). 

En este espacio se documentan y listan todos los proyectos académicos desarrollados durante el curso. Cada proyecto documentado a continuación se encuentra alojado en su propio repositorio independiente.

## Proyectos del Curso

*Curso Terminado.*

### 1. [Alerta Temprana de Brotes 01 - Finalizado]
* **Descripción:** Sistema de alerta temprana que predice qué provincias del Ecuador tendrán un brote de dengue o leptospirosis con 2, 3 y 4 semanas de anticipación. Cruza los casos del MSP con lluvia (CHIRPS), temperatura y humedad (Open-Meteo), agua estancada (Sentinel-1) y población. Los datos se cargan en HDFS, se procesan con Spark, se entrenan modelos Random Forest y GBT con MLlib, y Kafka con Spark Structured Streaming calcula el riesgo en vivo, que se muestra en un dashboard con mapa de riesgo y ranking de provincias. Todo el sistema se levanta con Docker Compose. Es un prototipo académico, no una alerta oficial.
* **Tecnologías:** Python, Apache Spark, Kafka, HDFS, MLlib, FastAPI, React, Docker
* **Estado:** Finalizado
* **Repositorio Oficial:** [Link](https://github.com/raulgaray26/alerta-temprana-brotes)

---
[Volver al Portafolio Principal](https://github.com/raulgaray26/raulgaray26.github.io)
