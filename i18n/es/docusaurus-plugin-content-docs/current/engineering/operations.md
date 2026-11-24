# Idiomark - Manual de operaciones

> **Última actualización**: 2026-02-11
> **Mantenedor**: Equipo de Operaciones
> **Guardia**: @idiomark-on-call

:::note Herramientas planificadas

El CLI operativo `idiomark-ops` descrito en esta página está **planificado, aún no lanzado**. Los comandos siguientes documentan la interfaz objetivo.

:::


## Tabla de contenidos

1. [Descripción general](#overview)
2. [Alertas y monitoreo](#alerting--monitoring)
3. [Respuesta a incidentes](#incident-response)
4. [Operaciones habituales](#common-operations)
5. [Despliegue](#deployment)
6. [Procedimientos de escalado](#scaling-procedures)
7. [Copias de seguridad y recuperación](#backup--recovery)
8. [Incidentes de seguridad](#security-incidents)

---

## Descripción general {#overview}

Este manual contiene los procedimientos operativos de la infraestructura de Idiomark. Está diseñado para los ingenieros de guardia que responden a incidentes de producción.

### Componentes de la infraestructura

| Componente | Propósito | Propietario |
|------------|-----------|--------|
| **Web API** | Endpoints de extracción y análisis | Equipo de Backend |
| **Worker Pool** | Procesamiento asíncrono de trabajos | Equipo de Plataforma |
| **Capa de caché** | Caché con Redis | Equipo de Datos |
| **Base de datos** | Almacenamiento de metadatos | Equipo de Datos |
| **CDN** | Entrega de assets estáticos | Equipo de Infra |
| **Monitoreo** | Métricas y alertas | Equipo de SRE |

### Entornos

| Entorno | URL | Propósito |
|-------------|------|---------|
| **Producción** | api.idiomark.org | Tráfico real |
| **Staging** | staging-api.idiomark.org | Pruebas pre-producción |
| **Desarrollo** | dev.idiomark.org | Desarrollo de funcionalidades |

### Estado de los servicios

- **Página de estado**: https://status.idiomark.org
- **Panel de incidentes**: https://grafana.idiomark.org/d/incidents
- **Presupuesto de errores**: https://grafana.idiomark.org/d/error-budget

---

## Alertas y monitoreo {#alerting--monitoring}

### Canales de alerta

| Canal | Propósito | Escalado |
|----------|---------|-------------|
| `#idiomark-alerts-critical` | Incidentes P0 | Inmediato (5 min) |
| `#idiomark-alerts-high` | Incidentes P1 | 15 minutos |
| `#idiomark-alerts-info` | Incidentes P2+ | 1 hora |
| `on-call@idiomark.org` | Email / SMS | Solo críticos |

### Niveles de severidad de alertas

| Severidad | Tiempo de respuesta | Ejemplo |
|----------|---------------|----------|
| **P0 - Crítica** | 5 minutos | Caída completa del servicio |
| **P1 - Alta** | 15 minutos | Degradación significativa |
| **P2 - Media** | 1 hora | Degradación parcial |
| **P3 - Baja** | Siguiente día laborable | Problemas menores |

### Métricas clave

#### Indicadores SLO

| Métrica | SLO | Umbral de alerta |
|--------|------|----------------|
| **Disponibilidad de la API** | 99.9% | < 99.5% (P1) |
| **Latencia de la API (p95)** | < 500ms | > 1000ms (P1) |
| **Latencia de la API (p99)** | < 1000ms | > 2000ms (P2) |
| **Tasa de errores** | < 0.1% | > 0.5% (P1) |
| **Profundidad de la cola de workers** | < 1000 | > 5000 (P2) |

#### Métricas de negocio

| Métrica | Objetivo | Umbral de alerta |
|--------|---------|----------------|
| **Tasa de éxito de extracción** | > 95% | < 90% (P2) |
| **Precisión del análisis** | > 0.8 de confianza | < 0.7 de media (P2) |
| **Salud de los adaptadores** | 100% | Cualquier adaptador degradado (P2) |

### Paneles

1. **Panel principal**: https://grafana.idiomark.org/d/main
   - Tasa de peticiones, latencia, errores
   - Salud de los adaptadores
   - Profundidad de la cola

2. **Uso del LLM**: https://grafana.idiomark.org/d/llm
   - Consumo de tokens
   - Seguimiento de costes
   - Salud de los proveedores

3. **Rendimiento de la caché**: https://grafana.idiomark.org/d/cache
   - Tasa de aciertos
   - Uso de memoria
   - Tasa de desalojo

---

## Respuesta a incidentes {#incident-response}

### Ciclo de vida del incidente

```
Detection → Triage → Response → Resolution → Post-Mortem
```

### Paso 1: Detección y reconocimiento

**Cuándo**: se dispara una alerta de PagerDuty / Slack

**Acciones**:
1. Reconocer la alerta en Slack
2. Unirse al canal del incidente: `#idiomark-incident-{timestamp}`
3. Establecer el nivel de severidad según el impacto
4. Crear el ticket del incidente: https://idiomark.org/incidents/new

**Evaluación de severidad**:

| Criterio | Severidad |
|----------|-----------|
| Caída completa del servicio, todos los usuarios afectados | P0 |
| Degradación mayor, la mayoría de los usuarios afectados | P1 |
| Degradación parcial, algunos usuarios afectados | P2 |
| Problema menor, existen alternativas | P3 |

### Paso 2: Triaje

**Objetivo**: entender el alcance y el impacto

**Checklist**:
- [ ] Verificar que la alerta no es un falso positivo
- [ ] Determinar los usuarios afectados (todos / subconjunto)
- [ ] Comprobar la página de estado por cambios recientes
- [ ] Revisar la correlación del pico en la tasa de errores
- [ ] Comprobar los despliegues recientes

**Comandos**:

```bash
# Check recent deployments
idiomark-ops deployments recent

# Check error logs
idiomark-ops logs --since 1h --level error

# Check service health
idiomark-ops health --all

# Compare with baseline
idiomark-ops metrics compare --baseline 24h-ago
```

### Paso 3: Respuesta

**Objetivo**: restaurar el servicio o implementar una alternativa

**Árbol de decisión**:

```
Is the issue recent (< 1 hour)?
├─ Yes: Can we rollback last deployment?
│   ├─ Yes: Rollback → Verify → Document
│   └─ No: Continue investigation
└─ No: Continue investigation

Is a specific component failing?
├─ Yes: Can we restart the component?
│   ├─ Yes: Restart → Monitor → Document
│   └─ No: Check component-specific runbook
└─ No: Check dependency health

Is the issue related to external dependencies?
├─ Yes: Check provider status pages
│   ├─ Provider outage: Wait / Enable fallback
│   └─ Provider degradation: Enable caching
└─ No: Deep dive investigation required
```

**Mitigaciones habituales**:

```bash
# Rollback deployment
idiomark-ops deployments rollback <version>

# Restart service
idiomark-ops services restart --service api

# Enable maintenance mode
idiomark-ops maintenance enable --reason "Investigating issues"

# Scale up workers
idiomark-ops workers scale --replicas 10

# Clear cache (if cache corruption suspected)
idiomark-ops cache flush --all
```

### Paso 4: Resolución

**Objetivo**: confirmar que el servicio está restaurado

**Checklist de verificación**:
- [ ] Las métricas principales vuelven a la normalidad
- [ ] Tasa de errores por debajo del umbral
- [ ] Sin alertas activas disparándose
- [ ] Las peticiones de muestra tienen éxito
- [ ] Los smoke tests internos pasan

**Comandos**:

```bash
# Run smoke tests
idiomark-ops test smoke

# Verify health endpoints
curl https://api.idiomark.org/health

# Check recent logs for errors
idiomark-ops logs --since 5m --level error
```

### Paso 5: Post-incidente

**Objetivo**: aprender y prevenir la recurrencia

**Acciones**:
1. Actualizar el ticket del incidente con la cronología
2. Redactar el documento de post-mortem
3. Programar la reunión de post-mortem (si es P0/P1)
4. Crear tareas de seguimiento
5. Actualizar el manual si se descubre un procedimiento nuevo

**Plantilla de post-mortem**:

```markdown
# Post-Mortem: {Incident Title}

**Date**: YYYY-MM-DD
**Severity**: P0 / P1 / P2 / P3
**Duration**: X hours
**Incident ID**: INC-{number}

## Summary

[2-3 sentence summary of what happened and impact]

## Timeline

| Time (UTC) | Event |
|-------------|--------|
| 14:23 | Alert fired |
| 14:25 | Incident declared |
| ... | ... |

## Root Cause

[What caused the incident? Use 5 Whys if needed]

## Resolution

[How was it fixed?]

## Impact

- **Users Affected**: {number or percentage}
- **Duration**: {time}
- **Error Budget Consumed**: {percentage}

## Follow-up Actions

| Action | Owner | Due Date |
|--------|--------|----------|
| ... | ... | ... |
```

---

## Operaciones habituales {#common-operations}

### Comprobaciones de salud

#### Comprobar todos los servicios

```bash
idiomark-ops health check --all

# Output example:
# ✓ API: healthy (latency: 45ms)
# ✓ Workers: healthy (12/12 replicas)
# ✓ Cache: healthy (hit rate: 87%)
# ✓ Database: healthy (connections: 45/100)
# ⚠ GitHub Adapter: rate limited (resets in 5m)
```

#### Comprobar un servicio específico

```bash
idiomark-ops health check --service api
idiomark-ops health check --service workers
idiomark-ops health check --adapter github
```

### Acceso a los registros

#### Registros recientes

```bash
# Last 100 lines
idiomark-ops logs tail

# Filter by level
idiomark-ops logs tail --level error

# Filter by service
idiomark-ops logs tail --service api

# Since specific time
idiomark-ops logs tail --since 1h
```

#### Búsqueda en los registros

```bash
# Search for errors
idiomark-ops logs search "ERROR"

# Search with context
idiomark-ops logs search "timeout" --context 5

# Search time range
idiomark-ops logs search "failed" --from "2025-02-11T10:00:00Z" --to "2025-02-11T12:00:00Z"
```

### Acceso a las métricas

#### Métricas actuales

```bash
# API metrics
idiomark-ops metrics api

# Output:
# Requests/sec: 145
# p50 Latency: 45ms
# p95 Latency: 234ms
# p99 Latency: 567ms
# Error Rate: 0.05%

# Worker metrics
idiomark-ops metrics workers

# Output:
# Queue Depth: 234
# Processing Rate: 45/sec
# Avg Job Duration: 12.3s
```

#### Métricas históricas

```bash
# Compare with baseline
idiomark-ops metrics compare --baseline yesterday

# Custom time range
idiomark-ops metrics query "rate(requests[5m])" --from 1h ago

# Top errors
idiomark-ops metrics errors --top 10
```

### Operaciones de caché

#### Ver estadísticas de la caché

```bash
idiomark-ops cache stats

# Output:
# Memory: 1.2GB / 4GB (30%)
# Hit Rate: 87.3%
# Keys: 1,234,567
# Evictions: 456
```

#### Vaciar la caché

```bash
# Flush all cache
idiomark-ops cache flush --all

# Flush specific pattern
idiomark-ops cache flush --pattern "github:*"

# Flush expired only
idiomark-ops cache flush --expired
```

#### Precalentar la caché

```bash
# Pre-load common queries
idiomark-ops cache warm --sources github,twitter --samples 100
```

### Operaciones de adaptadores

#### Comprobar la salud de los adaptadores

```bash
idiomark-ops adapters health

# Output:
# github: ✓ healthy (rate limit: 4873/5000)
# twitter: ✓ healthy (rate limit: 87/100)
# reddit: ⚠ degraded (high latency: 2.3s)
```

#### Probar un adaptador

```bash
idiomark-ops adapters test github --auth token=xxx

# Output:
# ✓ Authentication: passed
# ✓ Fetch content: passed (234 items)
# ✓ Normalize: passed
# Performance: OK (avg: 234ms)
```

#### Desactivar/activar un adaptador

```bash
# Disable adapter globally
idiomark-ops adapters disable github --reason "Rate limit issues"

# Enable adapter
idiomark-ops adapters enable github

# View disabled adapters
idiomark-ops adapters list --disabled
```

---

## Despliegue {#deployment}

### Proceso de despliegue

#### Checklist previo al despliegue

- [ ] Todos los tests pasan en CI
- [ ] Código revisado y aprobado
- [ ] Changelog actualizado
- [ ] Sin incidentes P0/P1 activos
- [ ] Despliegue en staging verificado
- [ ] Plan de rollback documentado

#### Comandos de despliegue

```bash
# Deploy to staging
idiomark-ops deploy --env staging --version 1.2.3

# Verify staging
idiomark-ops test smoke --env staging

# Deploy to production
idiomark-ops deploy --env production --version 1.2.3

# Monitor deployment
idiomark-ops deployments status --env production
```

#### Verificación del despliegue

```bash
# Check version
curl https://api.idiomark.org/version

# Run smoke tests
idiomark-ops test smoke --env production

# Check error rate
idiomark-ops metrics errors --since 5m

# Rollback if issues
idiomark-ops deployments rollback --env production
```

### Estrategias de despliegue

#### Despliegue continuo (por defecto)

```bash
idiomark-ops deploy --strategy rolling --replicas 10
```

**Proceso**: reemplazar 2 réplicas cada vez, verificar la salud, continuar.

**Duración**: ~5 minutos para 10 réplicas

**Rollback**: 2 minutos

#### Despliegue blue-green

```bash
idiomark-ops deploy --strategy blue-green
```

**Proceso**: desplegar en una infraestructura nueva, verificar, cambiar el tráfico.

**Duración**: ~10 minutos

**Rollback**: instantáneo (conmutación de tráfico)

#### Despliegue canary

```bash
idiomark-ops deploy --strategy canary --percentage 10
```

**Proceso**: desplegar al 10% del tráfico, monitorear, aumentar gradualmente.

**Duración**: ~30 minutos (con monitoreo)

**Rollback**: instantáneo (ajuste de porcentaje)

---

## Procedimientos de escalado {#scaling-procedures}

### Escalado horizontal

#### Escalar los servidores de la API

```bash
# Scale to specific replica count
idiomark-ops scale api --replicas 20

# Auto-scale based on CPU
idiomark-ops scale api --auto --min 5 --max 50 --target-cpu 70
```

#### Escalar los workers

```bash
# Scale worker pool
idiomark-ops scale workers --replicas 50

# Scale based on queue depth
idiomark-ops scale workers --auto --queue-threshold 1000
```

### Escalado vertical

```bash
# Upgrade instance type
idiomark-ops instances upgrade --service api --type m5.2xlarge

# Apply changes
idiomark-ops instances apply --rolling
```

### Escalado de la base de datos

#### Réplicas de lectura

```bash
# Add read replica
idiomark-ops database add-replica --region us-west-2

# Promote replica to primary
idiomark-ops database promote --replica replica-2
```

#### Pooling de conexiones

```bash
# Update connection limits
idiomark-ops database config --max-connections 500 --pool-size 100
```

### Escalado de la caché

```bash
# Scale Redis cluster
idiomark-ops cache scale --cluster-mode replication --shards 8

# Add Redis node
idiomark-ops cache add-node --region eu-west-1
```

---

## Copias de seguridad y recuperación {#backup--recovery}

### Programación de copias de seguridad

| Tipo de dato | Frecuencia | Retención |
|------------|------------|------------|
| **Base de datos** | Cada hora | 30 días |
| **Caché** | Diaria | 7 días |
| **Registros** | Continua | 90 días |
| **Archivos Idiomark** | Bajo demanda | Para siempre (del usuario) |

### Operaciones de copia de seguridad

#### Crear una copia de seguridad

```bash
# Database backup
idiomark-ops backup database --name "pre-deploy-$(date +%Y%m%d)"

# Cache backup
idiomark-ops backup cache

# Configuration backup
idiomark-ops backup config --include-secrets
```

#### Listar las copias de seguridad

```bash
idiomark-ops backup list

# Output:
# ID: backup-20250211-001 | Type: database | Size: 2.3GB | Date: 2025-02-11 10:00:00
# ID: backup-20250211-002 | Type: cache | Size: 1.1GB | Date: 2025-02-11 11:00:00
```

### Procedimientos de recuperación

#### Recuperación de la base de datos

```bash
# List available backups
idiomark-ops backup list --type database

# Restore specific backup
idiomark-ops backup restore backup-20250211-001 --env staging

# Point-in-time recovery
idiomark-ops backup restore --to "2025-02-11T10:30:00Z"
```

#### Recuperación de la caché

```bash
# Cache is ephemeral - flush and rebuild
idiomark-ops cache flush --all

# Warm cache from common queries
idiomark-ops cache warm --sources github,twitter --samples 1000
```

#### Recuperación ante desastres

**Escenario**: fallo completo de una región

```bash
# Activate DR region
idiomark-ops dr activate --region eu-west-1

# Verify DR environment
idiomark-ops health check --region eu-west-1

# Switch DNS
idiomark-ops dns switch --region eu-west-1

# Monitor
idiomark-ops metrics watch --region eu-west-1
```

---

## Incidentes de seguridad {#security-incidents}

### Clasificación de incidentes

| Tipo | Tiempo de respuesta | Escalado |
|------|---------------|-------------|
| **Fuga de datos** | Inmediato | C-Suite, Legal |
| **Acceso no autorizado** | 15 minutos | Responsable del equipo de Seguridad |
| **Ataque DDoS** | 5 minutos | CTO, Responsable de Infra |
| **Divulgación de vulnerabilidad** | 24 horas | Equipo de Seguridad |

### Procedimientos de respuesta de seguridad

#### Ataque activo

```bash
# Enable incident mode
idiomark-ops security incident-mode enable --reason "Active attack detected"

# Block malicious IPs
idiomark-ops firewall block --ip 192.168.1.100 --reason "Attack source"

# Enable rate limiting
idiomark-ops security rate-limit --threshold 10/minute

# Enable CAPTCHA
idiomark-ops security captcha enable

# Scale for DDoS resilience
idiomark-ops scale api --replicas 100
```

#### Respuesta a una fuga de datos

1. **Contención** (0-30 minutos)
   - Identificar los sistemas afectados
   - Aislar los sistemas afectados
   - Preservar la evidencia

2. **Investigación** (30 min - 24 horas)
   - Determinar el alcance de la fuga
   - Identificar los datos afectados
   - Evaluar el impacto

3. **Notificación** (24-72 horas)
   - Revisión legal
   - Notificación a los usuarios
   - Presentación regulatoria (si se requiere)

4. **Remediación** (1-7 días)
   - Parchear las vulnerabilidades
   - Mejorar el monitoreo
   - Actualizar las políticas

### Auditorías de seguridad

```bash
# Run security scan
idiomark-ops security scan --type vulnerability

# Check for secrets in code
idiomark-ops security scan --type secrets

# Compliance check
idiomark-ops security compliance --standard SOC2
```

---

## Mantenimiento del manual

### Cuándo actualizar

Actualizar este manual:
- Tras cualquier incidente mayor
- Cuando se añaden procedimientos nuevos
- Cuando cambia la arquitectura
- Revisión trimestral

### Proceso de actualización:

1. Crear la rama: `runbook/update-{date}`
2. Editar las secciones relevantes
3. Enviar el PR con la etiqueta `runbook`
4. Revisar y aprobar
5. Fusionar y desplegar

---

## Contactos de emergencia

| Rol | Nombre | Contacto |
|-------|-------|----------|
| **Ingeniero de guardia** | [Nombre] | +1 (555) XXX-XXXX |
| **Responsable de ingeniería** | [Nombre] | +1 (555) XXX-XXXX |
| **CTO** | [Nombre] | +1 (555) XXX-XXXX |
| **Legal** | legal@idiomark.org | legal@idiomark.org |

### Contactos externos

| Servicio | Contacto |
|---------|----------|
| **Proveedor cloud** | AWS Support: 1-800-XXX-XXXX |
| **Proveedor de CDN** | Cloudflare: support@cloudflare.com |
| **Proveedor de LLM - Anthropic** | support@anthropic.com |
| **Proveedor de LLM - OpenAI** | support@openai.com |

---

**Para preguntas sobre este manual, contacta con:** info@idiomark.org
