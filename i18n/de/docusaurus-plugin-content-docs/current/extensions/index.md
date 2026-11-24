---
title: Idiomark-Erweiterungen
sidebar_label: Erweiterungsübersicht
description: Benutzerhandbücher für implementierte Idiomark-Erweiterungen
---

# Idiomark-Erweiterungen

Erweiterungen sind **implementierte** Idiomark-Erweiterungen (Enhancements), die das Kernprotokoll für bestimmte Anwendungsfälle erweitern. Jede Erweiterung hat ihr eigenes Benutzerhandbuch, ihre API-Referenz und Beispiele.

:::info PEP vs. Erweiterung

- **PEP** = das Governance-Dokument, das die Erweiterung vorgeschlagen hat (siehe [PEPs](/whitepaper/peps))
- **Erweiterung** = die implementierte Funktion, die du tatsächlich nutzt (dieser Abschnitt)

:::

## Verfügbare Erweiterungen

| Erweiterung | PEP | Status | Beschreibung |
|-----------|-----|--------|-------------|
| [**Idiomark-Fun**](/extensions/idiomark-fun) | [PEP-0](/whitepaper/peps/pep-0000) | ✅ Final | Virales Persönlichkeits-Minting-Tool für GitHub/Twitter |
| [**IdiomarkD**](/idiomarkd) | [PEP-1](/whitepaper/peps/pep-0001) | ✅ Aktiv | Verhaltensanalyse von Entwicklern aus Codebeispielen |
| **IdiomarkH** | [PEP-2](/whitepaper/peps/pep-0002) | 📝 Entwurf | Healthcare-Erweiterung (Patientenkommunikation) |
| **IdiomarkA** | [PEP-3](/whitepaper/peps/pep-0003) | 📝 Entwurf | Analytics-Erweiterung (zeitliche Verfolgung) |

## Erweiterungen verwenden

Erweiterungen sind modular und können in einem einzelnen Idiomark-Profil kombiniert werden:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* developer behavioral patterns */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### Graceful Degradation

Tools, die eine bestimmte Erweiterung nicht unterstützen, sollten:
1. Die Idiomark-Kernfelder normal parsen
2. Unbekannte Erweiterungsfelder ignorieren
3. Ohne die Erweiterungsdaten funktionieren

## Lebenszyklus einer Erweiterung

| Phase | Status | Ort |
|-------|--------|----------|
| Idee | PEP-Entwurf | `whitepaper/peps/pep-XXXX.md` |
| Genehmigt | Finaler PEP | `whitepaper/peps/pep-XXXX.md` |
| Implementiert | Aktiv | `extensions/{name}/` oder `docs/{name}/` |
| Veraltet | Zurückgezogen | Im PEP-Index markiert |

## Eine Erweiterung erstellen

1. **Vorschlagen** - Einen PEP in `whitepaper/peps/` anlegen
2. **Bauen** - Die Erweiterung in `packages/` implementieren
3. **Dokumentieren** - Benutzerhandbuch in `extensions/{name}/` oder `docs/{name}/` hinzufügen
4. **Veröffentlichen** - Sidebar aktualisieren und releasen

## Verwandt

- [PEP-Übersicht](/whitepaper/peps) - Governance und Spezifikationen
- [Service-Katalog](/service-catalog) - Betrieb der Dienste
- [API-Referenz](/api-reference) - Kern-API-Dokumentation
