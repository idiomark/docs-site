# Hoja de ruta de Idiomark

**Versión**: 1.1.0 | **Última actualización**: 2026-02-12

---

## Visión

Idiomark aspira a convertirse en el estándar universal para la representación de la personalidad en IA — el "OAuth de la personalidad" que permite a los sistemas de IA comunicarse de formas auténticas y personalizadas. Nuestro objetivo es que cada interacción con una IA se sienta como hablar con una persona real, no con un asistente corporativo genérico.

**Objetivo a largo plazo**: que Idiomark se convierta en el estándar de facto para la inyección de personalidad en todas las plataformas de IA, proveedores de modelos y aplicaciones.

---

## Versión 1.0 - Fundación ✅ (Completa)

**Estado**: Lanzada | **Lanzamiento**: 2026-02

### Completado

- [x] Especificación del protocolo (docs/spec.md)
- [x] Motor de extracción central
- [x] Formato de archivo Idiomark v1.0
- [x] **60 adaptadores de plataforma** en 10 categorías:
  - **Redes sociales** (12): Twitter, Reddit, Mastodon, Bluesky, Pinterest, Instagram, TikTok, Threads, Tumblr, Snapchat, Facebook, Ask.fm
  - **Desarrollo** (7): GitHub, GitLab, Bitbucket, Codeberg, DEV.to, Codewars, LeetCode
  - **Foros** (6): Stack Exchange, Hacker News, Discourse, phpBB, XenForo, Quora
  - **Chat y mensajería** (5): Discord, Telegram, Slack, WhatsApp, Signal
  - **Plataformas de contenido** (12): YouTube, Flickr, Medium, Twitch, Vimeo, SoundCloud, Spotify, WordPress, Substack, Goodreads, Letterboxd, TripAdvisor
  - **Profesional** (3): LinkedIn, Behance, Yelp
  - **Gaming** (7): Minecraft, Roblox, VRChat, Fortnite, Steam, Xbox, Epic Games
  - **Email** (2): Gmail, Outlook
  - **Salud y fitness** (4): Strava, Oura Ring, Whoop, Fitbit
  - **Productividad** (1): Notion
- [x] Herramienta CLI con comandos:
  - [x] `idiomark extract` - Extraer personalidad de plataformas
  - [x] `idiomark validate` - Validar archivos Idiomark
  - [x] `idiomark serve` - Servidor de inferencia local
  - [x] `idiomark info` - Mostrar información del archivo Idiomark
  - [x] `idiomark chat` - Chat interactivo de personalidad
  - [x] `idiomark apply` - Aplicar personalidad a prompts
- [x] SDK para desarrolladores (TypeScript)
- [x] Interfaz web con página de resultados de demostración
- [x] Plantillas de prompts para inferencia de personalidad
- [x] Sitio de documentación multilingüe (8 idiomas)
- [x] Registro de adaptadores con soporte OAuth/Bot/API key
- [x] Formato de personalidad V2 con rasgos avanzados

### En progreso

- [ ] Finalización del flujo de autenticación OAuth (algunos adaptadores)
- [ ] Pipeline de análisis NLP mejorado
- [ ] Suite de pruebas completa
- [ ] Extensión de navegador
- [ ] SDKs móviles (iOS/Android)

### Limitaciones conocidas

- Configuración de autenticación manual requerida para la mayoría de las plataformas
- El flujo OAuth necesita pulido de UI/UX
- Aún no hay servicio alojado disponible
- Análisis de personalidad avanzado (sentimiento/contexto) en desarrollo

---

## Versión 1.1 - Expansión de plataformas (Actual)

**Estado**: Beta | **Lanzamiento objetivo**: 2026-05

### Expansión de plataformas (mayormente completa ✅)

Con 60 adaptadores ya implementados, nuestro objetivo de cobertura de plataformas se ha superado con creces. Trabajo restante:

- [ ] Adaptador genérico de feeds RSS/Atom
- [ ] Plataformas de nicho adicionales (solicitudes de la comunidad)
- [ ] Generador de plantillas de adaptadores para adiciones rápidas de plataformas

### OAuth y autenticación

- [ ] Implementación completa del flujo OAuth 2.0 con UI
- [ ] Almacenamiento y renovación segura de tokens (almacenamiento local cifrado)
- [ ] Gestión de sesiones multiusuario
- [ ] Manejo de revocación
- [ ] Servidor de callbacks OAuth para desarrollo local

### Experiencia de desarrollador

- [ ] SDK de Python (alfa)
- [ ] SDK de Go (planificado)
- [ ] SDK de Rust (interés de la comunidad)
- [ ] Playground web interactivo
- [ ] CLI de desarrollo de adaptadores (`idiomark adapter:create`)

### Infraestructura de hosting

- [ ] Despliegue en la nube (Vercel/AWS)
- [ ] API de servicio de extracción administrado
- [ ] Gestión de rate limiting y cuotas
- [ ] Dashboard básico de analíticas
- [ ] Opción de despliegue Docker autoalojado

---

## Versión 1.2 - Capa de inteligencia (3-6 meses)

**Lanzamiento objetivo**: 2026-08

### Alianzas con modelos de IA

- [ ] Integración con OpenRouter
- [ ] API de Anthropic Claude
- [ ] OpenAI GPT-4/GPT-5
- [ ] Soporte de modelos open source (Llama, Mistral)
- [ ] Endpoints de fine-tuning personalizados

### Análisis avanzado

- [ ] Seguimiento de la evolución temporal de la personalidad
- [ ] Detección de tono consciente del contexto
- [ ] Soporte multiidioma
- [ ] Detección de sarcasmo e ironía
- [ ] Clasificación de estilo de humor
- [ ] Extracción de jerarquía de valores

### Métricas de calidad

- [ ] Puntuación de coincidencia de personalidad
- [ ] Evaluación de calidad de respuestas
- [ ] Framework de pruebas A/B
- [ ] Recolección de feedback de usuarios

### Móvil y navegador

- [ ] App móvil iOS (vista previa de personalidad)
- [ ] App móvil Android
- [ ] Extensión de navegador (Chrome, Firefox)
- [ ] Inyección de personalidad en un clic

---

## Versión 2.0 - Ecosistema (6-12 meses)

**Lanzamiento objetivo**: 2026-11 - 2027-02

### Funciones empresariales

- [ ] Extracción de personalidad de marca
- [ ] Personas de equipo y organización
- [ ] Opciones de despliegue white-label
- [ ] SLA y soporte prioritario
- [ ] Fine-tuning de modelos personalizado
- [ ] Despliegue on-premise

### Registro de Idiomark

- [ ] Registro público de personalidades (estilo GitHub)
- [ ] Perfiles de personalidad verificados
- [ ] Plantillas de personalidad de la comunidad
- [ ] Fork y remix de personalidades
- [ ] Historial de versiones y diffs

### Plataforma de analíticas

- [ ] Dashboard de evolución de personalidad
- [ ] Análisis de sentimiento de audiencia
- [ ] Métricas de rendimiento de contenido
- [ ] Resultados de pruebas A/B
- [ ] Exportación y reportes

### Marketplace

- [ ] Plantillas de personalidad
- [ ] Extractores de dominio personalizados
- [ ] Plugins de análisis premium
- [ ] Servicios de consultoría
- [ ] Reparto de ingresos para creadores

### Funciones avanzadas

- [ ] Actualizaciones de personalidad en tiempo real
- [ ] Fusión de personalidad multiplataforma
- [ ] Extracción con preservación de privacidad
- [ ] Archivos Idiomark cifrados
- [ ] Integración de identidad descentralizada

---

## Versión 3.0 - Estandarización (12+ meses)

**Lanzamiento objetivo**: 2027+

### Estandarización del protocolo

- [ ] Publicación de RFC
- [ ] Propuesta de grupo de trabajo W3C
- [ ] Envío de estándar ISO/IEC
- [ ] Compatibilidad entre proveedores

### Integración del ecosistema

- [ ] Soporte de los principales proveedores de modelos de IA
- [ ] Integración con plataformas de IA populares
- [ ] Certificaciones de herramientas de terceros
- [ ] Programa de certificación de desarrolladores

### Iniciativas de investigación

- [ ] Alianzas de investigación académica
- [ ] Validación desde psicología de la personalidad
- [ ] Estudios longitudinales
- [ ] Directrices de IA ética

---

## Comunidad y gobernanza

### Cómo contribuir

Damos la bienvenida a contribuciones en las siguientes áreas:

1. **Adaptadores de plataforma** - Añadir soporte para nuevas plataformas
2. **SDKs de lenguajes** - Construir SDKs en tu lenguaje favorito
3. **Mejoras de análisis** - Mejorar la extracción de personalidad
4. **Documentación** - Mejorar guías y ejemplos
5. **Reportes de bugs** - Ayudarnos a encontrar y corregir problemas

Consulta [contributing.md](./contributing.md) para directrices detalladas.

### Modelo de gobernanza

**Etapa actual**: Dictadura benevolente

A medida que el proyecto madure, planeamos transicionar a:

1. **Comité técnico** - Mantenedores centrales con derecho a voto
2. **Grupos de trabajo** - Equipos enfocados (adaptadores, SDKs, docs)
3. **Proceso RFC** - Cambios de especificación impulsados por la comunidad
4. **Fundación** - Supervisión sin ánimo de lucro (largo plazo)

### Toma de decisiones

- **Cambios de especificación**: Requieren RFC + aprobación del comité técnico
- **Cambios de implementación**: Revisión de PR por mantenedores
- **Corrección de bugs**: Cualquier contribuidor aprobado
- **Documentación**: Edición comunitaria vía PR

### Plataformas comunitarias

- **GitHub**: [github.com/idiomark](https://github.com/idiomark)
- **Discord**: [próximamente]
- **Blog**: [blog.idiomark.org](https://blog.idiomark.org)

---

## Resumen de hitos

| Hito | Estado | Entregables clave |
|-----------|--------|------------------|
| **v1.0** | ✅ Completa (feb 2026) | Fundación, CLI, 60 adaptadores de plataforma, docs multilingües |
| **v1.1** | 🚧 En progreso (may 2026) | OAuth UI, SDK Python, hosting, playground |
| **v1.2** | 📋 Planificada (ago 2026) | Alianzas de IA, apps móviles, análisis avanzado |
| **v2.0** | 📋 Planificada (nov 2026) | Empresarial, registro, analíticas, marketplace |
| **v3.0** | 📋 Planificada (2027+) | Estandarización, ecosistema, investigación |

---

## Métricas de éxito

Rastreamos las siguientes métricas para medir el progreso:

| Métrica | Actual (v1.0) | Objetivo v1.1 | Objetivo v2.0 |
|--------|----------------|-------------|-------------|
| Adaptadores de plataforma | 60 | 65 | 75+ |
| SDKs de lenguajes | 1 (TypeScript) | 3 | 8+ |
| Usuarios activos mensuales | - | 100 | 10,000+ |
| Personalidades registradas | - | - | 100,000+ |
| Integraciones de modelos | OpenRouter | 4+ | Todos los principales |
| Idiomas de documentación | 8 | 10 | 15+ |

---

## Riesgos y desafíos

### Técnicos

- **Cambios en APIs de plataformas**: Mantenimiento continuo requerido a medida que las plataformas actualizan sus APIs
- **Rate limiting**: La velocidad de extracción está limitada por las cuotas de plataforma
- **Preocupaciones de privacidad**: El manejo de datos de usuario debe ser transparente y seguro

### Negocio

- **Barreras de adopción**: Se necesita una masa crítica de usuarios y plataformas
- **Competencia**: Las grandes empresas de tecnología podrían construir soluciones propietarias
- **Monetización**: Equilibrar el protocolo abierto con un negocio sostenible

### Regulatorio

- **Protección de datos**: Requisitos de cumplimiento GDPR, CCPA
- **Regulación de IA**: Marcos emergentes de gobernanza de IA
- **Términos de plataforma**: Restricciones de uso de OAuth y APIs

---

## Involúcrate

¿Listo para ayudar a construir el futuro de la personalidad en IA?

1. **Dale una estrella al repo** - Muestra tu apoyo
2. **Únete al Discord** - Conéctate con la comunidad
3. **Construye un adaptador** - Añade tu plataforma favorita
4. **Comparte tu Idiomark** - Ayúdanos a mejorar
5. **Corre la voz** - Cuéntale a tus amigos

---

**Hecho con pasión por la comunidad de Idiomark**

*Última actualización: 2026-02-12*
