# Idiomark v2.0 Architecture

**Status**: Vision | **Version**: 2.0.0 | **Datum**: Februar 2026

---

## Übersicht der universellen Komponenten

Die Idiomark-v2.0-Vision erweitert die aktuelle Architektur um **universelle Pakete** für unendliche Plattformunterstützung:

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

## Erweiterter Datenfluss

```
User → CLI → Universal Adapters → Raw Content → Universal Analyzer → Idiomark File v2.0
```

### Universelle Adapter-Kategorien (Vision)

| Kategorie              | Aktuell | Vision (v2.0)                              |
| --------------------- | ------- | ------------------------------------------ |
| **Social Media**      | 12+     | ∞ (alle Plattformen, heutige + künftige)        |
| **Entwicklung**       | 7+      | ∞ (alle Entwicklungsplattformen)              |
| **Foren**            | 6+      | ∞ (alle Foren und Communities)             |
| **Chat & Messaging**  | 5+      | ∞ (alle Kommunikationsplattformen)            |
| **Content-Plattformen** | 12+     | ∞ (alle Content-Erstellungsplattformen)         |
| **Beruf**      | 3+      | ∞ (alle beruflichen Netzwerke)              |
| **Gaming**            | 7+      | ∞ (alle Gaming-Plattformen)                   |
| **Gesundheit & Fitness**  | 4+      | ∞ (alle Gesundheitsplattformen)                   |
| **E-Mail**             | 2+      | ∞ (alle E-Mail-Anbieter)                    |
| **Jede Plattform**      | —       | Universelles Framework für unendliche Expansion |

---

## Verantwortlichkeiten des universellen Kerns

| Komponente         | V1.0 (aktuell)                                              | V2.0 (Vision)                                                         |
| ----------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| **@idiomark/core**     | V1-Dimensionen (voice, patterns, domains, values, knowledge) | V1 + V2-Dimensionen (Big Five, linguistische Marker, kognitive Muster) |
| **@idiomark/adapters** | 60 Plattform-Adapter                                        | Universelles Framework + Community-getriebene unendliche Adapter              |
| **@idiomark/cli**      | V1-Extraktion und -Validierung                                | Universelle Extraktion + v2-Dimensionsanalyse                          |
| **@idiomark/web**      | V1-Demo-Oberfläche                                           | Universelle Oberfläche, die alle Dimensionen unterstützt                         |

---

## Community-Adapter-Framework

Die v2.0-Vision umfasst eine **Community-getriebene Adapter-Registry**:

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

**→ Jeder Entwickler kann Adapter für jede Plattform bauen und einreichen.**

---

## Systemgrenzen (aktuell → Vision)

| Bereich                       | Aktuell (V1.0)         | Vision (V2.0)                                                       |
| -------------------------- | ---------------------- | ------------------------------------------------------------------- |
| **Plattformabdeckung**      | 60 Adapter            | ∞ Adapter über das Community-Framework                                  |
| **Persönlichkeitsdimensionen** | V1-Kern (5 Dimensionen) | V1 + V2 erweitert (Big Five, linguistische Marker, kognitive Muster) |
| **Sprachunterstützung**       | 8 Sprachen            | Universell (alle Sprachen)                                           |
| **Authentifizierung**         | Manuelle API-Keys        | Universeller OAuth-Flow                                                |
| **Speicher**                | Lokale Dateien            | Verschlüsselter Cloud-Speicher + Sync                                      |

---

## Architektur der Community-Beiträge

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

## Datenschutzarchitektur

### Datenschutz-Prinzipien (v2.0)

| Prinzip                  | Implementierung                                |
| -------------------------- | --------------------------------------------- |
| **Nutzer-Einwilligung**           | Ausdrückliches Opt-in für jede Plattform             |
| **Datenminimierung**      | Nur notwendige Persönlichkeitsdaten erheben       |
| **Recht auf Löschung**      | Nutzer können Idiomark-Dateien aus dem Cloud-Speicher löschen |
| **Keine Rohdatenspeicherung**         | Rohdaten von Plattformen werden nie dauerhaft gespeichert    |
| **Client-seitige Verschlüsselung** | AES-256-GCM vor dem Cloud-Upload               |

### Verschlüsselter Speicherfluss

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

## KI-Integration der nächsten Generation

Universelle Persönlichkeitsinjektion für jedes KI-System:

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

## Performanzziele (v2.0-Vision)

| Metrik               | V1.0         | V2.0-Ziel                   |
| -------------------- | ------------ | ----------------------------- |
| **Extraktionszeit**  | `<30s`       | `<60s` (mit v2-Dimensionen)   |
| **Dateigröße**        | `~50KB`      | `~100KB` (mit v2-Dimensionen) |
| **Adapter-Abdeckung** | 60 Plattformen | ∞ Plattformen über die Community     |
| **Sprachunterstützung** | 8 Sprachen  | Universell (alle Sprachen)     |

---

**Copyright © 2026 Idiomark Contributors**

**Lizenz**: MIT
