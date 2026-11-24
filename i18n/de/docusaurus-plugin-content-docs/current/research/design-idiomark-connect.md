# Idiomark Connect Design Document

**Datum:** 2026-02-12
**Status:** Vision / Design Exploration
**Autor:** Idiomark Team

## Executive Summary

Idiomark Connect ist ein „Persönlichkeits-Sync"-Protokoll - deine digitale Persönlichkeit einmal aktualisieren, überall propagieren. Denk daran als „OAuth für Persönlichkeiten" - Technologie auf Infrastrukturebene, die zum Standard dafür wird, wie KI Persönlichkeitsprofile repräsentiert und portabel verwaltet.

## Das Problem

### Für Entwickler
- Du betreibst 10 Agenten auf verschiedenen Plattformen
- Jeder braucht Persönlichkeitskonfiguration
- Du willst die Markenstimme EINMAL aktualisieren und überall propagieren lassen

### Für Menschen
- Deine Persönlichkeit entwickelt sich weiter
- Dein Wissen aktualisiert sich
- Deine Präferenzen ändern sich
- Warum 50 verschiedene KI-Dienste manuell aktualisieren?

## Die Lösung

```
┌─────────────────────────────────────────────────────────────────────┐
│                     BEFORE                                         │
├─────────────────────────────────────────────────────────────────────┤
│  ChatGPT Settings  →  Cursor Settings  →  Midjourney               │
│  (your style)       (your style)         (your style)              │
│      │                  │                    │                     │
│      └─── separate configs, manual updates everywhere ─────────────┘
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                     WITH Idiomark                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                             │
│    Your .idiomark file ──┬──► ChatGPT (via plugin)                      │
│       ↑             ├──► Cursor (via extension)                     │
│       │             ├──► Midjourney (via API)                       │
│       │             └──► Your custom agent                          │
│       │
│    Update once, all connected services reflect the change           │
└─────────────────────────────────────────────────────────────────────┘
```

## Produktarchitektur

### Drei Schichten

```
┌─────────────────────────────────────────────────────────────────────┐
│                    LAYER 3: APPLICATION                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ChatGPT   │  │Cursor    │  │Games     │  │Your Apps │          │
│  │Plugin    │  │Extension │  │NPCs      │  │Agents    │          │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘          │
└───────┼────────────┼────────────┼────────────┼──────────────────┘
        │            │            │            │
┌───────┴────────────┴────────────┴────────────┴──────────────────┐
│                    LAYER 2: Idiomark CONNECT                         │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────────┐   │
│  │ Idiomark Registry  │  │ Idiomark Sync       │  │ Idiomark SDKs        │   │
│  │ (host/sharing)│  │ (live updates) │  │ (easy integrate) │   │
│  └────────────────┘  └────────────────┘  └─────────────────┘   │
└───────┬────────────────────────────────────┬───────────────────┘
        │                                    │
┌───────┴────────────┐          ┌────────────┴───────────────────┐
│   LAYER 1: Idiomark     │          │   YOUR .idiomark FILE               │
│   Protocol (OSS)    │          │   (stored where you want)      │
│  - Extraction       │          │   - Local                       │
│  - Validation       │          │   - Private cloud               │
│  - File format     │          │   - Encrypted                   │
└─────────────────────┘          └─────────────────────────────────┘
```

### Kernkomponenten

**1. Idiomark Registry** (Das „GitHub of Personalities")
- .idiomark-Dateien öffentlich oder privat hosten
- Versionshistorie (personality_v1, personality_v2...)
- Auffindbarkeit (Suche, Browsen, Kategorien)
- Webhooks benachrichtigen verbundene Apps bei Persönlichkeitsupdates

**2. Idiomark Sync** (Das „Dropbox for Personalities")
- Echtzeit-Push an alle verbundenen Apps, wenn du dein .idiomark aktualisierst
- Optional - für das Kernprotokoll nicht erforderlich
- Einfache API: `POST /sync` → alle Abonnenten erhalten das Update

**3. Idiomark Connect SDKs**
- 5-Minuten-Integration für jede App
- JavaScript, Python, Go, Rust
- Hooks in populäre KI-Frameworks (LangChain, Vercel AI SDK usw.)

## Das „Nutz mich, hier ist mein Geld"-Feature

### Idiomark Connect - Live Personality Sync

**Vorher:**
```
1. Find 5 different repos
2. Update 5 different prompts
3. Redeploy 5 different services
4. Pray nothing breaks
```

**Nachher:**
```
1. Update your .idiomark file
2. Push to Idiomark Registry
3. All agents auto-update via webhook
4. Done
```

### Entwickler-Integration (5 Minuten)

```javascript
// Your AI agent
import { IdiomarkConnect } from '@idiomark/sdk'

const idiomark = new IdiomarkConnect({
  url: 'https://idiomark.io/u/your-brand.idiomark',
  onUpdate: (newPersonality) => {
    // Auto-update your prompt
    systemPrompt = generatePrompt(newPersonality)
  }
})
```

## Social Layer - Idiomark Social (Kostenlos, viraler Wachstumsmotor)

Die Social-Features dienen als Free Tier, der die Adoption vorantreibt.

### Circles & Berechtigungen

```
Your Idiomark File
├── 🌐 Public (anyone can see basics)
├── 👥 Friends (gift ideas, interests)
├── 👨‍👩‍👧 Family (deep preferences, life events)
├── 💼 Professional (work style, collaboration preferences)
└── 🔒 Private (only you - full personality)
```

### Anwendungsfälle

**Geschenke machen**
- Sehen, was deine Freunde tatsächlich wollen, basierend auf ihren sich entwickelnden Präferenzen
- Geschenke vermeiden, die nicht zu ihren Werten passen
- Ihre aktuellen Interessen kennen (nicht von vor 3 Jahren)

**Life-Event-Registries**
- Baby-Registries, die zu deinem Lebensstil und deinen Werten passen
- Hochzeits-Registries, die nicht generisch sind
- Abschluss-Registries für echte Karriereziele

**Event-Planung**
- Geburtstagsfeiern planen, die zu ihrem Vibe passen
- Gemeinsam reisen, ohne 100 Fragen stellen zu müssen
- Vorbereitung auf Kollaborationen vor Projekt-Kickoffs

## Monetarisierungsstrategie

**Ansatz:** Elon-Style - etwas Nützliches bauen, direkt abrechnen. Keine Werbung. Kein Datenverkauf.

| Stufe | Preis | Funktionen |
|------|-------|----------|
| **Free** | $0 | Manuelle .idiomark-Dateien, nur CLI, Social-Features |
| **Connect** | $20/Monat | Sync, Webhooks, Registry, Versionierung |
| **Teams** | $99/Monat | Mehrere Profile, Analytics, Team-Kollaboration |
| **Enterprise** | Individuell | SSO, SLA, Self-Hosted-Optionen |

## Zielmärkte

### Primär: Entwickler
- Agenten-Builder
- Game-Entwickler (NPC-Persönlichkeiten)
- KI-Anwendungs-Entwickler
- Markenteams, die die KI-Präsenz verwalten

### Sekundär: Autoren & Creator
- Fiction-Autoren, die konsistente Charakterstimmen aufbauen
- Game-Devs, die NPCs entwerfen
- Content-Creator, die Markenstimmen verwalten

### Tertiär: Social-Nutzer
- Geschenkgeber, die aufmerksam sein wollen
- Event-Planer
- Menschen, denen Personalisierung wichtig ist

## Technische Anforderungen

### Für Idiomark (existiert bereits)
- ✅ Dateiformat (.idiomark)
- ✅ Extraktion aus sozialen Medien
- ✅ Validierung
- ✅ Adapter-Framework

### Für Idiomark Connect (zu bauen)
- Registry-Dienst (Hosting, Versionierung)
- Sync-Dienst (Webhooks, Echtzeit-Updates)
- SDKs (JS, Python, Go, Rust)
- Authentifizierung & Berechtigungen

### Für Idiomark Social (zu bauen)
- Social Graph (Circles, Berechtigungen)
- Discovery-Features (Suche, Browsen)
- Registry-Integrationen (Geschenke, Events)

## Erfolgsmetriken

- Developer-Adoption (SDK-Installationen)
- .idiomark-Dateien in freier Wildbahn (Registry-Anzahl)
- Verbundene Anwendungen (Integrationen)
- Social Engagement (Circles, Shares)
- Umsatz (Connect-Abos)

## Nächste Schritte

1. **MVP**: Registry + Basis-Sync + JS-SDK
2. **Integrationen**: 2-3 Flaggschiff-Apps (Cursor, ChatGPT-Plugin, Game-Engine)
3. **Social Layer**: Circles, Berechtigungen, Geschenk-Vorschläge
4. **Enterprise-Features**: SSO, Self-Hosted, SLAs

## Vision Statement

> "We're building a piece of infrastructure that will outlast us - a protocol that becomes the standard for how AI represents and manages personality. Like TCP/IP for identity, Idiomark becomes the foundational layer that all AI applications assume exists."

---

*Dieses Dokument hält die initiale Vision und Design-Exploration für Idiomark Connect fest. Implementierungsdetails werden im Projektverlauf verfeinert.*
