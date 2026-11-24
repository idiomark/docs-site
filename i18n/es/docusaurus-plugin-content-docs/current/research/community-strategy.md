# Estrategia de comunidad y plataformas de Idiomark

**Fecha:** 2025-02-12
**Estado:** Borrador
**Propietario:** Idiomark Team

---

## Principio núcleo: infraestructura, no club social

Idiomark es **infraestructura**. Los desarrolladores lo integran, construyen sobre él y lanzan productos. No estamos construyendo una comunidad por la comunidad misma - estamos construyendo un protocolo que funciona.

**Señal sobre ruido. Código sobre chat.**

---

## Estrategia de plataformas: async primero

Vamos a donde los desarrolladores ya están. No creamos lugares nuevos para que estén.

| Plataforma | Propósito | Compromiso | Estrategia |
|----------|---------|-----------|----------|
| **GitHub** | Código, bugs, características, discusiones | 2-3 h/semana | Hogar principal de toda interacción técnica |
| **YouTube** | Educación, awareness | 3-5 h/semana | Comunicación unidireccional, escala vía vídeo |
| **Twitter/X** | Anuncios, conversaciones rápidas | 15 min/día | Amplificación de señal, no soporte |
| **Discord** | **Ninguno. Todavía no.** | 0 h | Lanzar solo cuando la comunidad lo exija |

**Compromiso semanal total: 6-9 horas como máximo**

---

## La cuestión de Discord: por qué no tenemos uno (todavía)

### La verdad honesta

La mayoría de los proyectos de infraestructura no necesitan Discord. Anthropic no tiene Discord. Vercel no tiene Discord. El equipo de Postgres no tiene Discord.

No lo necesitan porque tratan sus productos como **infraestructura**, no como comunidades.

### Para qué sirve Discord
- Productos de consumo (juegos, apps, plataformas sociales)
- Startups en fase temprana construyendo *con* los usuarios
- Colaboración en tiempo real en proyectos activos
- Audiencias nativas de Discord (web3, gaming)

### Para lo que Discord NO sirve
- Protocolos de infraestructura
- Fundadores en solitario con tiempo limitado
- Proyectos donde las expectativas superan la capacidad
- Herramientas B2B para desarrolladores

### El problema del impuesto

Cada canal de Discord crea:
- Una expectativa de respuesta en tiempo real
- Una compulsión de "pasarse a comprobar" constantemente
- Ruido que ahoga la señal
- Culpa cuando se ignora

Como operador en solitario construyendo múltiples productos, no puedes permitirte este impuesto.

---

## Nuestro enfoque async-first

### GitHub: la única fuente de verdad

**Issues** - Bugs, peticiones de características, cambios disruptivos
- Etiquetar respuestas: `bug`, `enhancement`, `question`
- Triage semanal, no diario
- Deja que la comunidad se ayude entre sí

**Discussions** - Arquitectura, show-and-tell, ideas
- Categoría "Show Your Adapter"
- Propuestas de diseño
- Vitrinas de la comunidad

**Pull Requests** - Donde ocurre la colaboración real
- El code review es nuestro "chat"
- Las contribuciones son nuestro "engagement"

**Docs** - Soporte autoservicio (inviertes una vez, beneficias para siempre)
- Guías exhaustivas
- FAQ para preguntas comunes
- Ejemplos de código

### YouTube: comunicación unidireccional

- Contenido educativo que escala
- Los comentarios aportan engagement (responde cuando quieras)
- Sin expectativa de interacción en tiempo real
- El vídeo sirve a 1,000 espectadores con la misma facilidad que a 10

### Twitter/X: amplificación de señal

- Anunciar lanzamientos
- Compartir casos de uso interesantes
- Destacar el trabajo de la comunidad
- Conversaciones rápidas (DMs o respuestas)

---

## Cuándo SÍ lanzaremos Discord

Lanzaremos Discord **solo cuando** la comunidad lo exija. La señal será obvia.

### Métricas de disparo (todas deben cumplirse)

- ✅ Más de 500 estrellas en GitHub
- ✅ Gente pidiendo repetidamente un espacio de chat
- ✅ 5+ adaptadores comunitarios activos
- ✅ Múltiples contribuidores habituales
- ✅ Tienes ancho de banda para comprometer 3+ h/semana

### ¿Por qué estos umbrales?

**500 estrellas** = Suficientes usuarios para que algunos se ayuden orgánicamente entre sí
**Peticiones repetidas** = Necesidad genuina, no necesidad asumida
**5+ adaptadores** = Ecosistema suficiente para colaboración significativa
**Múltiples contribuidores** = La comunidad puede sostenerse sin ti
**Ancho de banda** = Puedes estar presente de verdad

---

## Config Discord-Lite (cuando lancemos)

Cuando lancemos Discord, será **mínimo por diseño**.

### Estructura

```
Idiomark
├── 📢 announcements      (read-only, you only)
├── 💻 show-your-work     (community posts adapters)
├── ❓ support            (redirects to GitHub - auto-response)
└── 🔒 locked             (all other channels)
```

### Reglas de compromiso

1. **Comprobar una vez por semana** - Respuestas en lote, no vivir dentro
2. **Fijar en todas partes** - "El soporte ocurre en GitHub Issues"
3. **Ignorar preguntas de bajo esfuerzo** - Deja que la comunidad responda o que se desvanezcan
4. **Responder solo a señal de alto valor** - Discusiones de arquitectura, reportes de bugs, vitrinas
5. **Sin chat general** - Esto no es un lugar para pasar el rato

### Alternativa solo-soporte

Aún más mínimo: Discord existe **solo** para soporte en tiempo real durante horas fijas, o usa un bot que encola preguntas para respuestas en lote.

---

## Filosofía de comunicación

### Cómo nos presentamos

No estamos desesperados por engagement. Estamos construyendo infraestructura real.

```
"We don't run a Discord. We run a protocol.

Support: GitHub Issues
Discussions: GitHub Discussions
Contributing: CONTRIBUTING.md
```

Esto señala madurez. No eres una startup mendigando engagement - estás construyendo infraestructura seria.

### Qué valoramos

- Código sobre chat
- Docs sobre DMs
- Issues sobre mensajes instantáneos
- Async sobre sync
- Largo plazo sobre corto plazo

---

## Presupuesto de tiempo: la realidad del operador en solitario

### Asignación semanal (6-9 horas en total)

| Actividad | Tiempo | Notas |
|----------|------|-------|
| Triage de GitHub Issues | 2 h | En lote una o dos veces por semana |
| GitHub Discussions | 1 h | Responder a hilos de alta señal |
| Actualizaciones de docs | 2 h | Respuestas de FAQ, aclaraciones |
| Producción de YouTube | 3-5 h | Guiones, grabación, edición |
| Twitter/X | 1.5 h | Distribuido a diario (15 min) |
| Discord | 0 h | Aún sin lanzar |

### Revisiones mensuales

Al final de cada mes, revisar:
- Recuento de estrellas en GitHub
- Contribuidores activos
- Recuento de adaptadores comunitarios
- Tiempo dedicado a la comunidad
- Peticiones de Discord/chat en tiempo real

**Lanzar Discord cuando** las métricas y la preparación se alineen.

---

## Anti-patrones a evitar

| Anti-patrón | Por qué | Alternativa |
|--------------|-----|-------------|
| Lanzar Discord "porque toca" | Crea expectativas que no puedes cumplir | Esperar a que la demanda sea obvia |
| Responder a todo al instante | Establece un precedente insostenible | Respuestas en lote, poner límites |
| Culpa por mensajes "perdidos" | No todos los mensajes merecen respuesta | Foco en interacciones de alta señal |
| Expandir la huella de plataformas | Cada plataforma nueva = más obligación | Menos plataformas, inversión más profunda |
| Medir el éxito por "engagement" | Ruido ≠ progreso | Contribuciones, estrellas, adaptadores |

---

## Métricas de éxito

### Indicadores adelantados
- Tasa de crecimiento de estrellas en GitHub
- Tiempo de respuesta a issues (en lote está bien)
- PRs de la comunidad
- Tráfico de docs y consultas de búsqueda

### Indicadores retardados
- Adaptadores comunitarios construidos
- Uso en producción (descargas de NPM)
- Citas/referencias en otros proyectos
- Visualizaciones y retención de YouTube

### Anti-métrica (NO optimizar)
- Recuento de miembros de Discord (no significa nada sin calidad)
- Volumen de mensajes (ruido ≠ valor)
- "Engagement" por el engagement en sí

---

## Próximos pasos

### Inmediato (ahora)
- [x] Documentar esta estrategia
- [ ] Añadir sección "Comunidad" al README con el enfoque async-first
- [ ] Configurar categorías de GitHub Discussions
- [ ] Crear docs de FAQ para preguntas comunes

### Corto plazo (0-3 meses)
- [ ] Ser receptivo en GitHub Issues
- [ ] Construir la librería de contenido de YouTube
- [ ] Monitorear peticiones de Discord de la comunidad
- [ ] Trackear métricas mensualmente

### Largo plazo (cuando las métricas alcancen los umbrales)
- [ ] Revisar la decisión de Discord
- [ ] Si es sí: Lanzar con configuración mínima
- [ ] Establecer expectativas claras de tiempo de respuesta
- [ ] Fijar redirección a GitHub para soporte

---

## Plantilla de mensajería

Para cualquiera que pregunte "¿Por qué no hay Discord?":

> Somos un equipo async-first. Toda la discusión técnica ocurre en GitHub, donde es buscable, referenciable y permanente.
>
> - **Bugs y características:** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
> - **Discusiones:** [GitHub Discussions](https://github.com/idiomark/idiomarkengine/discussions)
> - **Show Your Work:** Etiquétenos o usen #IdiomarkProtocol
> - **Actualizaciones:** vía el sitio web del proyecto
>
> Lanzaremos Discord cuando la comunidad demuestre necesidad de chat en tiempo real. Hasta entonces: el código habla más fuerte que el chat.

---

**Documentos relacionados:**
- [Estrategia de canal de YouTube](./youtube-channel-strategy.md)
- [Guías de contribución](../contributing.md)
- [Estándares de ingeniería](../engineering/standards.md)
