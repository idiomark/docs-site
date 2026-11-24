# Idiomark v0: el viaje genesis

**Estado**: Histórico | **Versión**: 0.x.0 | **Fecha**: febrero de 2026

*Este documento recoge los orígenes experimentales de Idiomark. Para la especificación estable actual, consulta [v1.0](/whitepaper/v1). Para la visión de futuro, consulta [v2.0](/whitepaper/v2).*

---

## Resumen

Todo protocolo tiene una historia de origen. Idiomark v0 documenta el viaje desde una pregunta sencilla — *"¿Podríamos capturar cómo se comunica una persona, almacenarlo en un archivo y hacer que una IA suene como ella?"* — hasta el Idiomark estable que existe hoy.

Este documento preserva el pensamiento experimental, los enfoques fallidos y las decisiones de diseño que moldearon Idiomark. No existe como una especificación para implementar, sino como contexto para entender por qué Idiomark está diseñado como está.

---

## Índice

1. [La pregunta original](#1-the-original-question)
2. [Fase de prueba de concepto](#2-proof-of-concept-phase)
3. [Primeros experimentos](#3-early-experiments)
4. [Evolución de la filosofía de diseño](#4-design-philosophy-evolution)
5. [Lo que aprendimos](#5-what-we-learned)
6. [El prototipo v0.1](#6-the-v01-prototype)
7. [De v0 a v1](#7-from-v0-to-v1)

---

## 1. La pregunta original {#1-the-original-question}

### 1.1 La chispa

**Fecha**: principios de 2025
**Contexto**: observar a los asistentes de IA generar respuestas cada vez más genéricas

La pregunta surgió de una observación sencilla:

> *"¿Por qué toda IA suena como el mismo becario corporativo?"*

- Las mismas cortesías vacilantes
- La misma estructura genérica
- La misma negativa a tomar posiciones
- El mismo tono plano y mecánico

### 1.2 El descubrimiento del hueco

Mientras las **capacidades de la IA** explotaban (mejor razonamiento, más conocimiento, respuestas más rápidas, código más sólido), la **personalidad de la IA** estaba estancada:

- Una sola voz genérica
- Sin adaptación al usuario
- Sin consistencia entre sesiones
- Sin forma de inyectar "tu-esencia"

### 1.3 La pregunta que lo empezó todo

> **"¿Podríamos capturar cómo se comunica una persona, almacenarlo en un archivo y hacer que una IA suene como ella?"**

Esta pregunta sencilla desencadenó meses de experimentación, prototipos fallidos, diseños sin salida y, finalmente: el Idiomark.

---

## 2. Fase de prueba de concepto {#2-proof-of-concept-phase}

### 2.1 Hipótesis inicial

> Si extraemos suficiente texto de la huella digital pública de una persona, podemos generar un system prompt que haga que una IA suene como ella.

**Supuestos**:
- El contenido público contiene señal de personalidad
- Los modelos de IA pueden ser instruidos con características de personalidad
- El formato de archivo JSON es suficiente para el almacenamiento
- La ingeniería manual de prompts es viable

### 2.2 Primeros experimentos

**Experimento 1: analizador de commits de GitHub**
- **Entrada**: 500 mensajes de commit
- **Proceso**: ingeniería manual de prompts
- **Resultado**: detectó sarcasmo, pero de forma inconsistente
- **Veredicto**: la señal existe, la extracción necesita automatización

**Experimento 2: clasificador de tono de Twitter**
- **Entrada**: 1000 tuits
- **Proceso**: análisis de sentimiento + coincidencia de patrones
- **Resultado**: 70 % de precisión distinguiendo casual de formal
- **Veredicto**: viable, pero las características eran demasiado simples

**Experimento 3: inyección en el system prompt**
- **Entrada**: perfil de personalidad elaborado manualmente
- **Proceso**: inyección en el system prompt de GPT-4
- **Resultado**: diferencia de personalidad perceptible
- **Veredicto**: concepto núcleo validado

### 2.3 Conclusión de la prueba de concepto

Tras 3 meses de experimentos:

**Validado**:
- Los datos públicos contienen señal de personalidad
- Los modelos de IA responden a prompts de personalidad
- El formato de archivo JSON funciona para el almacenamiento

**Insuficiente**:
- Sin formato estándar
- Sin automatización de la extracción
- Sin capa de validación
- Sin compatibilidad multiplataforma

**Siguiente paso**: construir el prototipo v0.1.

---

## 3. Primeros experimentos {#3-early-experiments}

### 3.1 Enfoques de extracción de características

**Enfoque A: bolsa de palabras** — Demasiado simple, perdía el matiz

**Enfoque B: pipeline de NLP** — Mejor, pero lento (más de 30 s por extracción)

**Enfoque C: análisis con LLM** (adoptado) — Rápido, preciso, extensible

### 3.2 Evolución del formato

**Formato v0-alpha**: JSON plano (sin seguimiento de versión, sin metadatos)

**Formato v0-beta**: estructurado pero rígido (difícil de extender)

**Formato v0.1**: dimensiones anidadas (adoptado)
- Separación clara (voz frente a patrones)
- Estructura extensible
- Datos estadísticos preservados

---

## 4. Evolución de la filosofía de diseño {#4-design-philosophy-evolution}

### 4.1 Principios núcleo que emergieron

1. **Agnóstico del modelo** — Funciona con cualquier proveedor de IA
2. **Universal de plataforma** — Extrae de cualquier plataforma con contenido público
3. **Privacidad primero** — Los datos brutos nunca salen del control del usuario
4. **Extensible** — Las nuevas dimensiones se añaden sin romper la compatibilidad
5. **Legible por humanos** — Formato JSON; depurable e inspeccionable

### 4.2 Refinamientos de los principios

| Error | Corrección |
|---------|------------|
| Demasiado mínimo → señales perdidas | Añadir la dimensión "domains" |
| Prompts específicos del modelo | Abstraer a un formato agnóstico del proveedor |
| Sin validación → archivos rotos | Añadir esquema JSON y capa de validación |

---

## 5. Lo que aprendimos {#5-what-we-learned}

### 5.1 Lecciones técnicas

| Lección | Fuente | Impacto en v1.0 |
|--------|--------|----------------|
| Los formatos binarios pierden matiz | Experimento binario | Usar escalas continuas (0.0-1.0) |
| Las plantillas no escalan | Experimento de plantillas | Generar prompts, no preescribirlos |
| Una sola dimensión es insuficiente | Experimento de dimensión única | Cinco dimensiones núcleo como mínimo |
| La confianza importa | v0.1 carecía de confianza | Añadir confianza a todas las métricas |

### 5.2 Lecciones de diseño

| Lección | Fuente | Impacto en v1.0 |
|--------|--------|----------------|
| Privacidad primero | Reacción negativa al aprendizaje en tiempo real | Sin almacenamiento de datos sin consentimiento |
| Control del usuario | Comentarios de los evaluadores | Archivos exportables y editables |
| Independencia de plataforma | Limitación de solo-GitHub | Framework de adaptadores desde v1.0 |
| La validación previene roturas | Informes de archivos rotos | Esquema + capa de validación |

### 5.3 Lecciones de filosofía

**Enseñanza de v0**:
> *"Empieza con preguntas, no con respuestas."*

Los experimentos deben preceder a la especificación. Prueba de concepto antes de estandarización.

**Manifestación en v1.0**:
> *"La estabilidad habilita la innovación."*

Un núcleo estable permite extensiones experimentales sin romper a los usuarios existentes.

---

## 6. El prototipo v0.1 {#6-the-v01-prototype}

### 6.1 Lo que hacía v0.1

**Lanzamiento**: abril de 2025
**Usuarios**: ~50 evaluadores beta

**Capacidades**:
- Extracción solo de GitHub (un único adaptador)
- Generación de system prompt (sin integración directa de IA)
- Validación manual

**Limitaciones**:
- Una sola plataforma
- Sin integración directa de IA
- Sin métricas de confianza
- Sin análisis de dominios/valores

### 6.2 Formato de archivo v0.1

```json
{
  "version": "0.1.0",
  "extracted_at": "2025-04-15T00:00:00Z",
  "source": "github",
  "username": "developer",
  "personality": {
    "tone_primary": "casual",
    "tone_secondary": "humorous",
    "formality_score": 0.3,
    "patterns": {
      "avg_sentence_length": 12.4
    }
  }
}
```

Este formato influyó en el diseño de v1.0 pero no es compatible con las herramientas actuales de Idiomark.

---

## 7. De v0 a v1 {#7-from-v0-to-v1}

### 7.1 Qué cambió

| Área | v0.1 | v1.0 |
|------|------|------|
| **Versión de archivo** | `version: "0.1.0"` | `idiomark: "1.0.0"` |
| **Metadatos** | En línea | Objeto `metadata` anidado |
| **Voz** | Cadena `tone_primary` | `tone: { primary, confidence }` |
| **Patrones** | Promedio único | Media + desviación estándar |
| **Dominios** | Ausente | Array con confianza |
| **Valores** | Ausente | Array con sentimiento |
| **Conocimiento** | Ausente | Términos frecuentes, menciones, temas |

### 7.2 El lanzamiento de v1.0

Tras validar el prototipo v0.1 el concepto núcleo, el equipo pasó varios meses:

1. **Ampliando adaptadores** — De 1 a más de 60 plataformas
2. **Refinando dimensiones** — Añadiendo dominios, valores y conocimiento
3. **Construyendo herramientas** — CLI, SDK, interfaz web
4. **Escribiendo documentación** — Docs multiidioma

El resultado: Idiomark v1.0, el protocolo estable que impulsa el ecosistema hoy.

---

## Conclusión

Idiomark v0 representa el **período genesis experimental** — el viaje desde una pregunta sencilla hasta un protocolo funcional:

1. **v0-alpha**: Pregunta → Hipótesis inicial
2. **v0-beta**: Experimentos fallidos → Enfoques rediseñados
3. **v0.1**: Prototipo funcional → Validación en el mundo real
4. **v1.0**: Especificación estable → Lista para producción

El viaje desde *"¿Por qué toda IA suena igual?"* hasta un protocolo de personalidad estandarizado no fue recto — pero cada callejón sin salida, cada experimento fallido y cada rediseño nos enseñó algo.

**v0 es donde las ideas fueron a demostrar su valía.**

Para la especificación estable actual, consulta [Idiomark v1.0](/whitepaper/v1).

---

**Copyright © 2026 Idiomark Contributors**

**Licencia**: MIT
