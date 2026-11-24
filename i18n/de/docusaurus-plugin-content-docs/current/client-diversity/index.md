---
sidebar_position: 1
title: Client-Vielfalt
description: Baue Idiomark-Clients in jeder Programmiersprache
---

# Client-Vielfalt

Idiomark ist für eine Multi-Sprachen-, Multi-Implementierungen-Adoption konzipiert. Dieser Abschnitt deckt alles ab, was du benötigst, um konforme Clients in jeder Programmiersprache zu bauen.

## Warum Client-Vielfalt?

Client-Vielfalt ist entscheidend für ein gesundes Protokoll-Ökosystem:

- **Dezentralisierung**: Mehrere unabhängige Implementierungen verhindern Single Points of Failure
- **Resilienz**: Bugs in einem Client betreffen nicht alle Nutzer
- **Innovation**: Unterschiedliche Teams können mit unterschiedlichen Ansätzen experimentieren
- **Vertrauen**: Nutzer können Clients wählen, die zu ihren Werten und Anforderungen passen

## Schnellstart

### 1. Das Schema holen

Die maßgeblichen JSON-Schema-Definitionen liegen im Verzeichnis `spec/`:

```
spec/
├── v1/
│   └── idiomark.schema.json      # Stable V1 schema
├── v2/
│   └── idiomark-v2.schema.json   # Experimental V2 schema
└── README.md
```

### 2. Eine Datei validieren

```javascript
import Ajv from 'ajv';
import schema from './spec/v1/idiomark.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

if (validate(idiomarkFile)) {
  console.log('Valid Idiomark file');
} else {
  console.log('Errors:', validate.errors);
}
```

### 3. Konformitätstests ausführen

```bash
cd conformance/runners/typescript
pnpm install
pnpm test
```

## Dokumentationsabschnitte

### [Protokollspezifikation](/format)

Detaillierte Feld-für-Feld-Dokumentation des Idiomark-Dateiformats, einschließlich:
- Typdefinitionen
- Pflicht- vs. Optionalfelder
- Validierungsregeln
- Beispiele in mehreren Sprachen

### Konformitätstests

Wie du deine Implementierung gegen die offizielle Test-Suite validierst:
- Test-Vektor-Format
- Ausführung der Konformitäts-Suite
- Erstellen deines eigenen Test-Runners

### Zertifizierungsprogramm

Lass deine Implementierung offiziell zertifizieren:
- Zertifizierungsstufen (Bronze, Silber, Gold)
- Einreichungsprozess
- Register zertifizierter Clients

### Implementierungsleitfaden

Schritt-für-Schritt-Anleitung zum Bau eines Idiomark-Clients:
- Sprachspezifische Beispiele
- Best Practices
- Häufige Stolperfallen

## Aktuell zertifizierte Clients

| Implementierung | Sprache | Stufe | Repository |
|---------------|----------|-------|------------|
| @idiomark/core | TypeScript | Offiziell | [GitHub](https://github.com/idiomark/idiomarkengine) |

Das vollständige Register zertifizierter Implementierungen kommt bald.

## Los geht's

1. Lies die [Spezifikation](/format)
2. Folge dem Implementierungsleitfaden
3. Führe die Konformitäts-Suite aus
4. Lass dich zertifizieren
