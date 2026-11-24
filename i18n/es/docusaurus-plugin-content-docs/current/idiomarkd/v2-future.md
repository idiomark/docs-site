# IdiomarkD v2 - Patrones de evolución (trabajo futuro)

**Estado:** Planificado - No implementado

Este documento describe las funcionalidades planificadas de la v2 para analizar la **evolución** del código a lo largo del tiempo mediante el historial de git.

---

## v1 vs. v2

| Funcionalidad | v1 (actual) | v2 (planificada) |
|---------|--------------|-------------|
| **Entrada** | Archivos de código estáticos | Historial de git, commits, PRs |
| **Análisis** | Cómo escribes código | Cómo cambias el código |
| **Métricas** | Longitud de funciones, nomenclatura | Churn, tamaño de PRs, tiempo de respuesta |
| **Caso de uso** | Perfil de comportamiento | Patrón de evolución |

---

## Funcionalidades planificadas

### 1. Detección de patrones de commits

Cómo estructura un desarrollador sus commits a lo largo del tiempo.

**Métricas:**
- **Iterativo vs. Big-Bang** - Commits pequeños e incrementales vs. monolíticos
- **Frecuencia de commits** - Commits por día/semana
- **Patrones por hora del día** - ¿Cuándo hacen los commits?
- **Estilo de los mensajes** - Mensajes descriptivos vs. breves

**Patrones de ejemplo:**
```typescript
{
  "commit_style": {
    "approach": "iterative_refinement",  // or "big_bang", "mixed"
    "avg_commits_per_pr": 8,
    "avg_files_per_commit": 2.3,
    "message_length": "brief",  // or "descriptive", "verbose"
  }
}
```

### 2. Análisis de churn

Con qué frecuencia los desarrolladores modifican archivos.

**Métricas:**
- **Archivos cambiados por commit** - Enfocado vs. disperso
- **Frecuencia de reverts** - Con qué frecuencia revierten
- **Re-edición el mismo día** - Patrones de "luego lo arreglo"
- **Hotspots de archivos** - Qué archivos se tocan más

**Patrones de ejemplo:**
```typescript
{
  "churn_analysis": {
    "avg_files_changed": 2.3,
    "focus_score": 0.75,  // 1 = always same files, 0 = random
    "revert_frequency": "low",  // or "medium", "high"
    "hotspot_files": ["README.md", "config.ts"]
  }
}
```

### 3. Estilo de colaboración en PRs/issues

Cómo interactúan los desarrolladores en la revisión de código y el seguimiento de issues.

**Métricas:**
- **Tamaño de los PRs** - Líneas cambiadas por PR
- **Capacidad de respuesta en revisiones** - Tiempo para responder a comentarios
- **Ratio de autorrevisión** - Con qué frecuencia revisan sus propios PRs
- **Frecuencia de PRs en borrador** - Trabajo en público vs. borrador primero

**Patrones de ejemplo:**
```typescript
{
  "collaboration_style": {
    "avg_pr_size_kb": 45,
    "review_responsiveness": "fast",  // or "moderate", "slow"
    "self_review_ratio": 0.3,
    "draft_frequency": "occasional"  // or "never", "often"
  }
}
```

### 4. Tiempo de resolución de arreglos

Qué tan rápido abordan los desarrolladores los issues y bugs.

**Métricas:**
- **Tiempo hasta la primera respuesta** - Velocidad de reconocimiento
- **Tiempo hasta la resolución** - Velocidad del arreglo completo
- **Tasa de reapertura de bugs** - Calidad de los arreglos
- **Deriva de prioridades** - ¿Abordan primero los issues de alto impacto?

**Patrones de ejemplo:**
```typescript
{
  "fix_patterns": {
    "avg_first_response_hours": 2.3,
    "avg_resolution_hours": 18,
    "reopen_rate": 0.08,
    "priority_correlation": 0.65  // 1 = always tackles high priority first
  }
}
```

### 5. Evolución de la revisión de código

Cómo evoluciona el estilo de revisión a lo largo del tiempo.

**Métricas:**
- **Minuciosidad de las revisiones** - Comentarios por revisión a lo largo del tiempo
- **Cambio de tono** - ¿Más o menos estricto?
- **Nit Picks** - Problemas comunes señalados
- **Reconocimiento de patrones** - ¿Detectan problemas recurrentes?

**Patrones de ejemplo:**
```typescript
{
  "review_evolution": {
    "thoroughness_trend": "increasing",  // or "decreasing", "stable"
    "tone_shift": "becoming_stricter",  // or "more_lenient", "stable"
    "common_nits": ["no_tests", "magic_numbers", "inconsistency"],
    "pattern_detection_rate": 0.72
  }
}
```

---

## Implementación técnica

### Dependencias requeridas

```json
{
  "dependencies": {
    "isomorphic-git": "^0.25.0",
    "simple-git": "^1.150.0"
  }
}
```

### Nuevo PEP: `@idiomark/idiomarkd-evolution`

```bash
packages/
├── idiomarkd-api/           # v1 (static analysis)
└── idiomarkd-evolution/     # v2 (evolution patterns)
```

### Endpoint de la API

```typescript
// POST /api/v2/analyze-evolution
{
  "repository_url": "https://github.com/user/repo",
  "timeframe_days": 90,
  "include_branches": ["main", "develop"],
  "include_prs": true
}
```

---

## Fuentes de datos

| Fuente | Método de acceso | Qué proporciona |
|--------|---------------|------------------|
| **Git Log** | `git log --pretty=format:` | Historial de commits, marcas de tiempo |
| **Git Diff** | `git show` | Cambios de archivos por commit |
| **API de GitHub** | `/repos/{owner}/{repo}/pulls` | Metadatos de PRs, revisiones |
| **GitHub Issues** | `/repos/{owner}/{repo}/issues` | Actividad de issues |

---

## Privacidad y permisos

**Alcance:** Analiza únicamente la actividad **pública** de repositorios públicos.

**Lo que NO se analiza:**
- Repositorios privados (sin acceso sin autenticación)
- Branches/PRs eliminados (limitación histórica)
- Contenido de commits de contribuyentes no públicos
- Datos sensibles en mensajes de commit (correos, tokens)

**Opt-out:** Los usuarios pueden excluir repositorios o periodos de tiempo específicos.

---

## Ruta de migración desde la v1

```typescript
// v1: Static analysis only
const v1Result = await analyzeDeveloperBehavior(codeSamples)

// v2: Static + evolution
const v2Result = {
  behavioral: await analyzeDeveloperBehavior(codeSamples),
  evolution: await analyzeEvolutionPatterns(gitHistory)
}
```

---

## Cronograma

**Objetivo:** Después de que la v1 se lance y se valide (Q2 2026)

**Prerrequisitos:**
1. API de v1 estable y en producción
2. Retroalimentación de usuarios sobre la precisión del comportamiento de la v1
3. Estrategia de límites de tasa de la API de GitHub validada
4. Decisiones de almacenamiento para el caché del historial de git

---

## Ver también

- [Documentación de v1](./) - Funcionalidades actuales de análisis estático
- [Referencia de API](/packages/idiomarkd/API_REFERENCE)
- Plan de investigación (en progreso)
