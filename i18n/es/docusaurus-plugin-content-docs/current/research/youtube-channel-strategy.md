# Estrategia del canal de YouTube de Idiomark

**Fecha:** 2025-02-12
**Estado:** Borrador
**Propietario:** Idiomark Team

---

## Visión general

Este documento describe la estrategia para el canal de YouTube de Idiomark, enfocada en la **adopción por desarrolladores** con un tono **técnico y directo**, operado como una empresa de **creador en solitario**.

**Objetivo principal:** Conseguir que los desarrolladores construyan adaptadores, integraciones y usen Idiomark en sus proyectos.

---

## Identidad del canal

### Voz y tono
- **Directo, sin relleno** - Ingenieros hablando con ingenieros
- **Código primero** - Mostrar, no solo contar
- **Auténtico sobre pulido** - Trabajo real, no valor de producción
- **Respetar el tiempo del desarrollador** - Ir al grano rápido

### Estilo visual (recomendación por decidir)
- Pendiente de decisiones de marca (colores, logo)
- Considerar: estética limpia de terminal, acentos con gradiente (en espejo con la interfaz web)
- Miniaturas: Texto en negrita, propuesta de valor clara, distracción mínima

---

## Estrategia de contenido: enfoque híbrido

El canal usará un **formato de contenido de cuatro tiers** para equilibrar alcance, educación y construcción de comunidad.

### Tier 1: Clips explicativos (60-90 segundos)

**Propósito:** Awareness, descubribilidad, valor rápido

**Temas:**
- "Qué es Idiomark en 60 segundos"
- "Una función que conocer: inyección de personalidad"
- "Por qué tu IA necesita un archivo de personalidad"
- "Idiomark vs. JSON: cuál es la diferencia"

**Producción:** Captura de pantalla + locución, edición mínima, entrega rápida

**Frecuencia:** 2-3 por semana

**Llamada a la acción:** "Lee la documentación" o "Construye un adaptador"

---

### Tier 2: Tutoriales de código (5-10 minutos)

**Propósito:** Educación de cómo-hacer, habilitación de desarrolladores

**Temas:**
- "Construye un adaptador de GitHub desde cero"
- "Usar la CLI de Idiomark para extracción de personalidad"
- "Integrar Idiomark en tu app Next.js"
- "Validar archivos Idiomark programáticamente"
- "Servidor de inferencia Idiomark: configuración y uso"

**Estructura:**
1. Planteamiento del problema (30 s)
2. Prerrequisitos (30 s)
3. Codificación en vivo (6-8 min)
4. Demo del resultado (1 min)
5. Recursos/enlaces (30 s)

**Producción:** Captura de pantalla, audio claro, capítulos con marcas de tiempo

**Frecuencia:** 1 por semana

**Llamada a la acción:** "Da una estrella al repo" o "Únete a Discord"

---

### Tier 3: Deep dives (15-20 minutos)

**Propósito:** Comprensión de arquitectura, conceptos avanzados

**Temas:**
- "Formato de archivo Idiomark: desglose completo"
- "V1 vs V2: entender el versionado de Idiomark"
- "Construyendo el framework de adaptadores desde primeros principios"
- "Rasgos Big Five: cómo modela Idiomark la personalidad"
- "Inyección de personalidad: deep dive de ingeniería de prompts"

**Estructura:**
1. Contexto y motivación (2 min)
2. Visión técnica (5 min)
3. Recorrido por el código (8 min)
4. Buenas prácticas (3 min)
5. Limitaciones y trabajo futuro (2 min)

**Producción:** Más pulido, diapositivas + código, secciones claras

**Frecuencia:** 2-3 por mes

**Llamada a la acción:** "Contribuye" o "Prueba la beta"

---

### Tier 4: Serie de construcción (20-30 minutos)

**Propósito:** Engagement comunitario, autenticidad, construir-en-público

**Formato:** Sesiones de desarrollo en vivo, sin pulir, resolución de problemas real

**Temas:**
- "Añadiendo el adaptador de Bluesky: Parte 1 - integración de API"
- "Debugging del rate limiter de Twitter"
- "Rediseñando el pipeline de extracción de personalidad"
- "Implementando funciones V2: integración de Big Five"

**Estructura:**
1. Qué estamos construyendo y por qué (2 min)
2. El problema/desafío (3 min)
3. Codificación y razonamiento en vivo (15-20 min)
4. Qué funcionó, qué no (3 min)
5. Próximos pasos (2 min)

**Producción:** Toma única, edición mínima, mostrar el debugging

**Frecuencia:** 1 por mes

**Llamada a la acción:** "Comenta qué adaptador quieres a continuación"

---

## Calendario de contenido de lanzamiento (primeras 8 semanas)

### Semanas 1-2: Fundación (clips explicativos)
1. ¿Qué es Idiomark?
2. Por qué importa la personalidad para la IA
3. El formato de archivo Idiomark explicado
4. Empezando con la CLI

### Semanas 3-4: Primeros tutoriales
1. Instalar y ejecutar la CLI de Idiomark
2. Extraer personalidad desde GitHub
3. Validar e inspeccionar archivos Idiomark
4. Generar respuestas con personalidad

### Semanas 5-6: Primer deep dive
1. Desglose completo de la arquitectura de Idiomark

### Semanas 7-8: Primera serie de construcción
1. Construyendo un adaptador personalizado (plataforma por decidir)

---

## Flujo de trabajo de producción (creador en solitario)

### Pre-producción
- Mantener backlog de temas (GitHub Issues o Projects)
- Guion de esquema aproximado, no palabra por palabra
- Preparar de antemano el entorno de código/ejemplos
- Grabaciones de prueba para la calidad de audio

### Producción
- Usar grabación de pantalla con tamaños de fuente claros
- Grabar audio por separado si es posible para mejor calidad
- Toma única para clips y serie de construcción
- Varias tomas para tutoriales si es necesario

### Post-producción
- Cortes rápidos para errores (no obsesionarse)
- Añadir marcadores de capítulo (crucial para formato largo)
- Escribir descripciones con marcas de tiempo
- Crear miniatura (herramienta o plantilla)

### Herramientas (recomendaciones)
- **Grabación:** OBS Studio (gratis) o CleanShot X
- **Audio:** Micrófono integrado o micrófono USB de $50-100
- **Edición:** DaVinci Resolve (gratis) o CapCut
- **Miniaturas:** Plantilla de Canva o Figma

---

## SEO y descubrimiento

### Fórmula de títulos
- Tutoriales: "Construye [X] con Idiomark | Tutorial de [tiempo]"
- Explicativos: "[X] en 60 segundos - Idiomark"
- Deep dives: "[Tema] desglose completo | Idiomark"
- Serie de construcción: "Construyendo [función] | Dev log #[N] de Idiomark"

### Etiquetas
- Núcleo: `Idiomark`, `Caracterización de personalidad`, `Personalidad de IA`
- Tecnología: `TypeScript`, `Node.js`, `Desarrollo de IA`
- Casos de uso: `Agentes de IA`, `Personalidad de chatbots`, `Personalización de LLMs`

### Estrategia de miniaturas
- Lado izquierdo: captura de código/terminal
- Lado derecho: titular en negrita
- Acento con gradiente (coincide con la marca)
- Alto contraste, legible a tamaño pequeño

---

## Integración con la comunidad

### Multiplataforma
- Anunciar vídeos en Discord
- Incrustar tutoriales en la documentación
- Compartir clips en Twitter/X
- Referenciar vídeos en el README de GitHub

### Bucle de feedback
- Terminar los vídeos con: "¿Qué deberíamos construir después?"
- Encuestar a la comunidad sobre temas de tutoriales
- Destacar adaptadores construidos por la comunidad
- Responder a comentarios con ejemplos de código

### Spotlight de contribuidores
- Vídeo mensual destacando un adaptador comunitario
- "Adapter Spotlight: [plataforma] por [contribuidor]"
- Anima las contribuciones, construye comunidad

---

## Métricas y éxito

### Indicadores adelantados (trackear semanalmente)
- Visualizaciones por vídeo
- Tasa de clics (miniaturas)
- Duración media de visualización (retención)
- Tasa de crecimiento de suscriptores
- Comentarios y engagement

### Indicadores retardados (trackear mensualmente)
- Correlación con estrellas/forks de GitHub
- Correlación con descargas de NPM
- Contribuciones de adaptadores desde los espectadores
- Crecimiento de miembros de Discord

### Criterios de éxito (objetivo a 6 meses)
- 1,000 suscriptores
- 10,000 visualizaciones totales
- 5+ adaptadores comunitarios atribuidos al canal
- Correlación directa con el tráfico de GitHub

---

## Consideraciones futuras

### Corto plazo (0-3 meses)
- Establecer un calendario consistente
- Construir la librería de contenido inicial
- Desarrollar plantilla de miniaturas
- Integrar con la documentación existente

### Medio plazo (3-6 meses)
- Experimentar con YouTube Shorts para clips
- Participaciones invitadas de miembros de la comunidad
- Sesiones de Q&A con codificación en vivo
- Patrocinios/donaciones si es sostenible

### Largo plazo (6-12 meses)
- Serie de curso o taller
- Charlas en conferencias (grabadas)
- Partnerships de plataformas
- Monetización (si se alinea con la misión)

---

## Cuestiones abiertas

1. **Marca:** ¿Cuáles son los colores y el logo oficiales de la marca Idiomark?
2. **Recursos:** ¿Hay presupuesto disponible para micrófono, software de edición o herramientas de miniaturas?
3. **Plataforma:** ¿Deberíamos distribuir también en PeerTube, o solo YouTube por ahora?
4. **Hosting:** ¿Dónde se almacenarán los archivos de vídeo para incrustarlos en la documentación?
5. **Frecuencia:** ¿Es sostenible la cadencia semanal, o deberíamos empezar quincenal?

---

## Próximos pasos

1. [ ] Confirmar colores de marca e identidad visual
2. [ ] Configurar el canal de YouTube con la marca
3. [ ] Crear plantilla de miniaturas en Figma/Canva
4. [ ] Grabar los primeros 4 clips explicativos
5. [ ] Lanzar con 2-3 vídeos publicados
6. [ ] Anunciar en Discord, Twitter, GitHub
7. [ ] Revisar métricas a los 30 días, ajustar estrategia

---

**Referencias:**
- [README de Idiomark](../intro.md)
- [Guías de contribución](../contributing.md)
- [Estándares de ingeniería](../engineering/standards.md)
