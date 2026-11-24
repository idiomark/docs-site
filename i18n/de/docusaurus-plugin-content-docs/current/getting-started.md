---
title: Erste Schritte | Idiomark
description: Erfahre, wie du Idiomark installierst und verwendest, um KI-Persönlichkeitsprofile plattform- und geräteübergreifend zu erstellen, zu speichern und zu synchronisieren.
keywords: [idiomark, getting started, installation, personality profile, ai personality, tutorial, setup]
sidebar_position: 2
---

# Idiomark – Erste-Schritte-Leitfaden

Willkommen bei Idiomark! Dieser Leitfaden hilft dir beim Einstieg mit persönlichkeitstragenden Profilen für KI-Anwendungen.

---

## Was ist Idiomark?

Idiomark (Personality-Carrying Protocol) ist ein universeller Standard zum Speichern, Synchronisieren und Verwenden von KI-Persönlichkeitsprofilen. Eine Idiomark-Datei enthält:

- **Voice** - Wie jemand spricht (Ton, Stil)
- **Patterns** - Kommunikationsgewohnheiten (Emoji-Nutzung, Satzlänge, Interpunktion)
- **Domains** - Fachgebiete (Programmierung, Design usw.)
- **Values** - Überzeugungen und Assoziationen
- **Knowledge** - Häufige Themen und Erwähnungen

### Warum Idiomark verwenden?

| Anwendungsfall | Vorteil |
|----------|---------|
| **KI-Chatbots** | Konsistente Markenstimme über alle Kanäle |
| **Gaming-NPCs** | Eingängige Charaktere mit einzigartigen Dialogstilen |
| **Virtuelle Assistenten** | Personalisierte KI, die deine Präferenzen kennt |
| **Content-Erstellung** | Artikel, Posts, E-Mails in deiner Stimme generieren |
| **Digitale Zwillinge** | Persönlichkeitsprofile bewahren und mit ihnen interagieren |

---

## Installation

:::note Voraussetzungen
Vor der Installation von Idiomark stelle sicher, dass du Folgendes hast:
- **Node.js 18+** installiert (prüfen mit `node --version`)
- **pnpm 9+** oder npm (prüfen mit `pnpm --version`)
- Ein **OpenAI-API-Key** oder kompatibler LLM-Provider für Generierungsfunktionen
:::

### Option 1: Über die CLI (empfohlen für den ersten Einstieg)

:::tip Empfohlen für Einsteiger
Die CLI ist der einfachste Weg, Idiomark zu erkunden. Sie bietet interaktive Befehle zum Extrahieren, Ansehen und Verwenden von Persönlichkeitsprofilen, ganz ohne Code.
:::

```bash
# Install Idiomark CLI globally
npm install -g @idiomark/cli

# Or using pnpm
pnpm add -g @idiomark/cli

# Verify installation
idiomark --version
```

### Option 2: Verwendung in deinem Projekt

```bash
# Install core package
npm install @idiomark/core

# Or with pnpm
pnpm add @idiomark/core
```

---

## Deine erste Idiomark-Datei

Erstellen wir dein erstes Persönlichkeitsprofil!

### Schritt 1: Eine Persönlichkeit extrahieren

```bash
# Extract from Twitter/X
idiomark extract twitter --handle @yourhandle --output your-profile.idiomark

# Extract from GitHub
idiomark extract github --username yourusername --output your-profile.idiomark

# Extract from raw text
idiomark extract text --input "your-text-here" --output your-profile.idiomark
```

### Schritt 2: Deine Idiomark-Datei ansehen

```bash
idiomark view your-profile.idiomark
```

Damit wird dein Persönlichkeitsprofil in lesbarer Form angezeigt:

```
╔═══════════════════════════════════════════════════════════════╗
║                   Personality Profile                             ║
╠═══════════════════════════════════════════════════════════════╣
║ ID: abc-123-def-456                                              ║
║ Entity: human                                                     ║
║ Sources: twitter, github                                         ║
║ Sample Size: 150 posts                                            ║
║ Extracted: 2024-01-15T10:30:00Z                                 ║
╠═══════════════════════════════════════════════════════════════╣
║ Voice                                                            ║
║   Primary Tone: friendly (confidence: 0.92)                        ║
║   Secondary: enthusiastic                                         ║
╠═══════════════════════════════════════════════════════════════╣
║ Patterns                                                         ║
║   Sentence Length: 14.2 words avg                               ║
║   Emoji Usage: high (👍, 🎉, 🚀)                                  ║
║   Punctuation: Exclamation frequent                             ║
╠═══════════════════════════════════════════════════════════════╣
║ Domains (Expertise)                                             ║
║   • TypeScript (0.95)                                            ║
║   • React (0.88)                                                 ║
║   • Web Development (0.82)                                      ║
╠═══════════════════════════════════════════════════════════════╣
║ Values                                                           ║
║   • open-source (positive, 0.91)                                 ║
║   • innovation (positive, 0.85)                                  ║
║   • clean code (positive, 0.78)                                  ║
╠═══════════════════════════════════════════════════════════════╣
║ Knowledge                                                        ║
║   Frequent Terms: typescript, react, component, interface       ║
║   Primary Topics: web development, frontend, UI/UX                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## Deine Persönlichkeit verwenden

### Antworten generieren

```bash
# Interactive chat mode
idiomark chat your-profile.idiomark

# Single prompt
idiomark ask your-profile.idiomark "What's your opinion on React vs Vue?"
```

### In deinem Code

```typescript
import { loadIdiomarkFile, generateResponse } from '@idiomark/core'

// Load personality
const personality = await loadIdiomarkFile('./your-profile.idiomark')

// Generate response
const response = await generateResponse(personality, {
  message: "Hello! How are you today?"
})

console.log(response.content)
```

---

## Cloud Storage & Sync

### In der Cloud speichern

```bash
# Configure API
idiomark config set apiKey your-api-key
idiomark config set baseURL https://api.idiomark.org

# Upload your personality
idiomark push your-profile.idiomark
```

### Geräteübergreifend synchronisieren

```bash
# Enable sync
idiomark sync enable

# Pull latest changes
idiomark pull

# Push your changes
idiomark push
```

---

## Mobile Integration

### iOS-App

```swift
import IdiomarkSDK

// Load personality
let file = try await IdiomarkSDK.shared.load(id: "your-profile-id")

// Generate response
let response = try await IdiomarkSDK.shared.respond(
    message: "Hello!",
    personalityId: "your-profile-id"
)
```

### Android-App

```kotlin
import xyz.idiomark.sdk.IdiomarkSDK

// Load personality
val file = IdiomarkSDK.load("your-profile-id")

// Generate response
val response = IdiomarkSDK.respond(
    message = "Hello!",
    personalityId = "your-profile-id"
)
```

---

## Nächste Schritte

### Mehr lernen

- 📖 [Vollständige Dokumentation](./intro.md)
- 🔌 [API-Referenz](./api-reference.md)
- 📱 [SDK-Leitfaden](./sdk.md)

### Erkunden

- 🔗 **Beispiele**: Das Verzeichnis [examples/](examples/) durchstöbern
- 🌐 **Community**: Unserem [Discord](https://discord.gg/idiomark) beitreten

### Bauen

- 🏗️ **Plattform-Adapter**: Adapter für deine Lieblingsplattformen erstellen
- 🔌 **Integrationen**: Idiomark in deine vorhandenen Tools integrieren
- 🎮 **Anwendungen**: Idiomark-basierte Apps und Spiele bauen

---

## Häufige Workflows

### Workflow 1: Eine Persönlichkeit erstellen und verwenden

```bash
# 1. Extract personality
idiomark extract twitter --handle @user --output user.idiomark

# 2. Upload to cloud
idiomark push user.idiomark

# 3. Use in your app
idiomark ask user.idiomark "Introduce yourself"
```

### Workflow 2: Team-Zusammenarbeit

```bash
# 1. Create a team
idiomark teams create "My Team" --tier pro

# 2. Invite members
idiomark teams invite user@example.com --role admin

# 3. Share personality
idiomark teams share user.idiomark --scope team

# 4. Members can now use it
idiomark ask user.idiomark "Hello!" --as-team "My Team"
```

### Workflow 3: Identität verifizieren

```bash
# 1. Generate identity keys
idiomark identity generate

# 2. Issue ownership claim
idiomark identity claim twitter --handle @user

# 3. Verify claim
idiomark identity verify claim-id

# 4. Check trust score
idiomark identity trust your-did
```

---

## Fehlerbehebung {#troubleshooting}

:::warning Häufige Probleme und Lösungen
Die meisten Installationsprobleme entstehen durch PATH-Konfiguration oder fehlende Abhängigkeiten. Bei Fehlern probiere diese Schritte der Reihe nach:
1. Verifiziere, dass Node.js und pnpm korrekt installiert sind
2. Verwende `npx @idiomark/cli` als Alternative zur globalen Installation
3. Prüfe, ob deine API-Keys korrekt gesetzt sind mit `idiomark config get apiKey`
:::

### „Command not found: idiomark"

```bash
# Install CLI globally
npm install -g @idiomark/cli

# Or use npx
npx @idiomark/cli --help
```

### „Invalid API key"

```bash
# Set your API key
idiomark config set apiKey YOUR_API_KEY

# Verify
idiomark config get apiKey
```

### „Personality not found"

```bash
# Check available personalities
idiomark list

# Make sure you're using the correct ID
idiomark view personality-id
```

---

## Hilfe bekommen {#getting-help}

- 📖 [Dokumentation](./intro.md)
- 💬 [Discord-Community](https://discord.gg/idiomark)
- 🐛 [GitHub Issues](https://github.com/idiomark/idiomark/issues)
- 📧 [E-Mail-Support](mailto:support@idiomark.protocol)

---

**Viel Spaß beim Persönlichkeitsbauen! 🎉**
