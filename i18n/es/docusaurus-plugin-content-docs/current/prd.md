# Idiomark — Documento de Requisitos del Producto

**Versión**: 1.0.0
**Estado**: Borrador
**Última actualización**: 2026-02-11
**Product Owner**: Equipo de Idiomark

---

## Resumen ejecutivo

**Idiomark** es un protocolo abierto para extraer, estructurar y estandarizar la personalidad y el estilo de comunicación humanos para aplicaciones de IA. Se posiciona como el "estándar que faltaba" para la capa de personalidad post-inferencia, un hueco de mercado que se abre a medida que la inferencia de IA se convierte en una commodity.

### Declaración de visión

> Convertirnos en el estándar de facto para la representación de la personalidad en aplicaciones de IA, permitiendo que los sistemas de IA se comuniquen con una voz auténtica y personalizada en lugar de respuestas corporativas genéricas.

### Oportunidad de mercado

```
Current State:                          With Idiomark:
User → AI Model → Generic Response       User → AI Model → Idiomark Layer → "You-like" Response
```

**Idea clave**: La inferencia de IA se está convirtiendo rápidamente en una commodity (OpenRouter, etc.). La **capa de personalidad post-inferencia** es un mercado abierto sin un estándar establecido.

---

## Tabla de contenidos

1. [Planteamiento del problema](#problem-statement)
2. [Descripción del producto](#product-overview)
3. [Público objetivo](#target-audience)
4. [Requisitos del producto](#product-requirements)
5. [Arquitectura técnica](#technical-architecture)
6. [Estrategia de salida al mercado](#go-to-market-strategy)
7. [Modelo de negocio](#business-model)
8. [Métricas de éxito](#success-metrics)
9. [Hoja de ruta](#roadmap)
10. [Riesgos y mitigaciones](#risks--mitigations)

---

## Planteamiento del problema {#problem-statement}

### Puntos de dolor actuales del mercado

| Punto de dolor | Descripción | Impacto |
|------------|-------------|--------|
| **Respuestas de IA genéricas** | Todos los asistentes de IA suenan igual: corporativos, neutrales, sin personalidad | Mala experiencia de usuario, falta de personalización |
| **Sin estándar de personalidad** | Cada aplicación construye sistemas de personalidad propios | Mercado fragmentado, sin interoperabilidad |
| **Integración difícil** | Añadir personalidad a la IA requiere una ingeniería de prompts extensa | Alto coste de desarrollo |
| **Sin portabilidad** | Las personalidades no pueden moverse entre aplicaciones/modelos | Vendor lock-in |
| **Preocupaciones de privacidad** | Datos del usuario dispersos por las plataformas sin control | Riesgos de seguridad y cumplimiento |

### Solución propuesta

**Idiomark**: un estándar abierto que:
1. **Extrae** la personalidad de las huellas digitales existentes (Twitter, GitHub, Reddit, etc.)
2. **Estandariza** la personalidad en un formato de archivo portable `.idiomark`
3. **Se integra** con cualquier modelo de IA mediante una simple inyección de prompt
4. **Protege** la privacidad del usuario con extracción local-first y almacenamiento cifrado opcional

---

## Descripción del producto {#product-overview}

### Propuesta de valor central

**"Tu personalidad, portable. IA que suena como tú."**

### Posicionamiento del producto

| Dimensión | Posicionamiento |
|-----------|-------------|
| **Categoría** | Infraestructura de IA / Herramienta para desarrolladores |
| **Analogía principal** | "OAuth para la personalidad" / "RSS para feeds de personalidad" |
| **Estrategia open source** | El manual de Red Hat + Docker: protocolo abierto, infraestructura propietaria |
| **Foso competitivo** | Efectos de red derivados de la adopción del estándar |

### Diferenciadores clave

| Característica | Idiomark | Competidores |
|---------|-----|-------------|
| Protocolo abierto | ✅ | ❌ |
| Extracción multiplataforma | ✅ | Limitada |
| Agnóstico de modelo | ✅ | Específico del proveedor |
| Formato portable | ✅ | ❌ |
| Privacidad primero | ✅ | Variable |
| Adaptadores de la comunidad | ✅ | ❌ |

---

## Público objetivo {#target-audience}

### Segmentos principales

#### 1. Desarrolladores individuales (40%)
- **Persona**: Indie hackers, fundadores en solitario, entusiastas de la IA
- **Necesidades**: Integración sencilla, herramientas gratuitas/baratas
- **Casos de uso**: Asistentes de IA personales, proyectos paralelos, experimentación

#### 2. Pequeñas y medianas empresas (35%)
- **Persona**: Startups, pequeñas empresas tecnológicas, agencias de marketing
- **Necesidades**: Consistencia en la voz de marca, IA de soporte al cliente
- **Casos de uso**: Extracción de personalidad de marca, bots de atención al cliente, generación de contenido

#### 3. Gran empresa (20%)
- **Persona**: Grandes empresas, agencias, plataformas
- **Necesidades**: Cumplimiento normativo, seguridad, escalabilidad, opciones white-label
- **Casos de uso**: Bases de conocimiento corporativas, monitorización de marca, experiencia de cliente

#### 4. Contribuidores de adaptadores (5%)
- **Persona**: Desarrolladores open source, cazadores de bounties
- **Necesidades**: Documentación clara, compensación justa
- **Casos de uso**: Construir adaptadores de plataforma, contribuir al protocolo

### Personas de usuario

#### Persona 1: "Alex, el desarrollador indie"
- Edad: 28
- Rol: Fundador en solitario que construye apps de IA
- Objetivos: Añadir personalidad a las apps rápidamente, con una configuración mínima
- Puntos de dolor: Recursos limitados, necesita victorias rápidas
- Solución Idiomark: Herramienta CLI + nivel gratuito

#### Persona 2: "Sarah, la responsable de marketing"
- Edad: 34
- Rol: Marketing en una empresa SaaS de tamaño medio
- Objetivos: Garantizar una voz de marca consistente en todos los puntos de contacto de IA
- Puntos de dolor: Múltiples herramientas de IA con resultados inconsistentes
- Solución Idiomark: Extracción de personalidad de marca + dashboard web

#### Persona 3: "Jordan, el ingeniero de plataforma"
- Edad: 41
- Rol: Responsable de ingeniería en una gran empresa
- Objetivos: Integrar la personalidad en la infraestructura de IA existente
- Puntos de dolor: Seguridad, cumplimiento, escala
- Solución Idiomark: Opción self-hosted + SLA empresarial

---

## Requisitos del producto {#product-requirements}

### Requisitos funcionales

#### FR1: Extracción de personalidad
| ID | Requisito | Prioridad | Estado |
|----|-------------|----------|--------|
| FR1.1 | Extraer de Twitter (tweets, respuestas) | P0 | Planificado |
| FR1.2 | Extraer de GitHub (issues, PRs, comentarios) | P0 | Planificado |
| FR1.3 | Extraer de Reddit (posts, comentarios) | P0 | Planificado |
| FR1.4 | Autenticación OAuth para todas las plataformas | P0 | Planificado |
| FR1.5 | Tamaño de muestra configurable (500-10.000+ palabras) | P1 | Planificado |
| FR1.6 | Extracción incremental (actualizar un Idiomark existente) | P2 | Planificado |
| FR1.7 | Soporte de entrada/carga manual | P2 | Roadmap |

#### FR2: Análisis de personalidad
| ID | Requisito | Prioridad | Estado |
|----|-------------|----------|--------|
| FR2.1 | Análisis de voz (tono, formalidad, humor, sarcasmo) | P0 | Planificado |
| FR2.2 | Extracción de patrones (longitud de frases, uso de emojis) | P0 | Planificado |
| FR2.3 | Detección de dominio de expertise | P0 | Planificado |
| FR2.4 | Inferencia de valores/creencias | P1 | Planificado |
| FR2.5 | Extracción de base de conocimiento (entidades, temas) | P1 | Planificado |
| FR2.6 | Puntuación de confianza para todas las métricas | P1 | Planificado |

#### FR3: Formato de archivo y almacenamiento
| ID | Requisito | Prioridad | Estado |
|----|-------------|----------|--------|
| FR3.1 | Formato de archivo .idiomark basado en JSON | P0 | Especificación completa |
| FR3.2 | Versionado y compatibilidad hacia atrás | P0 | Especificación completa |
| FR3.3 | Firma digital para integridad | P1 | Planificado |
| FR3.4 | Soporte de cifrado para perfiles sensibles | P1 | Roadmap |
| FR3.5 | Herramientas de validación | P1 | Planificado |

#### FR4: Integración de inferencia
| ID | Requisito | Prioridad | Estado |
|----|-------------|----------|--------|
| FR4.1 | Herramienta CLI para inferencia local | P0 | Planificado |
| FR4.2 | SDKs (JavaScript, Python) | P0 | Planificado |
| FR4.3 | Generación de system prompt | P0 | Especificación completa |
| FR4.4 | Compatibilidad agnóstica de modelo | P0 | Especificación completa |
| FR4.5 | Métricas de calidad de respuesta | P2 | Roadmap |
| FR4.6 | Soporte de inferencia en streaming | P2 | Roadmap |

#### FR5: Experiencia de desarrollador
| ID | Requisito | Prioridad | Estado |
|----|-------------|----------|--------|
| FR5.1 | CLI con comandos extract/validate/serve | P0 | Planificado |
| FR5.2 | Dashboard web (extracción sin código) | P1 | En progreso |
| FR5.3 | Framework de adaptadores para contribuidores | P0 | Especificación completa |
| FR5.4 | Documentación completa | P0 | En progreso |
| FR5.5 | Perfiles de ejemplo y casos de uso | P1 | Planificado |

### Requisitos no funcionales

#### NFR1: Rendimiento
| Requisito | Objetivo | Medición |
|-------------|--------|-------------|
| Tiempo de extracción | &lt; 5 min para 1.000 posts | Tiempo hasta el archivo .idiomark |
| Tiempo de análisis | &lt; 30 s por perfil | Tiempo de procesamiento NLP |
| Tamaño de archivo | &lt; 100 KB típico | JSON comprimido |
| Latencia de API | &lt; 500ms p95 | Endpoint de inferencia |

#### NFR2: Seguridad y privacidad
| Requisito | Especificación |
|-------------|---------------|
| Consentimiento del usuario | Opt-in explícito para la extracción |
| Minimización de datos | Recopilar solo los datos necesarios |
| Sin almacenamiento en bruto | No almacenar permanentemente los datos en bruto de las plataformas |
| Derecho al borrado | Los usuarios pueden eliminar sus archivos Idiomark |
| Scopes de OAuth | Permisos mínimos requeridos |
| Cifrado | Opcional para los perfiles almacenados |
| Cumplimiento | Compatible con GDPR y CCPA |

#### NFR3: Compatibilidad
| Requisito | Especificación |
|-------------|---------------|
| Node.js | >= 18.0.0 |
| Gestor de paquetes | pnpm >= 9.0.0 |
| Navegadores | Navegadores modernos (Chrome, Firefox, Safari, Edge) |
| Modelos de IA | GPT-4, Claude, Llama, Mistral (probados) |

#### NFR4: Fiabilidad
| Requisito | Objetivo |
|-------------|--------|
| Uptime (servicios alojados) | 99,5% |
| Pérdida de datos | 0% |
| Tiempo de recuperación | &lt; 1 hora |

---

## Arquitectura técnica {#technical-architecture}

### Componentes del sistema

```
┌─────────────────────────────────────────────────────────────┐
│                    Idiomark ECOSYSTEM                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   Idiomark-CLI    │    │   Idiomark-API    │    │   Idiomark-REG    │  │
│  │   (Extract)  │───▶│   (Inference)│───▶│  (Registry)  │  │
│  │    Free      │    │     Paid     │    │    Freemium  │  │
│  └──────────────┘    └──────────────┘    └──────────────┘  │
│         ↓                    ↓                    ↓         │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              OPEN SOURCE PROTOCOL                   │   │
│  │     (Spec + Reference Implementation)               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Estructura de paquetes (monorepo)

```
idiomark/
├── packages/
│   ├── core/          # Extraction, analysis, validation logic
│   ├── cli/           # Command-line interface
│   ├── sdk/           # Developer SDKs (JS, Python)
│   ├── adapters/      # Platform adapters (Twitter, GitHub, etc.)
│   ├── inference/     # Inference integration layer
│   └── web/           # Web dashboard (Next.js)
├── docs/              # Protocol specification
├── examples/          # Example .idiomark files
└── scripts/           # Build and deployment scripts
```

### Flujo de datos

```mermaid
sequenceDiagram
    participant User
    participant CLI as Idiomark CLI
    participant Adapter as Platform Adapter
    participant Analyzer as Personality Analyzer
    participant Output as .Idiomark File

    User->>CLI: idiomark extract --twitter
    CLI->>Adapter: OAuth authentication
    Adapter-->>CLI: Access token
    CLI->>Adapter: Fetch content (N posts)
    Adapter-->>CLI: Raw data (JSON)
    CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer->>Analyzer: Pattern extraction
    Analyzer->>Analyzer: Domain detection
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

---

## Estrategia de salida al mercado {#go-to-market-strategy}

### Fase 1: Fundamentos (meses 1-3)

**Objetivo**: Establecer el protocolo como un estándar creíble

| Táctica | Descripción | Responsable | Métrica |
|--------|-------------|--------|--------|
| Documentación | Especificación completa, guías, ejemplos | Tech | 10+ documentos |
| CLI v1 | Extracción básica (Twitter, GitHub) | Eng | CLI funcional |
| Bounties de adaptadores | Lanzamiento del programa de bounties | Com | 5 adaptadores |
| Construcción de comunidad | GitHub, Twitter, Bluesky | Growth | 500 miembros |

### Fase 2: Ecosistema (meses 4-9)

**Objetivo**: Impulsar la adopción mediante la experiencia de desarrollador

| Táctica | Descripción | Responsable | Métrica |
|--------|-------------|--------|--------|
| Dashboard web | Extracción de personalidad sin código | Product | 1.000 usuarios |
| Idiomark Registry | Compartir y descubrir personalidades | Product | 500 perfiles |
| Lanzamiento de SDKs | SDKs de JavaScript y Python | Eng | 100 instalaciones npm/semana |
| Plantillas de integración | Ejemplos listos para usar | DevRel | 10 plantillas |
| Marketing de contenidos | Posts de blog, tutoriales, vídeos | Growth | 20K visualizaciones |

### Fase 3: Crecimiento (meses 10-18)

**Objetivo**: Escalar hacia la adopción masiva

| Táctica | Descripción | Responsable | Métrica |
|--------|-------------|--------|--------|
| Funciones empresariales | White-label, SSO, analíticas | Product | 10 clientes enterprise |
| API de inferencia | Inferencia de personalidad gestionada | Eng | 10K peticiones/día |
| Alianzas | Integración con plataformas de IA | BizDev | 5 partnerships |
| Personalidad de marca | Foco en casos de uso empresariales | Marketing | 100 casos de estudio |

### Estrategia de canales

| Canal | Tipo | Inversión | ROI esperado |
|---------|------|------------|--------------|
| GitHub (orgánico) | Open source | Alta (tiempo) | Alto (credibilidad) |
| Comunidades de desarrolladores | Reddit, HN, Bluesky | Media | Medio (early adopters) |
| Marketing de contenidos | Blog, YouTube, X | Media | Alto (notoriedad) |
| Relaciones con desarrolladores | Conferencias, talleres | Media | Alto (adopción) |
| Publicidad de pago | Google, sitios dev | Baja | Bajo (nicho) |
| Alianzas | Plataformas de IA | Baja | Alto (distribución) |

---

## Modelo de negocio {#business-model}

### Fuentes de ingresos

#### 1. Servicios gestionados (principal — 60%)
**Idiomark Cloud**: extracción e inferencia de personalidad alojadas

| Nivel | Características | Precio | Público |
|------|----------|-------|--------|
| Free | Solo CLI, extracción local | $0 | Desarrolladores individuales |
| Pro | Dashboard web, 100 extracciones/mes | $29/mes | PyMEs, profesionales |
| Business | 1.000 extracciones/mes, acceso a la API | $299/mes | Startups, agencias |
| Enterprise | Ilimitado, white-label, SSO | A medida | Grandes empresas |

#### 2. Idiomark Registry (secundario — 25%)
**Marketplace de personalidades**: compartir, descubrir y licenciar personalidades

| Modelo | Descripción | Ingresos |
|-------|-------------|---------|
| Alojamiento gratuito | Personalidades públicas | $0 |
| Alojamiento privado | Almacenamiento personal cifrado | $5/mes |
| Licenciamiento | Marketplace de personalidades de marca | Comisión del 20% |

#### 3. API de inferencia (terciario — 10%)
**Personality-as-a-Service**: aplicar personalidades a cualquier modelo de IA

| Precio | Descripción |
|---------|-------------|
| $0.001/petición | Cargo por inferencia |
| Descuentos por volumen | Niveles enterprise |

#### 4. Servicios empresariales (cuaternario — 5%)
**Servicios profesionales**: implementaciones a medida

| Servicio | Precio |
|----------|-------|
| Desarrollo de adaptadores personalizados | $5.000+ |
| Despliegue on-premise | $25.000+ |
| Formación y soporte | $200/hora |

### Economía unitaria

| Métrica | Objetivo |
|--------|--------|
| CAC (nivel Pro) | $50 |
| LTV (nivel Pro) | $350 |
| Periodo de recuperación | &lt; 2 meses |
| Margen bruto | 80%+ |

### Filosofía de precios

1. **Embudo freemium**: CLI gratuito → dashboard/API de pago
2. **Protocolo abierto**: sin vendor lock-in ni costes de cambio
3. **Precios basados en valor**: cobrar por la conveniencia, no por el protocolo
4. **Competitivo frente a la construcción interna**: más barato que desarrollarlo in-house

---

## Métricas de éxito {#success-metrics}

### Métrica North Star

**"Extracciones de Idiomark activas mensuales"**: mide el uso activo del protocolo

### Métricas de producto

| Métrica | Mes 3 | Mes 6 | Mes 12 | Mes 18 |
|--------|---------|---------|----------|----------|
| MAU (extracciones) | 100 | 1.000 | 10.000 | 50.000 |
| Estrellas en GitHub | 500 | 2.000 | 5.000 | 10.000 |
| Descargas semanales en NPM | 50 | 500 | 5.000 | 25.000 |
| Adaptadores de plataforma | 5 | 10 | 20 | 50 |
| Usuarios de pago | 0 | 50 | 500 | 5.000 |
| MRR | $0 | $1.500 | $15.000 | $150.000 |

### Métricas de calidad

| Métrica | Objetivo |
|--------|--------|
| Precisión de personalidad (evaluación humana) | &gt; 80% |
| Coincidencia de calidad de respuesta | &gt; 75% |
| Uptime de la API | &gt; 99,5% |
| Tiempo de corrección de bugs | &lt; 48 horas |
| Cobertura de documentación | &gt; 90% |

### Métricas de comunidad

| Métrica | Objetivo |
|--------|--------|
| Estrellas en GitHub | 500 (M3), 2.000 (M6), 5.000 (M12) |
| Contribuidores activos | 10 (M6), 25 (M12), 50 (M18) |
| PRs de adaptadores/mes | 5 (M6), 10 (M12), 20 (M18) |

---

## Hoja de ruta {#roadmap}

### Fase 1: Fundamentos (meses 1-3) — ✅ En progreso

**Entregables**:
- [x] Especificación del protocolo v1.0
- [ ] Herramienta CLI (extract, validate, serve)
- [ ] Adaptadores principales (Twitter, GitHub, Reddit)
- [ ] Interfaz web básica
- [ ] Programa de bounties de adaptadores
- [ ] Documentación inicial

**Criterios de éxito**: CLI funcional con 3 adaptadores de plataforma

### Fase 2: Ecosistema (meses 4-9)

**Entregables**:
- [ ] Dashboard web (extracción sin código)
- [ ] Idiomark Registry (compartir personalidades)
- [ ] SDK de JavaScript v1.0
- [ ] SDK de Python v1.0
- [ ] API de inferencia (servicio gestionado)
- [ ] 10+ adaptadores de plataforma
- [ ] Plantillas de integración

**Criterios de éxito**: 1.000 usuarios activos, 500 personalidades en el registro

### Fase 3: Enterprise (meses 10-18)

**Entregables**:
- [ ] Funciones de personalidad de marca
- [ ] Despliegues white-label
- [ ] Dashboard de analíticas
- [ ] Gestión de equipos/personas
- [ ] SSO empresarial
- [ ] Opción on-premise
- [ ] SLAs y soporte

**Criterios de éxito**: 10 clientes enterprise, $150K de MRR

### Fase 4: Estandarización (meses 19+)

**Entregables**:
- [ ] Proceso RFC para cambios del protocolo
- [ ] Modelo de gobernanza
- [ ] Programa de certificación
- [ ] Alianzas industriales
- [ ] Integración con investigación académica

**Criterios de éxito**: Estándar reconocido por la industria

---

## Riesgos y mitigaciones

### Riesgos técnicos

| Riesgo | Impacto | Probabilidad | Mitigación |
|------|--------|-------------|-----------|
| Baja precisión de extracción | Alto | Media | Mejora continua del ML, evaluación humana |
| Cambios en las APIs de las plataformas | Medio | Alta | Abstracción de adaptadores, mantenimiento comunitario |
| Desafíos de escalado | Medio | Media | Arquitectura serverless, límites de tasa |
| Compatibilidad de modelos | Bajo | Baja | Diseño agnóstico de modelo |

### Riesgos de mercado

| Riesgo | Impacto | Probabilidad | Mitigación |
|------|--------|-------------|-----------|
| Estándar competidor | Alto | Media | Ser el primero, open source, comunidad |
| Los proveedores de IA añaden personalidad nativa | Alto | Baja | Aliarse, integrar, aportar valor |
| Baja adopción por desarrolladores | Alto | Media | Excelente DX, bounties, contenidos |
| Reacción negativa por privacidad | Medio | Baja | Diseño privacy-first, transparencia |

### Riesgos de negocio

| Riesgo | Impacto | Probabilidad | Mitigación |
|------|--------|-------------|-----------|
| Desafíos de monetización | Medio | Media | Freemium, foco enterprise |
| Altos costes de infraestructura | Medio | Baja | Serverless, cómputo en el edge, caché |
| Adquisición de talento | Medio | Media | Remote-first, paga competitiva |
| Cambios regulatorios | Bajo | Baja | Cumplimiento por diseño, revisión legal |

### Riesgos de ejecución

| Riesgo | Impacto | Probabilidad | Mitigación |
|------|--------|-------------|-----------|
| Scope creep | Medio | Alta | Hoja de ruta estricta, entrega por fases |
| Burnout | Alto | Media | Ritmo sostenible, contratación |
| Gestión de la comunidad | Medio | Media | Código de conducta, moderadores |
| Vulnerabilidades de seguridad | Alto | Baja | Auditorías de seguridad, bug bounties |

---

## Apéndice

### A. Análisis competitivo

| Competidor | Fortalezas | Debilidades | Diferenciador de Idiomark |
|------------|-----------|------------|-------------------|
| Ingeniería de prompts personalizada | Control total | Gran esfuerzo, sin portabilidad | Formato estándar |
| Character.AI | Gran UX | Plataforma cerrada, enfocada al consumidor | Developer-first, abierto |
| Siloa | Enfoque de fine-tuning | Caro, específico de modelo | Agnóstico de modelo |
| (Sin competidor directo para un protocolo abierto) | - | - | Ventaja del primero |

### B. Suposiciones clave

1. La inferencia de IA seguirá convirtiéndose en una commodity
2. La demanda de IA personalizada crecerá
3. Los desarrolladores prefieren estándares abiertos al vendor lock-in
4. Las APIs de las plataformas seguirán siendo accesibles
5. Las preocupaciones por la privacidad aumentarán con el tiempo

### C. Preguntas abiertas

1. **Legal**: ¿Pueden los datos de personalidad estar protegidos por copyright?
2. **Técnico**: ¿Cómo gestionar personalidades que evolucionan?
3. **Mercado**: ¿Cuál es la conversión freemium óptima?
4. **Comunidad**: ¿Cómo gobernar el protocolo a largo plazo?

### D. Definición de terminado

Una funcionalidad está "terminada" cuando:
- [ ] El código ha sido revisado por pares y fusionado
- [ ] Los tests tienen &gt;80% de cobertura
- [ ] La documentación está completa
- [ ] Se han proporcionado ejemplos
- [ ] Se ha superado la revisión de seguridad
- [ ] Se han cumplido los benchmarks de rendimiento

---

## Control del documento

| Versión | Fecha | Autor | Cambios |
|---------|------|--------|---------|
| 1.0.0 | 2026-02-11 | Equipo de Idiomark | PRD inicial |

**Próxima revisión**: 2026-03-11 (cadencia de revisión mensual)

---

*Este PRD es un documento vivo. Evolucionará a medida que aprendamos más de los usuarios, del mercado y de nuestra propia ejecución.*
