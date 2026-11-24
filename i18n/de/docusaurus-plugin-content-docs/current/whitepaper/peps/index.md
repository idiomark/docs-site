---
title: Idiomark Enhancement Proposals (PEPs)
sidebar_label: PEPs Overview
description: Erweiterungen und Varianten des Kern-Idiomark
---

# Idiomark Enhancement Proposals (PEPs)

Idiomark Enhancement Proposals (PEPs) sind Design-Dokumente, die das Kern-Idiomark für bestimmte Anwendungsfälle, Domänen oder Communities erweitern. Jeder PEP wahrt die Abwärtskompatibilität mit der Kernspezifikation und fügt zugleich spezialisierte Funktionen hinzu.

## Was ist ein PEP?

Ein **PEP** ist:

- ✅ Eine **Erweiterung** des Kern-Idiomark
- ✅ **Abwärtskompatibel** mit Idiomark v1.0+
- ✅ **Unabhängig versioniert** gegenüber der Kern-Spec
- ✅ **Community-getrieben** und offen für Vorschläge

Ein PEP ist **kein**:

- ❌ Ersatz für das Kernprotokoll
- ❌ Breaking Change am Idiomark
- ❌ Proprietäre oder geschlossene Spezifikation

## Aktive PEPs {#active-peps}

### Standards Track

Diese PEPs definieren neue Funktionen und Erweiterungen des Protokolls:

| PEP                 | Titel       | Status | Beschreibung                                                   |
| ------------------- | ----------- | ------ | ------------------------------------------------------------- |
| [PEP-0](/whitepaper/peps/pep-0000) | **Idiomark-Fun** | Final  | Virales Persönlichkeits-Minting-Tool für GitHub/Twitter             |
| [PEP-1](/whitepaper/peps/pep-0001) | **IdiomarkD**    | Active | Entwicklungs-Erweiterung (Coding-Stil, Workflow, Tools)         |
| [PEP-2](/whitepaper/peps/pep-0002) | **IdiomarkH**    | Draft  | Healthcare-Erweiterung (Patientenkommunikation, Gesundheitskompetenz) |
| [PEP-3](/whitepaper/peps/pep-0003) | **IdiomarkA**    | Draft  | Analytics-Erweiterung (zeitliches Tracking, Vergleichsmetriken)  |

### Informational

Diese PEPs bieten Leitlinien und Best Practices:

| PEP | Titel          | Status | Beschreibung                           |
| --- | -------------- | ------ | ------------------------------------- |
| TBD | Best Practices | -      | Leitlinien für die Idiomark-Implementierung     |
| TBD | Security Guide | -      | Sicherheitsbetrachtungen für Idiomark-Tools |

## PEP-Statusdefinitionen

| Status        | Bedeutung                                              |
| ------------- | ---------------------------------------------------- |
| **Draft**     | In Arbeit, nicht produktionsreif           |
| **Review**    | Abgeschlossener Vorschlag, der Community-Feedback sucht         |
| **Final**     | Akzeptierte und finalisierte Spezifikation                 |
| **Active**    | Final + aktiv gepflegte Referenzimplementierung |
| **Withdrawn** | Autor hat den Vorschlag zurückgezogen                         |
| **Rejected**  | Community hat den Vorschlag abgelehnt                      |

## Umgang mit PEPs

### Für Nutzer

**Wähle PEPs anhand deines Anwendungsfalls:**

- 🎮 **Du baust ein virales Tool?** → Verwende PEP-0 (Idiomark-Fun)
- 💻 **Entwicklerorientierte App?** → Verwende PEP-1 (IdiomarkD)
- 🏥 **Anwendung im Gesundheitswesen?** → Verwende PEP-2 (IdiomarkH) [Draft]
- 📊 **Analytics-Plattform?** → Verwende PEP-3 (IdiomarkA) [Draft]

**PEPs sind modular** - du kannst mehrere PEPs in einem einzelnen Profil kombinieren:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* development traits */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### Für Entwickler

**PEP-Unterstützung implementieren:**

1. **Beginne mit dem Kern-Idiomark** - Implementiere zuerst Idiomark v1.0
2. **Füge PEP-Erweiterungen hinzu** - Parse die Felder `extensions.<pep-name>`
3. **Graceful Degradation** - Ignoriere unbekannte PEPs
4. **Validiere Schemas** - Verwende PEP-spezifische Validatoren

**Beispiel:**

```typescript
import { validateIdiomark } from "@idiomark/validator";
import { validateIdiomarkD } from "@idiomark/idiomarkd";

const profile = JSON.parse(idiomarkFile);

// Validate core Idiomark
if (!validateIdiomark(profile)) {
  throw new Error("Invalid Idiomark profile");
}

// Validate IdiomarkD extension (if present)
if (profile.extensions?.idiomarkd) {
  if (!validateIdiomarkD(profile.extensions.idiomarkd)) {
    console.warn("Invalid IdiomarkD extension, ignoring");
    delete profile.extensions.idiomarkd;
  }
}
```

## Einen neuen PEP vorschlagen

Du hast eine Idee für eine Idiomark-Erweiterung? So schlägst du sie vor:

### 1. Bestehende PEPs prüfen

Sieh dir die [aktiven PEPs](#active-peps) an, um Duplikate zu vermeiden.

### 2. Das Template verwenden

Beginne mit dem [PEP-Template](https://github.com/idiomark/idiomarkengine/blob/main/docs-site/docs/whitepaper/peps/template.md), um deinen Vorschlag zu strukturieren.

### 3. Deinen PEP entwerfen

Einschließen:

- **Abstract** - Welches Problem löst er?
- **Spezifikation** - Technische Details und Schema
- **Begründung** - Warum dieser Ansatz?
- **Abwärtskompatibilität** - Wie interagiert er mit dem Kern-Idiomark?
- **Referenzimplementierung** - Funktionierender Code, der die Erweiterung demonstriert

### 4. Zur Review einreichen

Eröffne einen Pull Request im [Idiomark-Repository](https://github.com/idiomark/idiomarkengine) mit deinem PEP-Entwurf.

### 5. Community-Feedback

Setze dich mit Feedback auseinander, iteriere an deinem Vorschlag und adressiere Bedenken.

### 6. Finale Genehmigung

Sobald Konsens erreicht ist, wechselt dein PEP in den Status **Final**.

## PEP-Governance

### Wer darf einen PEP vorschlagen?

**Jeder!** PEPs sind Community-getrieben. Wenn du einen Anwendungsfall hast, den das Kernprotokoll nicht abdeckt, schlage eine Erweiterung vor.

### Wer genehmigt PEPs?

Das **Idiomark Core Team** prüft Vorschläge unter Einbindung der Community. Genehmigungskriterien:

- ✅ Löst ein echtes Problem
- ✅ Wahrt die Abwärtskompatibilität
- ✅ Hat eine Referenzimplementierung (oder einen klaren Weg dorthin)
- ✅ Duplizierte keine bestehenden PEPs
- ✅ Folgt den Idiomark-Design-Prinzipien

### Können PEPs abgelehnt werden?

Ja. Häufige Ablehnungsgründe:

- ❌ Bricht die Abwärtskompatibilität
- ❌ Zu eng/spezifisch (besser als Tool, nicht als PEP)
- ❌ Duplizierte bestehende Funktionalität
- ❌ Fehlende Community-Unterstützung
- ❌ Sicherheits-/Datenschutzbedenken

## Design-Prinzipien für PEPs

Alle PEPs sollten diesen Prinzipien folgen:

### 1. Abwärtskompatibel

PEPs dürfen bestehende Idiomark-Implementierungen **nicht** brechen. Tools, die einen PEP nicht unterstützen, sollten in der Lage sein:

- Die Kern-Idiomark-Felder zu parsen
- Die PEP-Erweiterung elegant zu ignorieren
- Ohne die PEP-Daten zu funktionieren

### 2. Namespaced

PEPs leben im `extensions`-Feld mit einem eindeutigen Namespace:

```json
{
  "extensions": {
    "idiomarkd": {
      /* PEP-1 data */
    },
    "idiomarkh": {
      /* PEP-2 data */
    }
  }
}
```

### 3. Unabhängig versioniert

Jeder PEP hat seine eigene Version, unabhängig vom Kern-Idiomark:

```json
{
  "idiomark": "1.0.0",
  "extensions": {
    "idiomarkd": {
      "version": "1.2.0" // ← PEP-specific version
    }
  }
}
```

### 4. Anforderungen deklarieren

PEPs müssen deklarieren, welche Kern-Idiomark-Version(en) sie erfordern:

```yaml
---
pep: 1
requires: Idiomark v1.0+
---
```

### 5. Datenschutzbewusst

PEPs sollten:

- Die Erhebung sensibler Daten minimieren
- Opt-in/Opt-out unterstützen
- Datenportabilität ermöglichen
- Datenschutzauswirkungen dokumentieren

## Häufig gestellte Fragen

### F: Kann ich mehrere PEPs zusammen verwenden?

**A:** Ja! PEPs sind auf Komponierbarkeit ausgelegt. Ein einzelnes Profil kann mehrere Erweiterungen enthalten.

### F: Was, wenn zwei PEPs in Konflikt geraten?

**A:** PEPs sollten so gestaltet sein, dass Konflikte vermieden werden. Sollten Konflikte auftreten, löst der PEP-Governance-Prozess sie.

### F: Kann ich einen privaten PEP für mein Unternehmen erstellen?

**A:** Ja, aber er ist kein „offizieller" PEP. Du kannst das `extensions`-Feld mit deinem eigenen Namespace verwenden (z. B. `extensions.acme-corp`).

### F: Woher weiß ich, welche PEPs ein Tool unterstützt?

**A:** Tools sollten ihre PEP-Unterstützung dokumentieren. Achte auf Badges wie:

- ✅ Unterstützt Idiomark v1.0
- ✅ Unterstützt PEP-1 (IdiomarkD)
- ⚠️ Teilweise Unterstützung für PEP-3 (IdiomarkA)

### F: Kann ein PEP Teil des Kernprotokolls werden?

**A:** Ja! Wenn ein PEP breite Verbreitung findet, kann er in einer künftigen Major-Version (z. B. Idiomark v2.0) in die Kern-Spec überführt werden.

## Zugehörige Dokumentation

- [Kernprotokoll-Spezifikation](/whitepaper/v1/specification) - Die Basis-Idiomark-Spec
- [Contributing Guide](/contributing) - Wie man zu Idiomark beiträgt

## Mitmachen

- 💬 **PEPs diskutieren** - Tritt dem [Idiomark Discord](https://discord.gg/idiomark) bei
- 📝 **PEP vorschlagen** - Eröffne einen PR mit deinem Vorschlag
- 🐛 **Issues melden** - Bugs an bestehenden PEPs einreichen
- ⭐ **Auf GitHub starren** - Zeig deine Unterstützung

---

**Zuletzt aktualisiert:** 2026-02-14  
**Maintainer:** Idiomark Core Team
