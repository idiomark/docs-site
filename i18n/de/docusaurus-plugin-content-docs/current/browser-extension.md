# Idiomark Browser-Erweiterung

Injiziere Persönlichkeitsprofile direkt in ChatGPT, Claude und andere KI-Assistenten.

## Überblick {#overview}

Die Idiomark Browser-Erweiterung bringt Persönlichkeitsinjektion auf deine bevorzugten KI-Chat-Plattformen. Mit einem einzigen Klick verwandelst du generische KI-Antworten in personalisierte Gespräche, die zu deiner Stimme oder Marke passen.

## Funktionen

| Funktion | Beschreibung |
|----------|-------------|
| **Multi-Plattform-Unterstützung** | Funktioniert mit ChatGPT (chat.openai.com, chatgpt.com), Claude (claude.ai) und Perplexity (perplexity.ai) |
| **Persönlichkeitsinjektion** | Injiziert Idiomark-Profile über System-Prompt und API-Interception |
| **Profilverwaltung** | Mehrere Persönlichkeitsprofile importieren, speichern und umschalten |
| **Visuelle Indikatoren** | Sieh, welche Persönlichkeit gerade auf der Seite aktiv ist |
| **Ein-Klick-Aktivierung** | Einfach auf ein Profil klicken, um es in dein Gespräch zu injizieren |
| **Profil-Editor-UI** | Eigene Persönlichkeiten mit Echtzeit-Slidern und Steuerelementen erstellen |
| **Emoji-Picker** | Persönlichkeits-Avatare aus 80+ Emojis in 10 Kategorien wählen |
| **Wissensdomänen** | Fachgebiete aus über 70 Domänen auswählen |
| **Values-Editor** | Persönlichkeitswerte mit Sentiment-Gewichtung festlegen |
| **Live-Vorschau** | Generierte System-Prompts in Echtzeit sehen |

## Installation

### Chrome / Edge / Brave

1. Erweiterung bauen:
```bash
cd packages/browser-extension
pnpm install
pnpm run build
```

2. Erweiterung laden:
   - Navigiere zu `chrome://extensions/`
   - Aktiviere den **Entwicklermodus** (Schalter oben rechts)
   - Klicke auf **Entpackte Erweiterung laden**
   - Wähle den Ordner `packages/browser-extension/dist`

### Firefox

1. Erweiterung bauen (wie oben)
2. Erweiterung laden:
   - Navigiere zu `about:debugging#/runtime/this-firefox`
   - Klicke auf **Temporäres Add-on laden**
   - Wähle `packages/browser-extension/dist/manifest.json`

## Verwendung

### Grundlegende Verwendung

1. Navigiere zu [chat.openai.com](https://chat.openai.com) oder [claude.ai](https://claude.ai)
2. Klicke auf das Idiomark-Erweiterungssymbol in deiner Browser-Symbolleiste
3. Wähle ein Persönlichkeitsprofil aus der Liste
4. Ein farbiger Indikator erscheint oben rechts und zeigt die aktive Persönlichkeit
5. Beginne zu chatten - die KI antwortet mit der injizierten Persönlichkeit!

### Profile importieren

Du kannst jede `.idiomark`-Datei importieren:

1. Klicke auf das Erweiterungssymbol, um das Popup zu öffnen
2. Klicke unten auf **Import .idiomark File**
3. Wähle eine `.idiomark`- oder `.idiomark.json`-Datei von deinem Computer
4. Das Profil erscheint in deiner Liste und ist einsatzbereit

### Beispielprofile

Die Erweiterung kommt mit zwei Demo-Persönlichkeiten:

1. **Sarcastic Developer**
   - Hohe Sarkasmus-Stufe (90 %), geringe Formalität
   - Nutzt Programmierer-Humor und milden Zynismus
   - Perfekt für: Tech-Diskussionen, Code-Reviews

2. **Enthusiastic Mentor**
   - Hohe Enthusiasmus-Stufe (95 %), sehr ermutigend
   - Nutzt viele Emojis und positive Verstärkung
   - Perfekt für: Lernen, Motivation, Lehren

## So funktioniert es

### Injektionsmethoden

Die Erweiterung verwendet je nach Plattform unterschiedliche Injektionsstrategien:

#### ChatGPT (System-Prompt-Injektion)

```
User Message → [Extension Intercepts] → Add System Message → Send to API
                                           ↓
                                    [Idiomark Personality Context]
```

1. Die Erweiterung fängt `fetch()`-Aufrufe an die OpenAI-API ab
2. Sie injiziert eine Systemnachricht mit dem vollständigen Persönlichkeitskontext
3. Die KI antwortet natürlich mit angewandter Persönlichkeit

#### Claude (Nachrichten-Interception)

```
User Message → [Extension Modifies] → Prepend Personality → Send to API
                        ↓
              [Idiomark Context + Original Message]
```

1. Die Erweiterung verändert ausgehende Nachrichten
2. Sie stellt den Persönlichkeitskontext jeder Nachricht voran
3. Die KI antwortet mit Bewusstsein für die Persönlichkeit

### Persönlichkeitskontext

Der injizierte Kontext umfasst:

- **Stimme & Ton**: Primärer Ton, Formalität, Humor, Sarkasmus-Level
- **Kommunikationsmuster**: Satzlänge, Emoji-Nutzung, Interpunktion
- **Fachgebiete**: Welche Themen diese Persönlichkeit gut kennt
- **Kernwerte**: Worum es dieser Persönlichkeit geht
- **Wissensbasis**: Häufige Begriffe, Themen und Spezialwissen

## Entwicklung

### Projektstruktur

```
packages/browser-extension/
├── src/
│   ├── manifest.json          # Extension manifest (Manifest V3)
│   ├── background.ts          # Service worker (state management)
│   ├── popup.ts/html/css      # Extension popup UI
│   ├── injected.ts            # Page context script (fetch override)
│   ├── content-scripts/
│   │   ├── chatgpt.ts        # ChatGPT-specific logic
│   │   ├── claude.ts         # Claude-specific logic
│   │   └── perplexity.ts     # Perplexity-specific logic
│   ├── components/
│   │   ├── TraitSlider.ts     # Range slider for personality traits
│   │   ├── EmojiPicker.ts     # Emoji selection component
│   │   ├── LivePreview.ts      # Real-time prompt preview
│   │   ├── KnowledgeDomainEditor.ts  # Expertise domain selector
│   │   ├── ValuesEditor.ts    # Values with sentiment weighting
│   │   ├── ProfileEditor.ts   # Main profile editor (integrates all)
│   │   └── index.ts          # Component exports
│   ├── types/
│   │   └── extension.ts       # TypeScript types
│   └── services/
│       ├── prompt-builder.ts  # Generates personality prompts
│       └── cloud-api.ts       # Idiomark.cloud API client
├── scripts/
│   └── copy-assets.js       # Post-build asset copying
├── docs/
│   └── PROFILE_EDITOR.md    # Component documentation
├── icons/                   # Extension icons (needs to be created)
├── test/
│   └── load-components.html # Component testing page
├── vite.config.ts            # Build config (Vite without CRXJS)
└── package.json
```

### Bauen

```bash
# Development build (watch mode)
pnpm run dev

# Production build
pnpm run build
```

Der Build-Prozess:
1. Vite bündelt alle TypeScript-Dateien
2. Kopiert `src/manifest.json` nach `dist/`
3. Verschiebt `dist/src/popup.html` nach `dist/popup.html`
4. Kopiert CSS und andere Assets an die richtigen Orte

### Bauen

```bash
# Development build (watch mode)
pnpm run dev

# Production build
pnpm run build
```

### Testen

1. Erweiterung bauen: `pnpm run build`
2. Im Browser laden (siehe Installation oben)
3. Eine unterstützte Plattform aufrufen (ChatGPT oder Claude)
4. Browser-Konsole öffnen (F12), um Debug-Logs mit dem Präfix `[Idiomark]` zu sehen
5. Verschiedene Profile injizieren und die Antworten beobachten

## Fehlerbehebung {#troubleshooting}

### Erweiterung lädt nicht
- Stelle sicher, dass du zuerst `pnpm run build` ausgeführt hast
- Prüfe, ob der `dist`-Ordner existiert und alle Dateien enthält
- Vergewissere dich, dass du den richtigen Ordner lädst

### Injektion funktioniert nicht
- Seite nach der Profil-Auswahl neu laden
- Browser-Konsole auf Fehler prüfen (F12)
- Vergewissere dich, dass du auf einer unterstützten Domain bist:
  - `chat.openai.com` / `chatgpt.com`
  - `claude.ai`

### Profil-Indikator wird nicht angezeigt
- Das Content-Script wurde möglicherweise nicht geladen
- Versuche, die Seite neu zu laden
- Prüfe, ob die Erweiterung die Berechtigung für die Seite hat

### Persönlichkeit wird nicht auf Antworten angewandt
- Die API hat sich möglicherweise geändert (die Erweiterung funktioniert durch Abfangen von API-Aufrufen)
- Versuche, ein neues Gespräch zu starten
- Prüfe die Konsole auf `[Idiomark]`-Logs, die eine erfolgreiche Injektion zeigen

## Datenschutz & Sicherheit

- **Local-First**: Alle Profile werden lokal im Speicher deines Browsers gespeichert
- **Keine Telemetrie**: Die Erweiterung sendet keine Daten an externe Server
- **Berechtigungsumfang**: Fordert nur Berechtigungen für KI-Plattform-URLs an
- **Open Source**: Der Code ist vollständig prüfbar unter [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)

## Profil-Editor

Die Browser-Erweiterung enthält einen vollwertigen Profil-Editor zum Erstellen eigener Persönlichkeiten:

### Ein Profil erstellen

1. Klicke auf das Erweiterungssymbol
2. Klicke auf die Schaltfläche „+" neben „Select Personality"
3. Der Profil-Editor öffnet sich als Modal mit Tab-Oberfläche:

### Voice-Tab
- **Primary Tone**: Schieberegler Professionell vs. Locker
- **Formality**: Wie formell/höflich (0-100 %)
- **Humor**: Wie viel Humor (0-100 %)
- **Sarcasm**: Sarkasmus-Level (0-100 %)
- **Enthusiasm**: Energieniveau (0-100 %)
- **Directness**: Wie direkt vs. indirekt (0-100 %)

### Patterns-Tab
- **Emoji Frequency**: Wie oft Emojis verwendet werden (0-100 %)
- **Sentence Length**: Kurze vs. lange Sätze (0-100 %)
- **Punctuation**: Minimale vs. ausdrucksstarke Interpunktion (0-100 %)

### Knowledge-Tab
Fachgebiete aus über 70 Optionen in Kategorien auswählen:
- Technology (software-dev, web-dev, devops, cybersecurity usw.)
- Business (management, marketing, sales, finance usw.)
- Creative (design, photography, music-production usw.)
- Und 9 weitere Kategorien

### Values-Tab
Persönlichkeitswerte mit Sentiment-Gewichtung festlegen:
- Werte auswählen (growth, honesty, creativity usw.)
- Sentiment wählen: negativ (-1), neutral (0) oder positiv (+1)
- Beispiele:
  - „Honesty" (+1): Legt Wert auf Wahrheit und Transparenz
  - „Privacy" (+1): Schützt persönliche Informationen
  - „Growth" (0): Neutrale Haltung zur Selbstverbesserung

### Preview-Tab
- Den generierten System-Prompt in Echtzeit sehen
- Zwischen ChatGPT-, Claude- und Perplexity-Formaten umschalten
- Schieberegler anpassen und sofortige Updates sehen

## Roadmap {#roadmap}

- [ ] Unterstützung für weitere KI-Plattformen (Copilot, Gemini usw.)
- [ ] Profil-Freigabe und Export in .idiomark-Dateien
- [ ] Profile aus Idiomark.cloud importieren
- [ ] Nutzungsanalytik-Dashboard
- [ ] Eigene Anweisungen pro Profil
- [ ] Erweiterungssymbole (src/icons/*.png erstellen)

## Mitwirken

Wir freuen uns über Beiträge! Siehe:
- [CONTRIBUTING.md](/contributing) - Allgemeine Beitragsrichtlinien
- [Browser Extension README](https://github.com/idiomark/idiomarkengine/tree/main/packages/browser-extension) - Technische Details

## Lizenz

BUSL 1.1 © 2025 Idiomark Contributors
