# Guía de pruebas de IdiomarkD

Enfoque de pruebas integral para la implementación de IdiomarkD (Idiomark para Desarrolladores).

## Estrategia de pruebas

### Pruebas unitarias

**Ubicación**: `packages/core/src/__tests__/`

| Suite de pruebas | Propósito | Estado |
|-----------|---------|--------|
| migration-idiomarkd.test.ts | Compatibilidad retroactiva Idiomark → IdiomarkD | ✅ |
| extraction-idiomarkd.test.ts | Análisis de comportamiento a partir de muestras de código | ✅ |
| integration-idiomarkd.test.ts | Integración agnóstica de plataforma | ✅ |
| scenarios-idiomarkd.test.ts | Validación de escenarios de comportamiento | ✅ |

### Ejecución de las pruebas

```bash
# Run all tests
npm test

# Run specific test suite
npm test -- packages/core/src/__tests__/scenarios-idiomarkd.test.ts

# Run with coverage
npm run test:coverage
```

## Pruebas de integración

### Pruebas de la API HTTP

El servidor de la API de IdiomarkD se ejecuta en el puerto 4000.

```bash
# Start the server
cd packages/idiomarkd-api
pnpm dev
```

**Comprobación de salud:**

```bash
curl http://localhost:4000/health
# Expected: {"status":"ok","service":"idiomarkd-api","version":"1.0.0","timestamp":"..."}
```

**Endpoint de análisis:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":[{"filePath":"test.ts","content":"const x = 1","language":"typescript"}]}'
```

**Respuesta esperada:**

- Estado: 200
- El cuerpo contiene `behavioral`, `confidence`, `sampleCount`, `meta`

**Casos de error:**

```bash
# Missing code_samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{}'
# Expected: {"error":"code_samples array required","statusCode":400}

# Too many samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":['$(seq 1 101 | xargs -I{} echo '{"filePath":"test{}.ts","content":"x"}' | tr '\n' ',')']}'
# Expected: {"error":"max 100 samples per request","statusCode":400}
```

### Pruebas del playground web

1. Inicia todos los servicios:
   ```bash
   # Terminal 1: Web app
   cd web && pnpm dev

   # Terminal 2: IdiomarkD API
   cd packages/idiomarkd-api && pnpm dev
   ```

2. Visita [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

3. Casos de prueba:
   - [ ] La entrada vacía muestra un error de validación
   - [ ] Un solo archivo se analiza correctamente
   - [ ] Varios archivos funcionan
   - [ ] Los resultados se muestran en todas las pestañas
   - [ ] El botón de exportación funciona
   - [ ] Los estados de carga se muestran correctamente

### Lista de verificación de pruebas manuales

#### 1. Extracción de muestras de código

- [ ] Extraer de un repositorio público
- [ ] Extraer de un repositorio privado
- [ ] Extraer con un tamaño de muestra personalizado
- [ ] Extraer con extensiones de archivo específicas
- [ ] Extraer excluyendo archivos de prueba
- [ ] Verificar el manejo de errores para repos faltantes

#### 2. Análisis de comportamiento

- [ ] Verificar la detección del estilo cognitivo
- [ ] Comprobar el cálculo de la estructura del código
- [ ] Validar la extracción de convenciones de nomenclatura
- [ ] Revisar los patrones de manejo de errores
- [ ] Analizar el enfoque de pruebas
- [ ] Comprobar el estilo de revisión de código

#### 3. Validación del perfil

- [ ] Validar contra el esquema de IdiomarkD
- [ ] Comprobar que los campos requeridos están presentes
- [ ] Verificar que las puntuaciones de confianza están entre 0 y 1
- [ ] Comprobar que los valores de enum son válidos
- [ ] Validar la completitud de la capa de comportamiento

#### 4. Integraciones con editores

- [ ] **VS Code**: Cargar perfil, comprobar la barra de estado, aplicar transformación
- [ ] **Cursor**: Cargar perfil, verificar la inyección de prompt
- [ ] **Copilot**: Comprobar la inyección de configuración (API limitada)

## Pruebas de escenarios

### Estilos cognitivos

| Estilo | Código esperado | Caso de prueba |
|--------|--------------|----------|
| iterative_refinement | Bucles con refinamiento gradual | ✅ |
| divide_conquer | Funciones modulares | ✅ |
| mvp_first | Implementación simple primero | ✅ |
| spike_first | Prototipos experimentales | ⏳ |

### Estructuras de código

| Preferencia | Patrón esperado | Caso de prueba |
|-----------|----------------|----------|
| Alta funcionalidad (0.7+) | `.map()`, `.filter()` | ✅ |
| Baja funcionalidad (0.3-) | Bucles for | ✅ |
| Funciones cortas (`<20`) | Funciones de un solo propósito | ✅ |

### Convenciones de nomenclatura

| Convención | Variables | Tipos | Constantes |
|-----------|----------|-------|----------|
| camelCase | `userName` | `UserService` | `MAX_RETRIES` | ✅ |
| PascalCase | `UserName` | `UserService` | `MaxRetries` | ⏳ |
| UPPER_SNAKE | `USER_NAME` | `USER_SERVICE` | `MAX_RETRIES` | ⏳ |

### Manejo de errores

| Filosofía | Patrón | Caso de prueba |
|-----------|---------|----------|
| graceful_degradation | try-catch con retornos | ✅ |
| fail_fast | Validación temprana que lanza errores | ✅ |
| defensive | Comprobaciones de nulos en todas partes | ⏳ |

### Enfoques de pruebas

| Temperamento | Patrón esperado | Caso de prueba |
|------------|----------------|----------|
| pragmatic_not_zealous | Pruebas del camino principal | ✅ |
| tdd_zealot | Cobertura completa con mocks | ✅ |
| exploratory | Pruebas durante el desarrollo | ⏳ |

## Criterios de validación

### Prueba exitosa

- ✅ Todas las pruebas pasan
- ✅ Las puntuaciones de confianza son razonables (> 0.5)
- ✅ Las dimensiones de comportamiento coinciden con la inspección manual
- ✅ El perfil se valida sin errores

### Requiere investigación

- ⚠️ Confianza baja (`< 0.5`)
- ⚠️ Patrones inconsistentes entre muestras
- ⚠️ Fallos de prueba con perfiles válidos

## Validación con desarrolladores reales

### Preparación

1. **Crea un plan de pruebas**
   - Define los escenarios de prueba
   - Prepara los repositorios de prueba
   - Establece los criterios de éxito

2. **Recluta testers**
   - Apunta a 3-5 desarrolladores
   - Varía los niveles de experiencia
   - Incluye diferentes especialidades

3. **Genera perfiles iniciales**
   - Extrae de código público
   - Crea archivos IdiomarkD
   - Documenta los niveles de confianza

4. **Realiza el estudio**
   - Período de pruebas de 2 semanas
   - Mecanismo de retroalimentación diaria
   - Reuniones de seguimiento semanales

5. **Analiza los resultados**
   - Compara lo generado con lo esperado
   - Recopila retroalimentación cualitativa
   - Documenta las discrepancias

### Métricas de éxito

- ✅ El código generado "se siente mío" > 80%
- ✅ Preferencias de comportamiento precisas > 70%
- ✅ Lo usaría en producción > 60%
- ✅ Satisfacción general > 3.5/5

## Seguimiento de problemas

Documenta los problemas encontrados durante las pruebas:

| Problema | Severidad | Descripción | Resolución |
|-------|----------|-------------|----------|
| Confianza baja | Alta | Muy pocas muestras | Aumentar el tamaño de la muestra |
| Patrones incorrectos | Media | Error de análisis | Revisar el algoritmo |
| Errores de validación | Baja | Desajuste de esquema | Actualizar el validador |
| Rendimiento | Alta | Extracción lenta | Optimizar el AST |

## Datos de prueba

### Repositorios de ejemplo

Para usar en las pruebas:

**Repos públicos**:
- https://github.com/torvalds/linux - C, tamaño moderado
- https://github.com/torvalds/typescript - TypeScript, grande
- https://github.com/vitejs/vite - Patrones modernos
- https://github.com/facebook/react - Framework popular

**Cuenta de prueba**:
- Crea una cuenta de GitHub dedicada para las pruebas
- Usa repos de prueba para evitar conflictos

## Integración continua

Añade al pipeline de CI/CD:

```yaml
# .github/workflows/test-idiomarkd.yml
name: Test IdiomarkD
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm test
```
