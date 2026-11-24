# Arquitectura de Idiomark v1.0

**Actual**: Producción | **Versión**: 1.0.0 | **Estado**: Estable

---

## Visión general de la arquitectura del sistema

Idiomark v1.0 se compone de **7 paquetes núcleo** que trabajan juntos para extraer, almacenar e inyectar personalidad:

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Monorepo)                  │
│  • Extraction, validation, Idiomark format              │
│  • @idiomark/adapters (60 platforms)                 │
│  • @idiomark/analyzers                     │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/cli (Command Line)              │
│  • idiomark extract (multi-platform)                     │
│  • idiomark validate (schema check)                  │
│  • idiomark chat (interactive)                       │
│  • idiomark serve (inference server)                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/sdk (TypeScript SDK)              │
│  • IdiomarkReader, IdiomarkWriter classes                   │
│  • Provider-agnostic interface                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Web Application)              │
│  • Demo: idiomark.org                       │
│  • Results viewer                                  │
└─────────────────────────────────────────────────────┘
```

---

## Responsabilidades de los componentes

| Componente | Responsabilidad |
|-----------|---------------|
| **@idiomark/core** | Formato de archivo Idiomark, lógica de extracción, esquema de validación |
| **@idiomark/adapters** | Integraciones de plataforma (Twitter, GitHub, Reddit, etc.) |
| **@idiomark/cli** | Interfaz de línea de comandos para todas las operaciones |
| **@idiomark/sdk** | SDK TypeScript para acceso programático |
| **@idiomark/web** | Sitio web demo y visor de resultados |

---

## Flujo de datos

```
User → CLI → Adapter(s) → Raw Content → Analyzer → Idiomark File v1.0
```

### Paso a paso

1. **El usuario ejecuta**: `idiomark extract --twitter --github`
2. **La CLI inicializa** los adaptadores con credenciales OAuth
3. **Los adaptadores obtienen** el contenido reciente (posts, comentarios, commits)
4. **El analizador procesa** el contenido con NLP + análisis LLM
5. **Se genera el archivo Idiomark** con las dimensiones de personalidad
6. **El usuario valida**: `idiomark validate personality.idiomark.json`

---

## Interacciones entre paquetes

```
@idiomark/cli
├── imports → @idiomark/core (extraction, validation)
├── imports → @idiomark/adapters (platform fetching)
└── outputs → Idiomark file (to disk or @idiomark/storage)

@idiomark/sdk
├── imports → @idiomark/core (IdiomarkReader, IdiomarkWriter)
├── imports → @idiomark/adapters (optional direct usage)
└── exports → Easy API for developers
```

---

**Copyright © 2026 Idiomark Contributors**

**Licencia**: MIT
EOFMK'
echo "v1/architecture.md created"
