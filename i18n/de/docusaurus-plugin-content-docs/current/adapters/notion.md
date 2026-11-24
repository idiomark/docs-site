---
title: Notion
sidebar_label: Notion
---

# @idiomark/adapter-notion

Notion-Adapter für die Idiomark-Extraktion (Personality Compute Protocol).

## Funktionen

- **Benutzerprofil**: grundlegende Nutzerinformationen
- **Seiten**: alle Seiten mit Titeln und Inhalten
- **Datenbanken**: strukturierte Datensammlungen
- **Seiteninhalte**: vollständiger Seiteninhalt einschließlich Text, Überschriften, Listen, Todos, Codeblöcken
- **Datenbankeinträge**: in Datenbanken gespeicherte Einträge (Journaling, Notizen usw.)
- **Blockinhalte**: einzelne Inhaltsblöcke (Absätze, Überschriften, Listen, Callouts, Zitate, Code)

## Datentypen

| Datentyp | Beschreibung | Persönlichkeits­einblicke |
|-----------|-------------|---------------------|
| Seiten | Dokumente mit Titeln und Inhalten | Organisationsstil, Interessenschwerpunkte |
| Seiteninhalte | vollständiger Seitentext und -struktur | Schreibstil, Ausdrucksmuster |
| Datenbanken | strukturierte Datensammlungen | Organisationspräferenzen |
| Datenbankeinträge | einzelne Datenbankeinträge | Journaling-Gewohnheiten, Notizstil |
| Blöcke | Inhaltsblöcke (Text, Listen, Todos) | Kommunikationsstil, Aufgabenmanagement |

## Authentifizierung

Dieser Adapter verwendet OAuth2-Authentifizierung mit der Notion API.

```typescript
import { NotionAdapter } from '@idiomark/adapter-notion'

const adapter = new NotionAdapter({
  accessToken: 'your-access-token'
})
```

### Access-Token erhalten

1. Erstellen Sie eine Integration unter https://www.notion.so/my-integrations
2. Holen Sie sich den Access-Token (Internal Integration Token)
3. Teilen Sie Ihre Seiten/Datenbanken mit der Integration

## Verwendung

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Search for pages
const pages = await adapter.searchPages({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Extract personality-relevant content
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Get raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText()
```

## Rate Limits

Notion erzwingt Rate Limits:
- **Anfragelimit**: 3 Anfragen pro Sekunde

Dieser Adapter implementiert eine Ratenbegrenzung mit automatischen Wiederholungsversuchen.

## Persönlichkeitsanalyse

Der Notion-Adapter liefert Einblicke in:

- **Schreibstil**: Sprachmuster, Wortschatz, Ausdruck
- **Organisation**: Strukturpräferenzen (Seiten gegenüber Datenbanken, Hierarchien)
- **Aufgabenmanagement**: Todo-Nutzung, Checkbox-Muster, Aufgabenabschluss
- **Selbstreflexion**: Journaling-Frequenz, Tiefe der Reflexion
- **Planung**: Zielsetzung, Gewohnheiten bei der Projektplanung
- **Kreativität**: Nutzung verschiedener Inhaltstypen, kreativer Ausdruck
- **Notizen machen**: Informationsorganisation, Stil des Wissensmanagements
- **Interessen**: Themen und Schwerpunkte in Seiten und Datenbanken

## API-Abdeckung

| Endpoint | Zugriff | Datentyp |
|----------|--------|-----------|
| `/users/me` | Profil | Nutzerprofil |
| `/search` | Suche | Seiten und Datenbanken |
| `/blocks/{id}/children` | Inhalt | Inhaltsblöcke einer Seite |
| `/databases/{id}/query` | Datenbank | Datenbankeinträge |

## Unterstützte Inhaltstypen

Der Adapter extrahiert Text aus:

- **Textblöcken**: Absätzen und einfachem Text
- **Überschriften**: H1-, H2-, H3-Header (hierarchische Struktur)
- **Listen**: Aufzählungs- und nummerierte Listen
- **Todos**: Checkbox-Elemente (Aufgaben-Tracking)
- **Zitaten**: Blockzitate
- **Callouts**: hervorgehobene Callout-Boxen
- **Code**: Codeblöcken mit Sprach-Tags
- **Toggles**: einklappbare Inhaltsabschnitte
- **Trennern**: Seitentrennern

## Einschränkungen

- Greift nur auf Inhalte zu, die mit der Integration geteilt wurden
- Der Integration muss explizit Zugriff auf Seiten/Datenbanken gewährt werden
- Private Seiten, die nicht mit der Integration geteilt wurden, sind nicht zugänglich
- Die Ratenbegrenzung erfordert sorgfältige Nutzung bei großen Workspaces
- Komplexe verschachtelte Inhalte können mehrere API-Aufrufe erfordern

## Lizenz

BUSL 1.1

## Links

- [Notion API Documentation](https://developers.notion.com/)
- [Idiomark-Dokumentation](https://docs.idiomark.org)
