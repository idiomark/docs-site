# Arquitectura de Idiomark v2.0

**Estado**: Visión | **Versión**: 2.0.0 | **Fecha**: febrero de 2026

---

## Visión general de componentes universales

La visión de Idiomark v2.0 extiende la arquitectura actual con **paquetes universales** para soporte infinito de plataformas:

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Universal)                 │
│  • Extended extraction, validation, generation   │
│  • V1 Core + V2 Experimental dimensions        │
│  • Universal adapter framework for community      │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/adapters (∞)              │
│  • 60+ stable adapters (current)            │
│  • Community framework for infinite expansion      │
│  • Any platform with API or public content       │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/cli (Universal)            │
│  • Cross-platform extraction                  │
│  • Universal personality capture             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Universal)           │
│  • Demo and universal results page                 │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/storage (New)               │
│  • Multi-provider cloud storage                     │
│  • Encrypted Idiomark vault                             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                @idiomark/sync (New)                  │
│  • Real-time synchronization across devices        │
└─────────────────────────────────────────────────────┘
```

---

## Flujo de datos extendido

```
User → CLI → Universal Adapters → Raw Content → Universal Analyzer → Idiomark File v2.0
```

### Categorías universales de adaptadores (visión)

| Categoría             | Actual  | Visión (v2.0)                              |
| --------------------- | ------- | ------------------------------------------ |
| **Redes sociales**    | 12+     | ∞ (todas las plataformas, actuales y futuras) |
| **Desarrollo**        | 7+      | ∞ (todas las plataformas de desarrollo)    |
| **Foros**             | 6+      | ∞ (todos los foros y comunidades)          |
| **Chat y mensajería** | 5+      | ∞ (todas las plataformas de comunicación)  |
| **Plataformas de contenido** | 12+ | ∞ (todas las plataformas de creación de contenido) |
| **Profesional**       | 3+      | ∞ (todas las redes profesionales)          |
| **Gaming**            | 7+      | ∞ (todas las plataformas de gaming)        |
| **Salud y fitness**   | 4+      | ∞ (todas las plataformas de salud)         |
| **Email**             | 2+      | ∞ (todos los proveedores de email)         |
| **Cualquier plataforma** | —    | Framework universal para expansión infinita |

---

## Responsabilidades del núcleo universal

| Componente            | V1.0 (actual)                                               | V2.0 (visión)                                                         |
| ----------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| **@idiomark/core**     | Dimensiones V1 (voz, patrones, dominios, valores, conocimiento) | Dimensiones V1 + V2 (Big Five, marcadores lingüísticos, patrones cognitivos) |
| **@idiomark/adapters** | 60 adaptadores de plataforma                                | Framework universal + adaptadores infinitos impulsados por la comunidad |
| **@idiomark/cli**      | Extracción y validación V1                                  | Extracción universal + análisis de dimensiones v2                     |
| **@idiomark/web**      | Interfaz demo V1                                            | Interfaz universal que soporta todas las dimensiones                  |

---

## Framework comunitario de adaptadores

La visión de v2.0 incluye un **registro de adaptadores impulsado por la comunidad**:

```typescript
// Universal Adapter Interface
interface UniversalAdapter {
  register(): Promise<void>;
  fetchContent(user: string): Promise<UniversalContent[]>;
  normalizeContent(raw: any): UniversalNormalizedContent;
}

// Community contributions
interface AdapterRegistry {
  list(): Promise<AdapterMetadata[]>;
  verify(adapter: UniversalAdapter): Promise<boolean>;
  submit(adapter: UniversalAdapter): Promise<void>;
}
```

**→ Cualquier desarrollador puede construir y enviar adaptadores para cualquier plataforma.**

---

## Limitaciones del sistema (actual → visión)

| Área                       | Actual (V1.0)          | Visión (V2.0)                                                       |
| -------------------------- | ---------------------- | ------------------------------------------------------------------- |
| **Cobertura de plataformas** | 60 adaptadores        | ∞ adaptadores vía framework comunitario                             |
| **Dimensiones de personalidad** | Núcleo V1 (5 dimensiones) | V1 + V2 extendidas (Big Five, marcadores lingüísticos, patrones cognitivos) |
| **Soporte de idiomas**     | 8 idiomas              | Universal (todos los idiomas)                                       |
| **Autenticación**          | Claves API manuales    | Flujo OAuth universal                                               |
| **Almacenamiento**         | Archivos locales       | Almacenamiento cifrado en la nube + sync                            |

---

## Arquitectura de contribución comunitaria

```
┌───────────────────────────────────────────────────┐
│              Community Contributors                │
│  • Adapter developers                          │
│  • Platform maintainers                     │
│  • Test suite contributors                  │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│         Adapter Registry & Verification          │
│  • Automated testing                       │
│  • Schema validation                      │
│  • Quality metrics                          │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│            Universal Adapter Repository         │
│  • All verified adapters                    │
│  • Community ratings                        │
│  • Usage statistics                         │
└───────────────────────────────────────────────────┘
```

---

## Arquitectura de privacidad de datos

### Principios de privacidad (v2.0)

| Principio                  | Implementación                                |
| -------------------------- | --------------------------------------------- |
| **Consentimiento del usuario** | Opt-in explícito para cada plataforma     |
| **Minimización de datos**  | Solo recoger los datos de personalidad necesarios |
| **Derecho a la eliminación** | Los usuarios pueden borrar los archivos Idiomark del almacenamiento en la nube |
| **Sin almacenamiento bruto** | Los datos brutos de la plataforma nunca se almacenan permanentemente |
| **Cifrado en el cliente**  | AES-256-GCM antes de subir a la nube          |

### Flujo de almacenamiento cifrado

```
Local Idiomark File
       ↓
Client-Side Encryption (AES-256-GCM)
       ↓
Encrypted Upload to @idiomark/storage
       ↓
Decryption on Device
       ↓
Universal Usage
```

---

## Integración con IA de nueva generación

Inyección de personalidad universal para cualquier sistema de IA:

```typescript
// Works with any AI provider
const providers = ["openai", "anthropic", "google", "meta", "cohere", "xai"];

for (const provider of providers) {
  const response = await provider.generate({
    prompt: userQuery,
    personality: universalIdiomark, // Same Idiomark file works everywhere
    dimensions: ["v1", "v2"], // Include all personality dimensions
    model: "latest",
  });

  console.log(`${provider}:`, response.content);
}
```

---

## Objetivos de rendimiento (visión v2.0)

| Métrica              | V1.0         | Objetivo V2.0                 |
| -------------------- | ------------ | ----------------------------- |
| **Tiempo de extracción** | `<30s`   | `<60s` (con dimensiones v2)   |
| **Tamaño de archivo** | `~50KB`    | `~100KB` (con dimensiones v2) |
| **Cobertura de adaptadores** | 60 plataformas | ∞ plataformas vía comunidad |
| **Soporte de idiomas** | 8 idiomas  | Universal (todos los idiomas) |

---

**Copyright © 2026 Idiomark Contributors**

**Licencia**: MIT
